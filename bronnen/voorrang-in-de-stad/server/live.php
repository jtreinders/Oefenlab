<?php
// Live bussen en trams voor "Voorrang in de stad" (Oefenlab).
// Haalt hoogstens één keer per minuut de openbare posities op bij OVapi en geeft alleen de voertuigen rond één stad door.
// Er wordt niets over bezoekers bewaard. Staat dit bestand niet op de server, dan werkt het spel gewoon zonder live-stand.
declare(strict_types=1);
const BRON = 'https://gtfs.ovapi.nl/nl/vehiclePositions.pb';
const STEDEN = [ // zuid, west, noord, oost
  'groningen' => [53.08, 6.35, 53.34, 6.80],
  'utrecht'   => [51.98, 4.90, 52.20, 5.30],
  'amsterdam' => [52.24, 4.68, 52.48, 5.13],
];
const RIT = 'http://v0.ovapi.nl/journey/'; // geeft per rit de bestemming
const BEWAAR = 5; // zoveel momenten terug, zodat een nieuwe speler niet hoeft te wachten

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
$stad = $_GET['stad'] ?? '';
if (!is_string($stad) || !isset(STEDEN[$stad])) { http_response_code(400); exit('{"fout":"onbekende stad"}'); }
$na = isset($_GET['na']) && is_string($_GET['na']) ? (int)$_GET['na'] : 0;

$pad = rtrim(sys_get_temp_dir(), '/\\') . '/oefenlab-live-' . substr(md5(__DIR__), 0, 10);
$lees = static function () use ($pad): array { $d = @json_decode((string)@file_get_contents($pad . '.json'), true); return is_array($d) ? $d : ['probeer' => 0, 'm' => [], 'b' => []]; };
$d = $lees();
$moet = static fn(array $d): bool => time() >= $d['probeer'] || time() >= ($d['bt'][$stad] ?? 0);
if ($moet($d) && ($slot = @fopen($pad . '.slot', 'c'))) {
  // Eén bezoeker haalt op; de anderen krijgen intussen de vorige stand.
  if (flock($slot, LOCK_EX | LOCK_NB)) {
    $d = $lees();
    if ($moet($d)) {
      if (time() >= $d['probeer']) $d = ververs($d);
      if (time() >= ($d['bt'][$stad] ?? 0)) $d = bestemmingen($d, $stad);
      if (@file_put_contents($pad . '.tmp', json_encode($d)) !== false) @rename($pad . '.tmp', $pad . '.json');
    }
    flock($slot, LOCK_UN);
  }
  fclose($slot);
}
$uit = [];
foreach ($d['m'] as $m) if ($m['t'] > $na && $m['t'] > time() - 600) $uit[] = ['t' => $m['t'], 'v' => $m['v'][$stad] ?? []];
if (!$d['m']) http_response_code(503);
$best = [];
foreach ($uit as $m) foreach ($m['v'] as $v) if (($d['b'][$v[0]] ?? '') !== '') $best[$v[0]] = $d['b'][$v[0]];
echo json_encode(['nu' => time(), 'm' => $uit, 'b' => (object)$best], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);

// Zoekt de bestemming op van ritten die nog niet bekend zijn; hoogstens 180 tegelijk, en elke rit maar één keer.
function bestemmingen(array $d, string $stad): array {
  $nu = []; foreach ($d['m'] as $m) foreach ($m['v'] as $l) foreach ($l as $v) $nu[$v[0]] = $v[4] ?? '';
  $d['b'] = array_intersect_key($d['b'] ?? [], $nu); // ritten die voorbij zijn vergeten
  $zoek = []; foreach (($d['m'] ? end($d['m'])['v'][$stad] ?? [] : []) as $v) if (!isset($d['b'][$v[0]]) && preg_match('/^[A-Z]+:[A-Za-z0-9-]+:[0-9]+$/', $v[0])) $zoek[$v[0]] = str_replace(':', '_' . ($v[4] ?? '') . '_', substr($v[0], 0, strpos($v[0], ':') + 1)) . str_replace(':', '_', substr($v[0], strpos($v[0], ':') + 1)) . '_0';
  $d['bt'][$stad] = time() + (count($zoek) > 180 ? 20 : 60);
  foreach (array_chunk(array_slice($zoek, 0, 180, true), 60, true) as $deel) {
    $b = haal(RIT . implode(',', $deel), 8); if ($b === null) break; $j = json_decode($b, true); if (!is_array($j)) break;
    foreach ($deel as $id => $rit) { $s = $j[$rit]['Stops'] ?? []; $e = is_array($s) ? end($s) : null; $d['b'][$id] = is_array($e) && is_string($e['DestinationName50'] ?? null) ? substr(trim($e['DestinationName50']), 0, 60) : ''; }
  }
  return $d;
}

function ververs(array $d): array {
  $d['probeer'] = time() + 60; // ook na een fout een minuut wachten
  $b = haal(BRON, 12); if ($b === null) return $d;
  try { [$t, $v] = ontleed($b); } catch (Throwable $e) { return $d; }
  if (!$t) return $d;
  $laatst = $d['m'] ? end($d['m'])['t'] : 0;
  if ($t > $laatst) { $d['m'][] = ['t' => $t, 'v' => $v]; $d['m'] = array_slice($d['m'], -BEWAAR); }
  $d['probeer'] = max(time() + ($t > $laatst ? 30 : 15), min($t + 66, time() + 66)); // de bron maakt elke minuut een nieuwe stand
  return $d;
}
function haal(string $u, int $tijd): ?string {
  $host = preg_replace('/[^a-z0-9.:-]/i', '', (string)($_SERVER['HTTP_HOST'] ?? 'localhost')); // de bron vraagt om te zeggen wie je bent
  $ua = 'verkeersspel-live/1.0 (+https://' . $host . '/)';
  if (function_exists('curl_init')) {
    $c = curl_init($u);
    curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => $tijd, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_ENCODING => 'gzip', CURLOPT_USERAGENT => $ua]);
    $b = curl_exec($c); $ok = curl_getinfo($c, CURLINFO_HTTP_CODE) === 200;
    return $ok && is_string($b) ? $b : null;
  }
  $b = @file_get_contents($u, false, stream_context_create(['http' => ['timeout' => $tijd, 'header' => "User-Agent: $ua\r\nAccept-Encoding: gzip\r\n"]]));
  if ($b === false) return null;
  if (strncmp($b, "\x1f\x8b", 2) === 0) $b = gzdecode($b);
  return $b === false ? null : $b;
}
// Leest alleen wat nodig is uit GTFS-realtime (protobuf): id, plek en tijd van elk voertuig.
function velden(string $b, int $i, int $eind): Generator {
  while ($i < $eind) {
    $k = getal($b, $i); $soort = $k & 7; $nr = $k >> 3;
    if ($soort === 0) yield $nr => getal($b, $i);
    elseif ($soort === 2) { $n = getal($b, $i); if ($i + $n > $eind) throw new RuntimeException('kort'); yield $nr => [$i, $i + $n]; $i += $n; }
    elseif ($soort === 5) { yield $nr => unpack('g', $b, $i)[1]; $i += 4; }
    elseif ($soort === 1) { yield $nr => null; $i += 8; }
    else throw new RuntimeException('onbekend');
  }
}
function getal(string $b, int &$i): int { $r = 0; for ($s = 0; $s < 64; $s += 7) { $c = ord($b[$i++]); $r |= ($c & 127) << $s; if ($c < 128) return $r; } throw new RuntimeException('getal'); }
function ontleed(string $b): array {
  $t = 0; $uit = array_fill_keys(array_keys(STEDEN), []);
  foreach (velden($b, 0, strlen($b)) as $nr => $w) {
    if ($nr === 1) { foreach (velden($b, $w[0], $w[1]) as $n => $x) if ($n === 3) $t = $x; }
    if ($nr !== 2) continue;
    $id = ''; $la = $lo = null; $ts = 0;
    foreach (velden($b, $w[0], $w[1]) as $n => $x) {
      if ($n === 1) $id = substr($b, $x[0], $x[1] - $x[0]);
      elseif ($n === 4) foreach (velden($b, $x[0], $x[1]) as $m => $y) {
        if ($m === 5) $ts = $y;
        elseif ($m === 2) foreach (velden($b, $y[0], $y[1]) as $p => $z) { if ($p === 1) $la = $z; elseif ($p === 2) $lo = $z; }
      }
    }
    if ($la === null || $lo === null || !$ts || $ts < $t - 300) continue;
    foreach (STEDEN as $s => [$z, $we, $no, $o]) if ($la > $z && $la < $no && $lo > $we && $lo < $o) $uit[$s][] = [substr($id, strpos($id, ':') + 1), round($la, 6), round($lo, 6), $ts, str_replace('-', '', substr($id, 0, 10))];
  }
  return [$t, $uit];
}
