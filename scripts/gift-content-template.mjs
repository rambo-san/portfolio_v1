import {mkdir,writeFile} from 'node:fs/promises';
import {demoGames} from '../src/components/gift/content.ts';
import {allRooms} from '../src/components/gift/rooms.ts';
const uid=process.env.GIFT_RECIPIENT_UID;
if(!uid||!/^[A-Za-z0-9_-]{1,128}$/.test(uid))throw new Error('Set the actual recipient UID before generating a private manifest template.');
const rooms=Object.fromEntries(allRooms.map(room=>[room.id,{title:room.title,dateLabel:'REPLACE: your date or chapter label',items:Object.fromEntries(room.items.filter(item=>['photo','video'].includes(item.kind)).map(item=>[item.id,{caption:'REPLACE: your own caption',storagePath:`gift/${uid}/${item.id}.${item.kind==='video'?'mp4':'webp'}`}]))}]));
const games=structuredClone(demoGames);delete games.puzzle.demoSrc;games.puzzle.storagePath=`gift/${uid}/puzzle.webp`;for(const reward of games.rewards){if(reward.demoSrc){delete reward.demoSrc;reward.storagePath=`gift/${uid}/${reward.id}.webp`;}}
await mkdir('.gift-setup',{recursive:true});
await writeFile('.gift-setup/content.template.json',JSON.stringify({recipient:'REPLACE: recipient name',rooms,games,letter:{title:'REPLACE: letter title',body:'REPLACE: your personal letter',signature:'REPLACE: your signature'},bonus:{title:'REPLACE: bonus title',body:'REPLACE: private bonus message'}},null,2)+'\n',{flag:'wx'});
console.log('Created ignored .gift-setup/content.template.json. No uploads performed. Do not upload personal content before live UID-rule/CORS checks pass.');
