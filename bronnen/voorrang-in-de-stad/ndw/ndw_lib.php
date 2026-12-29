<?php
declare(strict_types=1);
/** NDW pressure estimate. Source is fixed; this library is not a web proxy. */
const NDW_URL = 'https://opendata.ndw.nu/snelheden_en_intensiteiten_meetgegevens.xml.gz';
const NDW_CONFIG_URL = 'https://opendata.ndw.nu/snelheden_en_intensiteiten_configuratie_meetlocaties.xml.gz';
const NDW_DOCS = 'https://docs.ndw.nu/producten/snelhedenenintensiteiten/';
const NDW_TERMS = 'https://docs.ndw.nu/algemeen/data-gebruiksvoorwaarden/';
const NDW_NS = 'http://datex2.eu/schema/3/';
const NDW_MAX_AGE = 300;
const NDW_COMPRESSED_LIMIT = 8388608;
const NDW_XML_LIMIT = 268435456;
const NDW_CACHE_LIMIT = 65536;
const NDW_MAPPING_LIMIT = 2097152;
const NDW_CLASSES = ['snelweg'=>[400,1200,25], 'hoofdweg'=>[180,600,22], 'wijkweg'=>[60,240,16]];
function ndw_source(): array {return ['naam'=>'NDW','licentie'=>'CC0-1.0','url'=>NDW_URL,'configuratieUrl'=>NDW_CONFIG_URL,'documentatie'=>NDW_DOCS,'voorwaarden'=>NDW_TERMS];}
function ndw_iso(?int $t): ?string {return $t === null ? null : gmdate('Y-m-d\TH:i:s\Z',$t);}
function ndw_time(?string $v): ?int {
    if ($v===null || !preg_match('/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/D',$v)) return null;
    try {$d=new DateTimeImmutable($v); $errs=DateTimeImmutable::getLastErrors(); if ($errs!==false && ($errs['warning_count'] || $errs['error_count'])) return null; return $d->getTimestamp();}
    catch (Throwable $e) {return null;}
}
function ndw_fresh(?int $t,int $now): bool {return $t!==null && $now-$t>=-30 && $now-$t<=NDW_MAX_AGE;}
function ndw_num(?string $v): ?float {return $v!==null && is_numeric($v) && is_finite((float)$v) ? (float)$v : null;}
/** Resolve a private process-owned cache namespace, never a request parameter. */
function ndw_outside(string $dir,string $docroot): bool {
    return $dir!==$docroot&&!str_starts_with($dir,rtrim($docroot,DIRECTORY_SEPARATOR).DIRECTORY_SEPARATOR);
}
function ndw_effective_uid(string $base): ?int {
    if(function_exists('posix_geteuid'))return posix_geteuid();
    // FPM commonly lacks posix; ownership of a secure temporary file identifies
    // the effective filesystem uid without relying on script-owner getmyuid().
    $probe=@tempnam($base,'.ndw-owner-');
    if($probe===false)return null;
    try {
        if(realpath(dirname($probe))!==$base || is_link($probe))return null;
        $uid=fileowner($probe);return is_int($uid)?$uid:null;
    } finally {unlink($probe);}
}
function ndw_secure_dir(string $path,int $uid): ?string {
    clearstatcache(true,$path);
    $st=@lstat($path);$real=realpath($path);
    if($st===false || $real===false || is_link($path) || ($st['mode']&0170000)!==0040000 || ($st['mode']&0777)!==0700 || $st['uid']!==$uid)return null;
    return $real;
}
function ndw_system_cache(string $docroot,bool $create,?string $testBase=null): ?string {
    $base=realpath($testBase??sys_get_temp_dir());
    $docroot=realpath($docroot);
    if(!$base || !$docroot || !ndw_outside($base,$docroot) || !is_dir($base) || !is_writable($base))return null;
    $permissions=fileperms($base);
    // Shared writable parent must have sticky semantics, or be private.
    if($permissions===false || (($permissions&0022)!==0 && ($permissions&01000)===0))return null;
    $uid=ndw_effective_uid($base);if($uid===null)return null;
    $name=$base.'/oefenlab-ndw-'.substr(hash('sha256',$docroot.'|'.$uid),0,24);
    if(!file_exists($name)&&!is_link($name)&&$create)@mkdir($name,0700);
    $safe=ndw_secure_dir($name,$uid);
    return $safe===null || $safe!==$name || !ndw_outside($safe,$docroot)?null:$safe;
}
function ndw_read_json(string $path,int $limit): array {
    if(is_link($path)||!is_file($path))throw new RuntimeException('JSON ontbreekt of symlink geweigerd');
    $f=@fopen($path,'rb'); if(!$f) throw new RuntimeException('JSON ontbreekt');
    try {$data=stream_get_contents($f,$limit+1); if ($data===false || strlen($data)>$limit) throw new RuntimeException('JSON te groot');}
    finally {fclose($f);}
    $obj=json_decode($data,true,64,JSON_THROW_ON_ERROR);
    if(!is_array($obj)) throw new RuntimeException('Ongeldige JSON');
    return $obj;
}
function ndw_tmp(string $dir): string {
    $f=tempnam($dir,'.ndw-'); if($f===false) throw new RuntimeException('Tijdelijk bestand niet beschikbaar');
    chmod($f,0600); return $f;
}
function ndw_atomic(string $path,array $data): void {
    $temp=ndw_tmp(dirname($path));
    try {
        $json=json_encode($data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE)."\n";
        if(strlen($json)>NDW_CACHE_LIMIT || file_put_contents($temp,$json)!==strlen($json)) throw new RuntimeException('Cache schrijven mislukt');
        if(!rename($temp,$path)) throw new RuntimeException('Cache publiceren mislukt');
    } finally {if(is_file($temp)) unlink($temp);}
}
function ndw_deadline(?float $deadline): void {if($deadline!==null && microtime(true)>$deadline)throw new RuntimeException('NDW tijdslimiet bereikt');}
function ndw_fetch(string $temp,?float $deadline=null): void {
    if (!extension_loaded('curl')) {ndw_fetch_stream($temp,$deadline);return;}
    $f=fopen($temp,'wb'); if(!$f) throw new RuntimeException('Tijdelijk downloadbestand niet beschikbaar');
    $ch=curl_init(NDW_URL); $total=0;
    try {
        curl_setopt_array($ch,[CURLOPT_FOLLOWLOCATION=>false,CURLOPT_PROTOCOLS=>CURLPROTO_HTTPS,CURLOPT_CONNECTTIMEOUT=>5,CURLOPT_TIMEOUT=>$deadline===null?25:max(1,min(25,(int)($deadline-microtime(true)))),
            CURLOPT_SSL_VERIFYPEER=>true,CURLOPT_SSL_VERIFYHOST=>2,CURLOPT_USERAGENT=>'Oefenlab-NDW-aggregatie/1.0',
            CURLOPT_WRITEFUNCTION=>function($ch,string $data) use ($f,&$total): int {
                $total+=strlen($data); if($total>NDW_COMPRESSED_LIMIT) return 0;
                $written=fwrite($f,$data); return $written===false ? 0 : $written;
            }]);
        $ok=curl_exec($ch); $code=curl_errno($ch); $http=curl_getinfo($ch,CURLINFO_RESPONSE_CODE);
        if($ok!==true || $http!==200 || $total<2) throw new RuntimeException('NDW download mislukt (curl '.$code.', HTTP '.$http.')');
        ndw_deadline($deadline);
    } finally {curl_close($ch);fclose($f);}
}
function ndw_fetch_stream(string $temp,?float $deadline): void {
    // Existing Oefenlab hosting may expose allow_url_fopen rather than cURL.
    // Fixed HTTPS endpoint, TLS verification, no redirects/user-supplied URL.
    if(!ini_get('allow_url_fopen'))throw new RuntimeException('PHP HTTPS transport ontbreekt');
    $ttl=$deadline===null?5:max(1,min(5,(int)($deadline-microtime(true))));
    $ctx=stream_context_create(['http'=>['timeout'=>$ttl,'follow_location'=>0,'max_redirects'=>0,'ignore_errors'=>false,'user_agent'=>'Oefenlab-NDW-aggregatie/1.0','header'=>"Accept-Encoding: identity\r\n"],'ssl'=>['verify_peer'=>true,'verify_peer_name'=>true,'allow_self_signed'=>false]]);
    $in=@fopen(NDW_URL,'rb',false,$ctx);if(!$in)throw new RuntimeException('NDW HTTPS stream openen mislukt');
    $out=fopen($temp,'wb');if(!$out){fclose($in);throw new RuntimeException('Tijdelijk downloadbestand niet beschikbaar');}
    try {
        $meta=stream_get_meta_data($in);$headers=$meta['wrapper_data']??[];
        if(!is_array($headers)||!preg_match('/^HTTP\/\S+ 200(?: |$)/',($headers[0]??'')))throw new RuntimeException('NDW HTTPS status niet 200');
        stream_set_timeout($in,$ttl);$total=0;
        while(!feof($in)) {
            ndw_deadline($deadline);$d=fread($in,65536);
            if($d===false||($d===''&&!feof($in))||stream_get_meta_data($in)['timed_out'])throw new RuntimeException('NDW HTTPS stream vertraagd');
            $total+=strlen($d);if($total>NDW_COMPRESSED_LIMIT||fwrite($out,$d)!==strlen($d))throw new RuntimeException('NDW download te groot of schrijven mislukt');
        }
        if($total<2)throw new RuntimeException('NDW leeg');
    } finally {fclose($in);fclose($out);}
}
function ndw_decompress(string $src,string $dest,?float $deadline=null): void {
    if(!extension_loaded('zlib')) throw new RuntimeException('PHP zlib ontbreekt');
    clearstatcache(true,$src);
    $size=filesize($src); if($size===false || $size>NDW_COMPRESSED_LIMIT || $size<2) throw new RuntimeException('NDW gzip te groot of leeg');
    $magic=fopen($src,'rb');if(!$magic)throw new RuntimeException('NDW gzip ontbreekt');
    try {if(fread($magic,2)!=="\x1f\x8b")throw new RuntimeException('NDW feed is geen gzip');}
    finally {fclose($magic);}
    $in=gzopen($src,'rb');$out=fopen($dest,'wb'); if(!$in || !$out) throw new RuntimeException('Uitpakken niet beschikbaar');
    $total=0;$tail='';
    try {
        while(!gzeof($in)) {
            ndw_deadline($deadline);
            $s=gzread($in,65536); if($s===false || ($s==='' && !gzeof($in))) throw new RuntimeException('NDW gzip corrupt');
            $total+=strlen($s);if($total>NDW_XML_LIMIT)throw new RuntimeException('NDW XML te groot');
            $check=$tail.$s;
            if(str_contains($check,'<!DOCTYPE') || str_contains($check,'<!ENTITY') || str_contains($check,"\0")) throw new RuntimeException('DTD/entity of niet-UTF8 XML geweigerd');
            $tail=substr($check,-16);
            if(fwrite($out,$s)!==strlen($s))throw new RuntimeException('Uitpakken schrijven mislukt');
        }
    } finally {gzclose($in);fclose($out);}
}
function ndw_doc(string $xml): DOMDocument {
    $doc=new DOMDocument();
    if(!$doc->loadXML($xml,LIBXML_NONET|LIBXML_NOERROR|LIBXML_NOWARNING) || $doc->doctype!==null) throw new RuntimeException('Ongeldige meetwaarde XML');
    return $doc;
}
function ndw_element(DOMDocument $d,string $local): ?DOMElement {
    $node=$d->getElementsByTagNameNS('*',$local)->item(0);
    return $node instanceof DOMElement ? $node : null;
}
function ndw_attr(DOMElement $e,string $name): ?string {return $e->hasAttribute($name)?$e->getAttribute($name):null;}
function ndw_value(string $xml,string $typ): ?float {
    $doc=ndw_doc($xml);
    if(ndw_element($doc,'measurementOrCalculationTime')!==null)return null;
    $node=ndw_element($doc,$typ==='f'?'vehicleFlow':'averageVehicleSpeed');
    if($node===null || $node->hasAttribute('measurementOrCalculationTime'))return null;
    $quality=ndw_attr($node,'supplierCalculatedDataQuality');$q=ndw_num($quality);
    if($quality!==null && ($q===null || $q<80 || $q>100))return null;
    $n=ndw_num(ndw_element($doc,$typ==='f'?'vehicleFlowRate':'speed')?->textContent);
    $count=ndw_num(ndw_attr($node,'numberOfInputValuesUsed'));
    if($n===null || $n<0 || ($typ==='f' && $n>3600) || ($typ==='s' && ($n>180 || $count===0.0)))return null;
    return $n;
}
function ndw_observation(array $readings,?int $lanes): ?array {
    if($lanes===null || $lanes<1 || $lanes>8)return null;
    $values=[];$numbered=array_filter($readings,fn($k)=>$k!=='total',ARRAY_FILTER_USE_KEY);
    if(count($numbered)===$lanes) {
        for($i=1;$i<=$lanes;$i++){
            $f=$numbered[$i]['f']??null;$s=$numbered[$i]['s']??null;
            if($f===null || ($f>0 && ($s===null || $s<=0))){$values=[];break;}
            $values[]=[$f,$f>0?$s:null];
        }
    }
    if(!$values && isset($readings['total'])) {
        $f=$readings['total']['f']??null;$s=$readings['total']['s']??null;
        if($f!==null && ($f==0 || ($s!==null&&$s>0)))$values=[[$f/$lanes,$f>0?$s:null]];
    }
    if(!$values)return null;
    $flow=0.;$weighted=0.;$weight=0.;
    foreach($values as [$f,$s]) {$flow+=$f;if($f>0&&$s!==null){$weight+=$f;$weighted+=$f*$s;}}
    return ['flow'=>$flow/count($values),'speed'=>$weight>0?$weighted/$weight:null];
}
function ndw_median(array $xs): ?float {
    if(!$xs)return null;sort($xs,SORT_NUMERIC);$n=count($xs);$i=intdiv($n,2);
    return $n%2?(float)$xs[$i]:($xs[$i-1]+$xs[$i])/2;
}
function ndw_label(float $f,?float $s,string $class): string {
    [$low,$high,$density]=NDW_CLASSES[$class];
    if($f>=$high || ($f>=$low && $s && $f/max($s,10)>=$density))return 'druk';
    if($f<=$low && ($s===null || $f/max($s,10)<$density))return 'rustig';
    return 'normaal';
}
function ndw_summary(array $rs,int $configured,string $class): array {
    $cells=[];$labels=[];$scores=['rustig'=>0,'normaal'=>1,'druk'=>2];$times=[];
    foreach($rs as $r) {
        $cells[$r['cell']][]=$r;$l=ndw_label($r['flow'],$r['speed'],$class);$labels[$l]=($labels[$l]??0)+1;$times[]=$r['time'];
    }
    $flows=[];$speeds=[];$ratings=[];
    foreach($cells as $set) {
        $flows[]=ndw_median(array_column($set,'flow'));
        $ss=array_values(array_filter(array_column($set,'speed'),fn($x)=>$x!==null));
        if($ss)$speeds[]=ndw_median($ss);
        $ratings[]=ndw_median(array_map(fn($r)=>$scores[ndw_label($r['flow'],$r['speed'],$class)],$set));
    }
    $count=count($rs);$nb=count($cells);$ok=$nb>=3 && $count>=3;
    $flow=ndw_median($flows);$speed=ndw_median($speeds);$rate=ndw_median($ratings);
    return ['drukte'=>$ok?($rate<.5?'rustig':($rate>1.5?'druk':'normaal')):null,'status'=>$ok?'geschat':'onvoldoende-data',
        'vertrouwen'=>$ok?($nb>=10&&$count>=max(10,.5*$configured)?'redelijk':'beperkt'):'onvoldoende','meetlocaties'=>$count,'geconfigureerdeLocaties'=>$configured,'dekkingCellen'=>$nb,
        'medianeVoertuigenPerUurPerRijstrook'=>$flow!==null?(int)round($flow,0,PHP_ROUND_HALF_EVEN):null,
        'medianeSnelheidKmh'=>$speed!==null?(int)round($speed,0,PHP_ROUND_HALF_EVEN):null,
        'metingenVan'=>$times?ndw_iso(min($times)):null,'metingenTot'=>$times?ndw_iso(max($times)):null,'verdeling'=>(object)$labels];
}
function ndw_parse(string $xml,array $mapping,int $now,?float $deadline=null): array {
    if(!class_exists('XMLReader') || !class_exists('DOMDocument'))throw new RuntimeException('PHP XMLReader/DOM ontbreken');
    if(($mapping['schema']??null)!==1 || !is_array($mapping['locaties']??null) || !is_array($mapping['kaarten']??null))throw new RuntimeException('Ongeldige NDW mapping');
    $reader=new XMLReader();$siteDepth=null;$measuredDepth=null;$pub=null;$root=false;$measured=false;$site=null;$id=null;$timestamp=null;$values=[];$groups=[];$configured=[];$seen=[];
    $counts=['config_mapped'=>count($mapping['locaties']),'measure_total'=>0,'matched'=>0,'version_mismatch'=>0,'stale'=>0,'invalid'=>0,'ok'=>0];
    foreach($mapping['locaties'] as $s)foreach($s['g'] as $city=>[$class,$cell])$configured[$city][$class]=($configured[$city][$class]??0)+1;
    $before=libxml_use_internal_errors(true);
    try {
        if(!$reader->open($xml,null,LIBXML_NONET|LIBXML_NOERROR|LIBXML_NOWARNING))throw new RuntimeException('NDW XML openen mislukt');
        $reader->setParserProperty(XMLReader::LOADDTD,false);$reader->setParserProperty(XMLReader::SUBST_ENTITIES,false);
        $nodes=0;
        while($reader->read()) {
            if((++$nodes & 4095)===0)ndw_deadline($deadline);
            if($reader->nodeType===XMLReader::DOC_TYPE)throw new RuntimeException('DTD geweigerd');
            $local=$reader->localName;$depth=$reader->depth;
            if($reader->nodeType===XMLReader::ELEMENT) {
                if($depth===0) {
                    if($local!=='messageContainer' || $reader->namespaceURI!==NDW_NS.'messageContainer' || $reader->getAttribute('modelBaseVersion')!=='3')throw new RuntimeException('Geen DATEX II v3');
                    $root=true;
                } elseif($local==='payload' && str_ends_with($reader->getAttributeNs('type','http://www.w3.org/2001/XMLSchema-instance')??'','MeasuredDataPublication')) {
                    $measuredDepth=$depth;$measured=true;
                } elseif($measuredDepth!==null && $local==='publicationTime' && $depth===$measuredDepth+1) {
                    $pub=ndw_time($reader->readString());
                } elseif($measuredDepth!==null && $local==='siteMeasurements' && $depth===$measuredDepth+1) {
                    $siteDepth=$depth;$site=null;$id=null;$timestamp=null;$values=[];$counts['measure_total']++;
                } elseif($siteDepth!==null && $depth===$siteDepth+1 && $local==='measurementSiteReference') {
                    $id=$reader->getAttribute('id');$site=$mapping['locaties'][$id]??null;
                    if($site!==null){$counts['matched']++;if($reader->getAttribute('version')!==$site['v']){$counts['version_mismatch']++;$site=null;}}
                } elseif($site!==null && $siteDepth!==null && $depth===$siteDepth+1 && $local==='physicalQuantity') {
                    $c=$site['c'][$reader->getAttribute('index')]??null;
                    if($c!==null) {
                        [$typ,$lane]=$c;$lane=$lane??'total';
                        if(!isset($values[$lane][$typ])) {$v=ndw_value($reader->readOuterXml(),$typ);if($v!==null)$values[$lane][$typ]=$v;}
                    }
                } elseif($site!==null && $siteDepth!==null && $depth===$siteDepth+1 && $local==='measurementTimeDefault'){
                    $timestamp=ndw_time(ndw_element(ndw_doc($reader->readOuterXml()),'timeValue')?->textContent);
                }
            } elseif($reader->nodeType===XMLReader::END_ELEMENT) {
                if($siteDepth!==null && $local==='siteMeasurements' && $depth===$siteDepth) {
                    if($site!==null) {
                        if(isset($seen[$id]))throw new RuntimeException('Dubbele NDW meting');$seen[$id]=true;
                        if(!ndw_fresh($timestamp,$now))$counts['stale']++;
                        else {
                            $obs=ndw_observation($values,$site['l']);
                            if($obs===null)$counts['invalid']++;
                            else {$counts['ok']++;foreach($site['g'] as $city=>[$class,$cell])$groups[$city][$class][]=$obs+['time'=>$timestamp,'cell'=>$cell];}
                        }
                    }
                    $siteDepth=null;$site=null;
                } elseif($measuredDepth!==null && $local==='payload' && $depth===$measuredDepth)$measuredDepth=null;
            }
        }
        foreach(libxml_get_errors() as $err)if($err->level>=LIBXML_ERR_ERROR)throw new RuntimeException('NDW XML parse mislukt');
        if(!$root || !$measured || !$counts['measure_total'] || !ndw_fresh($pub,$now))throw new RuntimeException('Ontbrekende/verouderde NDW publicatie');
    } finally {$reader->close();libxml_clear_errors();libxml_use_internal_errors($before);}
    $out=['schema'=>1,'bron'=>ndw_source(),'geschat'=>true,'publicatieTijd'=>ndw_iso($pub),'berekendOp'=>ndw_iso($now),'vervaltOp'=>ndw_iso($pub+NDW_MAX_AGE),'meetkwaliteit'=>$counts,'gebieden'=>[]];
    $oldest=$pub;
    foreach($mapping['kaarten'] as $city=>$meta) {
        $ways=[];foreach(NDW_CLASSES as $class=>$_) {
            $s=ndw_summary($groups[$city][$class]??[],$configured[$city][$class]??0,$class);
            if($s['drukte']!==null)$oldest=min($oldest,ndw_time($s['metingenVan']));
            $ways[$class]=$s;
        }
        $out['gebieden'][$city]=['wegen'=>$ways,'koppeling'=>['mapped'=>$meta['meetlocaties']],'kaartSha256'=>$meta['sha256']??null];
    }
    $out['vervaltOp']=ndw_iso($oldest+NDW_MAX_AGE);
    return $out;
}
function ndw_unavailable(int $now,string $reason='geen-actuele-data'): array {
    return ['schema'=>1,'bron'=>ndw_source(),'geschat'=>true,'publicatieTijd'=>null,'berekendOp'=>ndw_iso($now),'vervaltOp'=>null,'status'=>$reason,'gebieden'=>(object)[]];
}
function ndw_cache(string $dir,int $now): array {
    try {
        $cache=ndw_read_json($dir.'/drukte-cache.json',NDW_CACHE_LIMIT);
        $expires=ndw_time($cache['vervaltOp']??null);$pub=ndw_time($cache['publicatieTijd']??null);
        if(($cache['schema']??null)!==1 || ($cache['geschat']??null)!==true || ($cache['bron']['naam']??null)!=='NDW' || !is_array($cache['gebieden']??null) || $expires===null || $expires<$now || !ndw_fresh($pub,$now) || $expires>$pub+NDW_MAX_AGE)return ndw_unavailable($now);
        return $cache;
    } catch(Throwable $e){return ndw_unavailable($now);}
}

/** Both cron and the optional FPM post-response worker share this lock/throttle.
 * No request data is used. Cache namespace is operator-configured and private.
 * A failed attempt leaves the previous file intact and never extends its TTL.
 */
function ndw_refresh(string $dir,string $mappingPath,int $budget=45,?callable $download=null): array {
    $real=realpath($dir);
    $map=realpath($mappingPath);
    $uid=$real ? ndw_effective_uid($real) : null;
    if(!$real || $uid===null || ndw_secure_dir($dir,$uid)!==$real || !is_writable($real) || !$map || !is_file($map))throw new RuntimeException('Private cache/mapping ontbreekt');
    // Refuse to refresh far before expiration. Freshness checked independently of lock;
    // concurrent workers will either acquire exclusive lock or return without waiting.
    $now=time();$cache=ndw_cache($real,$now);$expires=ndw_time($cache['vervaltOp']??null);
    if($expires!==null && $expires>$now+45)return ['status'=>'fresh'];
    if(is_link($real.'/refresh.lock'))throw new RuntimeException('NDW lock symlink geweigerd');
    $lock=fopen($real.'/refresh.lock','c+');if(!$lock)throw new RuntimeException('NDW lock niet beschikbaar');
    chmod($real.'/refresh.lock',0600);
    if(!flock($lock,LOCK_EX|LOCK_NB)){fclose($lock);return ['status'=>'busy'];}
    $gz=null;$xml=null;
    try {
        rewind($lock);$last=(int)stream_get_contents($lock,32);
        $now=time();if($last>$now-60 && $last<=$now)return ['status'=>'throttled'];
        rewind($lock);ftruncate($lock,0);fwrite($lock,(string)$now);fflush($lock);
        $deadline=microtime(true)+max(5,min(45,$budget));
        $mapping=ndw_read_json($map,NDW_MAPPING_LIMIT);
        $gz=ndw_tmp($real);$xml=ndw_tmp($real);
        // Download callback exists for local tests only; HTTP and CLI use the
        // fixed NDW endpoint. No external/user callback is ever accepted.
        if($download!==null)$download($gz,$deadline);else ndw_fetch($gz,$deadline);
        ndw_decompress($gz,$xml,$deadline);
        $result=ndw_parse($xml,$mapping,time(),$deadline);
        if(ndw_time($result['vervaltOp'])<time())throw new RuntimeException('NDW resultaat verlopen tijdens verwerking');
        ndw_atomic($real.'/drukte-cache.json',$result);
        return ['status'=>'updated','vervaltOp'=>$result['vervaltOp']];
    } finally {
        if($gz && is_file($gz))unlink($gz);
        if($xml && is_file($xml))unlink($xml);
        flock($lock,LOCK_UN);fclose($lock);
    }
}
