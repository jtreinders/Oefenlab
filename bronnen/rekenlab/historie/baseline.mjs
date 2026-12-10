import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { solve as solve4o } from '../integratie4o/orakel.mjs';
import { oracle as decimalAnswer } from '../bouwronde2c/orakel.mjs';
import { oracle as percentAnswer } from '../bouwronde4c/tests/orakel.mjs';

import { oplossingen as antwoorden4s } from '../integratie4s/orakel.mjs';
import { oplossing as antwoord4t } from '../integratie4t/orakel.mjs';
import { oplossing as antwoord4u } from '../integratie4u/orakel.mjs';
import { oplossing as antwoord4v } from '../integratie4v/orakel.mjs';

const worktree = fileURLToPath(new URL('../../../', import.meta.url));

// #1237 vernieuwde deze vraagvorm. Vergelijk daarvoor de voorgaande generator
// met de vastgelegde referentie. De nieuwe vorm wordt in 4T apart getoetst.
const previousVersions = {
  '2.29.0': { 'rk.b.005': { 'as-lezen': '2.28.0' } },
};

export function answerFor(question) {
  if (question.data.round4v) return antwoord4v(question);
  if (question.data.round4u) return antwoord4u(question);
  if (question.data.round4t) return antwoord4t(question);
  if (question.data.round4s) return antwoorden4s(question)[0];
  if (question.data.fraction4o) return solve4o(question).join(';');
  const a = question.answer;
  if (a.notation === "decimal") return decimalAnswer(question);
  if (question.skillId === "rk.v.010" && question.variant === "aanvullen") return percentAnswer(question);
  switch (a.kind) {
    case 'fields': return Object.fromEntries(a.parts.map(part => [part.id, part.value]));
    case 'blank': return '';
    case 'composite': return a.parts.map(part => part.value ?? '').join(';');
    case 'graph': return {
      values: a.values, scale: { ...question.data.bounds, xStep: 1, yStep: 1 },
      points: a.points, line: [a.points[0], a.points.at(-1)]
    };
    case 'coordinates': return a.points;
    case 'table': return a.values;
    case 'sequence': return a.values.join(';');
    case 'remainder': return `${a.quotient} rest ${a.remainder}`;
    default: {
      if (a.denominator) {
        const [n, d = 1] = a.value.split('/');
        return `${Number(n) * a.denominator / Number(d)}/${a.denominator}`;
      }
      if (a.kind === 'fraction' && a.simplified && !a.value.includes('/')) return a.value + '/1';
      return a.notation === 'decimal' && /^-?\d+$/.test(a.value) ? a.value + ',0' : a.value;
    }
  }
}

async function modules(directory) {
  const root = pathToFileURL(join(directory, 'site/wiskunde/rekenlab/'));
  return Object.assign({}, ...await Promise.all(
    ['generators', 'skills', 'session', 'recovery', 'check'].map(name => import(new URL(name + '.mjs', root)))
  ));
}

function questionDigest({ generate, check }, cohort, version, outputVersion = version, overrides = {}) {
  const digest = createHash('sha256');
  let count = 0;
  for (const [skillId, variants] of Object.entries(cohort)) {
    for (let tier = 1; tier <= 5; tier++) for (const variant of variants) {
      const questionVersion = overrides[skillId]?.[variant] ?? version;
      for (let i = 0; i < 64; i++) {
        const seed = i % 2 ? Math.imul(i + 1, 2654435761) >>> 0 : i;
        const q = generate({ skillId, tier, variant, seed, generatorVersion: questionVersion });
        q.questionId = q.questionId.replace(':' + questionVersion + ':', ':' + outputVersion + ':');
        q.generatorVersion = outputVersion;
        const correct = answerFor(q);
        digest.update(JSON.stringify([q, check(q, correct), check(q, 'ongeldig')]) + '\n');
        count++;
      }
    }
  }
  return { count, sha256: digest.digest('hex') };
}

function captureSessions({ Practice, generate }, cohort, version) {
  return Object.keys(cohort).map((skillId, index) => {
    const practice = new Practice();
    const start = { skillIds: [skillId, 'a.divide'], sessionId: `historie-${version}-${index}`, seed: 572 + index, now: 1000 };
    const first = practice.start(start);
    const full = generate(first);
    if (full.data.scale) practice.representation('sequential');
    assert.equal(practice.submit(first.questionId, 'ongeldig', 1001).correct, false);
    const improved = practice.retry(first, answerFor(full), 1002, 'historisch-verbeterd');
    assert.equal(improved.correct, true, full.skillId + ' ' + full.prompt);
    practice.next(1003);
    practice.hint();
    return practice.snapshot();
  });
}

function replay({ generate, recover }, sessions) {
  const digest = createHash('sha256');
  for (const session of sessions) {
    let restored = recover(structuredClone(session));
    for (let index = 1; index < 10; index++) {
      assert.equal(restored.warning, null);
      const practice = restored.practice;
      const view = practice.next(1003 + index);
      const full = generate(view);
      if (full.data.scale) practice.representation('sequential');
      const result = practice.submit(view.questionId, answerFor(full), 1010 + index);
      assert.equal(result.correct, true, full.skillId + ' ' + full.prompt + ' ' + result.feedback);
      digest.update(JSON.stringify([view, result, practice.summary()]) + '\n');
      restored = recover(practice.snapshot());
    }
    assert.equal(restored.warning, null);
    assert.equal(restored.practice.summary().completedTen, true);
  }
  return digest.digest('hex');
}

export async function verifyBaseline(fixture, compareVersion = false) {
  const runtime = await modules(worktree);
  const historical = fixture.version !== runtime.generatorVersion;
  const definitions = !historical ? runtime.skills : fixture.version==='2.20.0'
    ? runtime.v220SkillDefinitions : runtime.v219SkillDefinitions;
  const policies = !historical ? runtime.coveragePolicies : fixture.version==='2.20.0'
    ? runtime.v220CoveragePolicies : runtime.v219CoveragePolicies;
  for (const [skillId, definition] of Object.entries(fixture.skills)) {
    assert.deepEqual(definitions[skillId], definition);
    assert.deepEqual(policies[skillId], fixture.coveragePolicies[skillId]);
  }
  assert.deepEqual(questionDigest(runtime, fixture.cohort, fixture.version), fixture.questions);
  if (compareVersion) {
    const version = compareVersion === true ? runtime.generatorVersion : compareVersion;
    const overrides = previousVersions[version];
    assert.deepEqual(questionDigest(runtime, fixture.cohort, version, fixture.version, overrides), fixture.questions);
  }
  assert.equal(replay(runtime, fixture.sessions), fixture.replaySha256);
}

async function capture(baseline, destination) {
  assert.match(baseline, /^[a-f0-9]{40}$/);
  const directory = mkdtempSync(join(tmpdir(), 'rekenlab-historie-'));
  try {
    const archive = execFileSync('git', ['archive', baseline, 'site/wiskunde/rekenlab'], {
      cwd: worktree, maxBuffer: 64 * 1024 * 1024
    });
    execFileSync('tar', ['-xf', '-', '-C', directory], { input: archive });
    const runtime = await modules(directory);
    const { generatorVersion: version, skills, coveragePolicies } = runtime;
    const cohort = Object.fromEntries(Object.values(skills).map(({ id, variants }) => [id, [...variants]]));
    const questions = questionDigest(runtime, cohort, version);
    const sessions = captureSessions(runtime, cohort, version);
    const fixture = { baseline, version, cohort, skills, coveragePolicies, questions, sessions, replaySha256: replay(runtime, sessions) };
    writeFileSync(destination, JSON.stringify(fixture) + '\n', { flag: 'wx' });
    console.log(JSON.stringify({ baseline, version, ...questions, sessions: sessions.length }));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [mode, first, second] = process.argv.slice(2);
  if (mode === '--capture' && first && second) await capture(first, second);
  else if (mode === '--check' && first) await verifyBaseline(JSON.parse(readFileSync(first, 'utf8')), true);
  else throw Error('Gebruik --capture <commit> <bestand> of --check <bestand>.');
}
