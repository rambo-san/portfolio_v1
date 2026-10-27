import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';

const uid=process.env.GIFT_RECIPIENT_UID??'';
const origins=(process.env.GIFT_ALLOWED_ORIGINS??'').split(',').filter(Boolean);
if(!/^[A-Za-z0-9_-]{1,128}$/.test(uid))throw new Error('Set GIFT_RECIPIENT_UID to her actual Firebase UID. No files were generated.');
if(!origins.length||origins.some(origin=>{
  try{const url=new URL(origin);return url.origin!==origin||!['https:','http:'].includes(url.protocol)||origin.includes('*');}catch{return true;}
}))throw new Error('Set GIFT_ALLOWED_ORIGINS to explicit comma-separated origins, without paths or wildcards.');
const output=path.resolve('.gift-setup');await mkdir(output,{recursive:true});
const rules=(await readFile('storage.gift.rules.template','utf8')).replaceAll('__RECIPIENT_UID__',uid);
await writeFile(path.join(output,'gift.rules.snippet.txt'),rules);
await writeFile(path.join(output,'cors.json'),JSON.stringify([{origin:origins,method:['GET','HEAD'],responseHeader:['Content-Type','Authorization','Content-Length','Content-Range'],maxAgeSeconds:3600}],null,2)+'\n');
console.log('Generated .gift-setup/gift.rules.snippet.txt and cors.json. These files have NOT been deployed. Review overlapping bucket rules and verify synthetic fixture access before any personal upload.');
