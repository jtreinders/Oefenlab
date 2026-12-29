<?php
declare(strict_types=1);
require __DIR__.'/ndw_lib.php';
$tests=0;
function check(bool $x,string $m): void {global $tests;$tests++;if(!$x)throw new RuntimeException("FAIL: ".$m);}
function fail(callable $fn,string $m): void {try{$fn();}catch(Throwable $e){check(true,$m);return;}check(false,$m);}
$dir=sys_get_temp_dir().'/ndw-fixture-'.bin2hex(random_bytes(6));mkdir($dir,0700);
try {
    $now=time();$site=['v'=>'4','l'=>2,'c'=>['1'=>['f',1],'2'=>['s',1],'3'=>['f',2],'4'=>['s',2],'5'=>['f',null],'6'=>['s',null]],'g'=>['Groningen'=>['hoofdweg','0,0']]];
    $mapping=['schema'=>1,'kaarten'=>['Groningen'=>['meetlocaties'=>3,'sha256'=>str_repeat('a',64)]],'locaties'=>['a'=>$site,'b'=>$site,'c'=>$site]];
    $mapping['locaties']['b']['g']['Groningen'][1]='1,0';$mapping['locaties']['c']['g']['Groningen'][1]='2,0';
    file_put_contents($dir.'/mapping.json',json_encode($mapping,JSON_THROW_ON_ERROR));
    function q(int $idx,string $typ,int $n,string $attr=''): string {
        [$outer,$inner]=$typ==='f'?['vehicleFlow','vehicleFlowRate']:['averageVehicleSpeed','speed'];
        return "<physicalQuantity index=\"$idx\"><physicalQuantity><basicData><$outer $attr><$inner>$n</$inner></$outer></basicData></physicalQuantity></physicalQuantity>";
    }
    function obs(string $id,int $t,string $qs,string $version='4'): string {
        return '<siteMeasurements><measurementSiteReference id="'.$id.'" version="'.$version.'"/>'.$qs.'<measurementTimeDefault><timeValue>'.ndw_iso($t).'</timeValue></measurementTimeDefault></siteMeasurements>';
    }
    function fixture(int $pub,string $rows): string {
        return '<?xml version="1.0"?><mc:messageContainer xmlns:mc="http://datex2.eu/schema/3/messageContainer" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" modelBaseVersion="3"><mc:payload xsi:type="roa:MeasuredDataPublication"><publicationTime>'.ndw_iso($pub).'</publicationTime>'.$rows.'</mc:payload></mc:messageContainer>';
    }
    $good=q(1,'f',600).q(2,'s',40).q(3,'f',1200).q(4,'s',70).q(5,'f',1000).q(6,'s',50);
    $rows=obs('a',$now-120,$good).obs('b',$now-120,$good).obs('c',$now-120,$good);
    file_put_contents($dir.'/feed.gz',gzencode(fixture($now-30,$rows)));
    ndw_decompress($dir.'/feed.gz',$dir.'/feed.xml');
    $r=ndw_parse($dir.'/feed.xml',$mapping,$now);
    check($r['gebieden']['Groningen']['wegen']['hoofdweg']['drukte']==='druk','measured busy');
    check($r['gebieden']['Groningen']['wegen']['hoofdweg']['medianeVoertuigenPerUurPerRijstrook']===900,'not double count');
    check($r['gebieden']['Groningen']['wegen']['hoofdweg']['medianeSnelheidKmh']===60,'weighted speed');
    check($r['gebieden']['Groningen']['wegen']['wijkweg']['drukte']===null,'no sensors not quiet');
    check($r['vervaltOp']===ndw_iso($now+180),'oldest measurement ttl');
    check($r['gebieden']['Groningen']['kaartSha256']===str_repeat('a',64),'mapping version sha supplied');
    check(ndw_observation([1=>['f'=>0]],2)===null,'incomplete zero not quiet');
    check(ndw_observation([1=>['f'=>0],2=>['f'=>0]],2)['flow']===0.0,'valid zero');
    check(ndw_observation(['total'=>['f'=>1000,'s'=>80]],2)['flow']===500.0,'whole-road total per lane');
    check(ndw_value(q(1,'f',-1),'f')===null,'negative flow absent');
    check(ndw_value(q(1,'f',100,'supplierCalculatedDataQuality="47.5"'),'f')===null,'low quality absent');
    check(ndw_value(q(1,'s',90,'numberOfInputValuesUsed="0"'),'s')===null,'zero speed inputs absent');
    file_put_contents($dir.'/bad.gz',gzencode('<!DOCTYPE x><x/>'));
    fail(fn()=>ndw_decompress($dir.'/bad.gz',$dir.'/bad.xml'),'DTD rejected');
    file_put_contents($dir.'/bad.xml',fixture($now-600,$rows));
    fail(fn()=>ndw_parse($dir.'/bad.xml',$mapping,$now),'stale publication rejected');
    file_put_contents($dir.'/bad.xml',fixture($now-10,obs('a',$now-500,$good).obs('b',$now-20,$good,'5').obs('c',$now-20,$good)));
    $bad=ndw_parse($dir.'/bad.xml',$mapping,$now);
    check($bad['meetkwaliteit']['stale']===1 && $bad['meetkwaliteit']['version_mismatch']===1,'stale and version mismatch');
    check($bad['gebieden']['Groningen']['wegen']['hoofdweg']['drukte']===null,'one valid sensor insufficient');
    $callCount=0;$download=function($dest,$deadline)use($dir,&$callCount){$callCount++;copy($dir.'/feed.gz',$dest);};
    $u=ndw_refresh($dir,$dir.'/mapping.json',10,$download);
    check($u['status']==='updated'&&$callCount===1,'refresh test fixture once');
    check(ndw_cache($dir,$now)['gebieden']['Groningen']['wegen']['hoofdweg']['drukte']==='druk','cache valid');
    check(ndw_cache($dir,$now+400)['gebieden'] instanceof stdClass,'stale cache fallback');
    check(ndw_refresh($dir,$dir.'/mapping.json',10,$download)['status']==='fresh'&&$callCount===1,'cached skip no download');
    $cache=$dir.'/drukte-cache.json';$expired=$r;$expired['vervaltOp']=ndw_iso($now-1);ndw_atomic($cache,$expired);
    $before=hash_file('sha256',$cache);
    check(ndw_refresh($dir,$dir.'/mapping.json',10,$download)['status']==='throttled'&&$callCount===1,'global attempt interval');
    file_put_contents($dir.'/refresh.lock',(string)($now-120));
    $lock=fopen($dir.'/refresh.lock','c+');flock($lock,LOCK_EX);
    check(ndw_refresh($dir,$dir.'/mapping.json',10,$download)['status']==='busy'&&$callCount===1,'nonblocking lock');
    flock($lock,LOCK_UN);fclose($lock);
    fail(fn()=>ndw_refresh($dir,$dir.'/mapping.json',10,fn()=>throw new RuntimeException('fixture failure')),'failed download propagated to operator');
    check(hash_file('sha256',$cache)===$before,'old cache preserved on failure');
    check(!glob($dir.'/.ndw-*'),'temporary files removed');
    check(ndw_cache($dir,$now)['gebieden'] instanceof stdClass,'expired previous file not returned');
    $doc=$dir.'/httpdocs';$base=$dir.'/tempbase';mkdir($doc,0700);mkdir($base,0700);
    check(ndw_system_cache($doc,false,$base)===null,'no unapproved cache creation');
    $secure=ndw_system_cache($doc,true,$base);
    check(is_string($secure)&&is_dir($secure)&&(fileperms($secure)&0777)===0700,'site-specific owner-only cache');
    chmod($secure,0777);
    check(ndw_system_cache($doc,true,$base)===null,'refuse unsafe existing cache mode');
    chmod($secure,0700);rmdir($secure);symlink($doc,$secure);
    check(ndw_system_cache($doc,true,$base)===null,'refuse symlink cache');
    unlink($secure);rmdir($base);rmdir($doc);
    echo "$tests PHP tests groen\n";
} finally {foreach(glob($dir.'/*') as $f)unlink($f);rmdir($dir);}
