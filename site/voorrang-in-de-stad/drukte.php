<?php
declare(strict_types=1);
// Lightweight HTTP endpoint: does not fetch or parse NDW feed before responding.
require_once __DIR__.'/ndw_lib.php';
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
header('Cache-Control: public, max-age=15, must-revalidate');
if(!in_array($_SERVER['REQUEST_METHOD']??'GET',['GET','HEAD'],true)){
    http_response_code(405);header('Allow: GET, HEAD');exit;
}
$docroot=realpath($_SERVER['DOCUMENT_ROOT']??'');
$private=getenv('OEFENLAB_NDW_CACHE_DIR');
// Default off. A later reviewed deployment can include the non-secret marker
// in httpdocs, avoiding FPM environment changes and uploads beyond SFTP scope.
$enabled=getenv('OEFENLAB_NDW_ONDEMAND')==='1' || is_file(__DIR__.'/ndw-ondemand.enabled');
$dir=null;$mapping=null;
if($docroot && is_string($private)&&$private!=='') {
    // Explicit, already authorized private location; do not make a new sibling.
    $real=realpath($private);$uid=$real?ndw_effective_uid($real):null;
    if($real && $uid!==null && ndw_outside($real,$docroot))$dir=ndw_secure_dir($private,$uid);
    if($dir)$mapping=$dir.'/mapping.json';
} elseif($docroot && $enabled) {
    // System temp contains only public aggregate data. Site-specific namespace,
    // owner-only mode, no symlinks, sticky shared parent. Fail closed otherwise.
    $dir=ndw_system_cache($docroot,($_SERVER['REQUEST_METHOD']??'GET')==='GET');
    $mapping=__DIR__.'/ndw-mapping.json';
}
$outside=$dir!==null && $docroot && ndw_outside($dir,$docroot);
$now=time();
// No query parameter, URL, selected city, cookie or client IP is used.
$result=$outside?ndw_cache($dir,$now):ndw_unavailable($now);
if(($_SERVER['REQUEST_METHOD']??'GET')==='HEAD')exit;
echo json_encode($result,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES)."\n";
// FPM-only lazy refresh. Off until explicitly configured by deployment.
// Always respond before a network request. No fallback to a blocking web refresh.
if($outside && $enabled && function_exists('fastcgi_finish_request') &&
   ($_SERVER['REQUEST_METHOD']??'GET')==='GET' && $mapping && is_file($mapping) && is_writable($dir)) {
    $expires=ndw_time($result['vervaltOp']??null);
    if($expires===null || $expires<=time()+45) {
        ignore_user_abort(true);
        if(fastcgi_finish_request()) {
            try {ndw_refresh($dir,$mapping,30);}
            catch(Throwable $e){error_log('NDW cache niet bijgewerkt (on-demand)');}
        }
    }
}
