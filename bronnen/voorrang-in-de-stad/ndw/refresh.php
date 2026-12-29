<?php
declare(strict_types=1);
// CLI only. Keep this script, mapping and temporary data outside httpdocs.
if(PHP_SAPI!=='cli'){http_response_code(404);exit;}
require_once __DIR__.'/ndw_lib.php';
$opts=getopt('', ['cache-dir:','mapping:']);
try {
    if(!isset($opts['cache-dir'],$opts['mapping']))throw new RuntimeException('Geef --cache-dir en --mapping op');
    $result=ndw_refresh($opts['cache-dir'],$opts['mapping'],45);
    echo 'NDW refresh: '.$result['status'].' '.($result['vervaltOp']??'')."\n";
} catch(Throwable $e) {
    // Previous cache stays intact and expires on its own. No HTTP output.
    fwrite(STDERR,"NDW cache niet bijgewerkt: ".$e->getMessage()."\n");exit(1);
}
