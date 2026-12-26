// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {Practice} from './session.js';
import {generate} from './generators.js';
import {check} from './check.js';
import {relation, skillState} from './adaptive.js';
import {skills} from './skills.js';
import {diagnosticFinished, diagnosticNext, diagnosticSkills, firstAttempts} from './diagnostiek.js';
import {missedVariant, repetitionChoices, repetitionSkills} from './slimme-herhaling.js';

export const learningModes = ['lesson', 'support', 'adaptive', 'diagnostic', 'repeat'];

// Gebruikt dezelfde sessie, herstelroute, vragen, corrector en leerlingopslag.
// Starttoetsantwoorden zijn observaties bij de vaardigheid. De oefenmotor
// gebruikt alleen de gewone historie voor promotie, beheersing en beloningen.
export class LearningPractice extends Practice {
 start(options) {
  const {mode, scope} = options;
  if (mode !== 'diagnostic' && mode !== 'repeat') return super.start(options);
  if (mode === 'diagnostic' && scope) throw Error('Open de starttoets in Rekenlab.');
  const skillIds = mode === 'diagnostic' ? diagnosticSkills(this.learner) : repetitionSkills(this.learner, scope);
  if (!skillIds.length) throw Error('Er zijn nog geen opgaven om gericht te herhalen.');
  this.startingMode = mode;
  try {
   // Practice.start roept next() aan zodra de gedeelde sessie is aangemaakt.
   return super.start({...options, mode:'adaptive', skillIds});
  } finally {
   this.startingMode = null;
  }
 }

 next(now = Date.now()) {
  const session = this.session;
  if (this.startingMode) session.mode = this.startingMode;
  if (!session || session.status !== 'active' || session.pending) return super.next(now);
  if (session.mode === 'diagnostic') {
   if (!Number.isFinite(now)) throw Error('Ongeldig tijdstip');
   const choice = diagnosticNext(session.skillIds, session.results, this.learner);
   if (!choice) return null;
   session.pending = {
    ...choice, questionId:`${session.sessionId}:q${session.results.length + 1}`,
    generatorVersion:session.generatorVersion, seed:(session.seed + Math.imul(session.results.length + 1, 2654435761)) >>> 0,
    difficultyRelation:relation(choice.tier, this.learner.skills[choice.skillId]?.tier ?? 1), helped:false,
   };
   return this.question();
  }
  if (session.mode !== 'repeat') return super.next(now);

  const selected = session.skillIds;
  let question;
  try {
   session.skillIds = repetitionChoices(this.learner, selected, session.results);
   question = super.next(now);
  } finally {
   session.skillIds = selected;
  }
  const pending = session.pending;
  // Houd de geplande structuur en de vereiste signalen ook bij een andere seed.
  const policy = this.config.coveragePolicies[pending.skillId];
  const planned = pending.routePhase || pending.reviewId || pending.focusTable ||
   pending.skillId === 'rk.g.038' || policy?.allowedStructures || policy?.signalPolicy;
  const variant = planned ? pending.variant : missedVariant(this.learner, pending.skillId, session.results,
   skills[pending.skillId].variants, pending.variant);
  const recent = new Set(firstAttempts(this.learner, pending.skillId).slice(-6).map(row => row.contentKey).filter(Boolean));
  const initial = variant === pending.variant ? this.internal : generate({...pending, variant});
  let seed = pending.seed;
  if (recent.has(initial.features.contentKey)) {
   for (let i = 1; i <= 32; i++) {
    const candidate = (seed + Math.imul(i, 2654435761)) >>> 0;
    const features = generate({...pending, variant, seed:candidate}).features;
    if (features.coverageKey === initial.features.coverageKey && !recent.has(features.contentKey) &&
        (initial.features.coverageSignals ?? []).every(signal => features.coverageSignals?.includes(signal))) {
     seed = candidate;
     break;
    }
   }
  }
  if (pending.variant === variant && pending.seed === seed) return question;
  Object.assign(pending, {variant, seed});
  this.internal = null;
  return this.question();
 }

 submit(questionId, answer, now = Date.now()) {
  const session = this.session;
  if (session?.mode !== 'diagnostic') return super.submit(questionId, answer, now);
  if (!Number.isFinite(now)) throw Error('Ongeldig tijdstip');
  const previous = session.results.find(row => row.questionId === questionId);
  if (previous) return structuredClone(previous);
  const pending = session.pending;
  if (session.status !== 'active' || pending?.questionId !== questionId) throw Error('Deze opgave is niet actief');
  const empty = Array.isArray(answer)
   ? !answer.some(value => String(value ?? '').trim())
   : /^[;\s]*$/.test(String(answer ?? ''));
  if (empty) throw Error('Vul eerst je antwoord in.');

  const q = this.internal ?? generate(pending);
  const result = check(q, answer);
  const {skillId, tier, variant, features, generatorId, generatorVersion, seed} = q;
  const {difficultyRelation, helped} = pending;
  const row = {eventId:`${session.sessionId}:answer:${questionId}`, questionId,
   skillId, tier, variant, features, generatorId, generatorVersion, seed, difficultyRelation, helped, ...result, at:now};
  const state = skillState(this.learner, skillId);
  state.diagnosticHistory = [...(state.diagnosticHistory ?? []), {
   questionId, tier, variant, correct:result.correct, helped, candidate:result.candidate,
   contentKey:features.contentKey, coverageKey:features.coverageKey, at:now,
  }].slice(-24);
  session.results.push(row);
  session.pending = null;
  this.internal = null;
  if (diagnosticFinished(session.results)) session.status = 'completed';
  return structuredClone(row);
 }

 retry(...args) {
  if (this.session?.mode === 'diagnostic') throw Error('De starttoets gebruikt je eerste antwoord.');
  return super.retry(...args);
 }

 summary() {
  const session = this.session;
  if (session?.mode !== 'diagnostic') return super.summary();
  return {contractVersion:'diagnostic-1', sessionId:session.sessionId, status:session.status,
   results:structuredClone(session.results)};
 }
}
