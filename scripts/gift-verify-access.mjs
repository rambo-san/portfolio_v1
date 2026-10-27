const {GIFT_RECIPIENT_UID:uid,GIFT_BUCKET:bucket,GIFT_RECIPIENT_ID_TOKEN:recipient,GIFT_UNRELATED_ID_TOKEN:unrelated}=process.env;
if(!uid||!bucket||!recipient||!unrelated)throw new Error('Supply UID, bucket and short-lived recipient/unrelated ID tokens privately through environment variables.');
const object=`gift/${uid}/access-fixture.txt`;
const url=`https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucket)}/o/${encodeURIComponent(object)}?alt=media`;
for(const [name,token,allowed]of [['recipient',recipient,true],['anonymous',null,false],['unrelated',unrelated,false]]){
  const response=await fetch(url,{headers:token?{Authorization:`Firebase ${token}`}:{},signal:AbortSignal.timeout(20000)});
  const pass=allowed?response.status===200:[401,403].includes(response.status);
  console.log(`${name}: HTTP ${response.status} ${pass?'PASS':'FAIL'}`);
  await response.body?.cancel();
  if(!pass)process.exitCode=1;
}
if(!process.exitCode)console.log('Fixture read checks passed. Also verify actual browser SDK reads with bucket CORS before setting GIFT_STORAGE_VERIFIED=true. Never commit ID tokens.');
