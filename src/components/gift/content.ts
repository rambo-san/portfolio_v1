export type GiftReward={id:string;title:string;body:string;storagePath?:string;demoSrc?:string};
export type QuizQuestion={id:string;prompt:string;options:string[];answer:number;hint:string;correct:string;wrong:string};
export type MemoryClue={id:string;title:string;body:string;hint:string;options:string[];answer:number};
export type GiftGames={quiz:{title:string;questions:QuizQuestion[];rewardId:string};puzzle?:{title:string;hint:string;storagePath?:string;demoSrc?:string;rewardId:string};box?:{title:string;clueIds:string[];rewardId:string};clues?:MemoryClue[];rewards:GiftReward[]};

export function isGameItemActive(id:string,kind:string,games?:GiftGames){
  if(!games)return false;
  if(id==='quiz')return Boolean(games.quiz);
  if(id==='puzzle')return Boolean(games.puzzle);
  if(id==='box')return Boolean(games.box);
  if(kind==='clue')return Boolean(games.clues?.some(c=>c.id===id));
  return false;
}
export type MemoryContent = { caption: string; storagePath?: string };
export type GiftContent = {
  recipient: string;
  rooms: Record<string,{title:string;dateLabel:string;items:Record<string,MemoryContent>}>;
  letter: {title:string;body:string;signature:string};
  bonus: {title:string;body:string};
  musicPath?: string;
  games?: GiftGames;
};

export function assertPrivatePath(path: string, uid: string) {
  if (!uid || !path.startsWith(`gift/${uid}/`) || path.includes('..') || path.includes('://') || path.includes('?') || path.includes('#') || path.includes('\\')) {
    throw new Error('This media path is not authorized for the gift.');
  }
  return path;
}

export function parseGiftContent(value: unknown, uid: string): GiftContent {
  if (!value || typeof value!=='object') throw new Error('The gift content is not valid.');
  const source=value as Record<string,unknown>;
  const text=(v:unknown,max=3000)=>{
    if(typeof v!=='string' || v.length>max)throw new Error('A gift text field is invalid.');
    return v;
  };
  if(!source.rooms || typeof source.rooms!=='object' || Array.isArray(source.rooms))throw new Error('Gift rooms are invalid.');
  const rooms:GiftContent['rooms']={};
  const entries=Object.entries(source.rooms);
  if(entries.length>30)throw new Error('Too many rooms.');
  for(const [id,raw] of entries){
    if(!/^[a-z0-9-]+$/.test(id) || !raw || typeof raw!=='object')throw new Error('Invalid room.');
    const room=raw as Record<string,unknown>;
    if(!room.items || typeof room.items!=='object')throw new Error('Invalid memories.');
    const items:Record<string,MemoryContent>={};
    const itemEntries=Object.entries(room.items);
    if(itemEntries.length>30)throw new Error('Too many memories.');
    for(const [itemId,itemRaw]of itemEntries){
      if(!/^[a-z0-9-]+$/.test(itemId) || !itemRaw || typeof itemRaw!=='object')throw new Error('Invalid memory.');
      const item=itemRaw as Record<string,unknown>;
      items[itemId]={caption:text(item.caption),...(item.storagePath?{storagePath:assertPrivatePath(text(item.storagePath,500),uid)}:{})};
    }
    rooms[id]={title:text(room.title,160),dateLabel:text(room.dateLabel,80),items};
  }
  const letter=source.letter as Record<string,unknown>|undefined;
  const bonus=source.bonus as Record<string,unknown>|undefined;
  if(!letter || !bonus)throw new Error('The letter or surprise is missing.');
  const games=source.games===undefined?undefined:parseGiftGames(source.games,uid);
  return {recipient:text(source.recipient,100),rooms,...(games?{games}:{}),
    letter:{title:text(letter.title,160),body:text(letter.body,30000),signature:text(letter.signature,160)},
    bonus:{title:text(bonus.title,160),body:text(bonus.body,12000)},
    ...(source.musicPath?{musicPath:assertPrivatePath(text(source.musicPath,500),uid)}:{})};
}

export const demoContent:GiftContent={
  recipient:'you',rooms:{},
  letter:{title:'A letter, just for you',body:'This is where your personal letter will live.\n\nReplace this placeholder with the things only you can say: a favourite memory, the little things you appreciate, and everything you are looking forward to together.\n\nThe finished letter will be loaded privately after sign-in. Until then, this preview contains no personal message.',signature:'Your signature goes here'},
  bonus:{title:'You found the little extra',body:'Every heart, every corner. This is a placeholder for your secret message or favourite memory. The real surprise will be private.'},
};

export function parseGiftGames(raw:unknown,uid:string):GiftGames{
  const object=(v:unknown):Record<string,unknown>=>{if(!v||typeof v!=='object'||Array.isArray(v))throw new Error('Invalid game content.');return v as Record<string,unknown>;};
  const text=(v:unknown,max=2000)=>{if(typeof v!=='string'||!v.trim()||v.length>max)throw new Error('Invalid game text.');return v;};
  const id=(v:unknown)=>{const value=text(v,64);if(!/^[a-z0-9-]+$/.test(value)||['__proto__','constructor','prototype'].includes(value))throw new Error('Invalid game ID.');return value;};
  const list=(v:unknown,max:number,min=1)=>{if(!Array.isArray(v)||v.length<min||v.length>max)throw new Error('Invalid game list.');return v;};
  const options=(v:unknown)=>list(v,5,2).map(v=>text(v,200));
  const answer=(v:unknown,choices:string[])=>{if(!Number.isInteger(v)||Number(v)<0||Number(v)>=choices.length)throw new Error('Invalid answer.');return Number(v);};
  const unique=<T extends {id:string}>(values:T[])=>{if(new Set(values.map(v=>v.id)).size!==values.length)throw new Error('Duplicate game ID.');return values;};
  const path=(v:unknown)=>v===undefined?{}:{storagePath:assertPrivatePath(text(v,500),uid)};
  const source=object(raw);
  const rewards=unique(list(source.rewards,12).map(v=>{const r=object(v);return {id:id(r.id),title:text(r.title,160),body:text(r.body,5000),...path(r.storagePath)};}));
  const rewardId=(v:unknown)=>{const key=id(v);if(!rewards.some(r=>r.id===key))throw new Error('Missing reward.');return key;};
  let clues:MemoryClue[]|undefined;
  if(source.clues!==undefined){
    clues=unique(list(source.clues,3,3).map(v=>{const c=object(v),choices=options(c.options);return{id:id(c.id),title:text(c.title,160),body:text(c.body),hint:text(c.hint),options:choices,answer:answer(c.answer,choices)};}));
    if(!['clue-one','clue-two','clue-three'].every(key=>clues!.some(c=>c.id===key)))throw new Error('Clue IDs must match the three gallery plaques.');
  }
  const quiz=object(source.quiz);
  const questions=unique(list(quiz.questions,12).map(v=>{const q=object(v),choices=options(q.options);return {id:id(q.id),prompt:text(q.prompt,500),options:choices,answer:answer(q.answer,choices),hint:text(q.hint),correct:text(q.correct),wrong:text(q.wrong)};}));
  let parsedPuzzle:GiftGames['puzzle'];
  if(source.puzzle!==undefined){
    const puzzle=object(source.puzzle);
    if(puzzle.storagePath===undefined)throw new Error('A private puzzle photo is required.');
    parsedPuzzle={title:text(puzzle.title,160),hint:text(puzzle.hint),...path(puzzle.storagePath),rewardId:rewardId(puzzle.rewardId)};
  }
  let parsedBox:GiftGames['box'];
  if(source.box!==undefined){
    if(!clues)throw new Error('Clues are required when the keepsake box is enabled.');
    const box=object(source.box);
    const clueIds=list(box.clueIds,3,3).map(id);
    if(new Set(clueIds).size!==3||clueIds.some(key=>!clues!.some(c=>c.id===key)))throw new Error('Invalid box clue references.');
    parsedBox={title:text(box.title,160),clueIds,rewardId:rewardId(box.rewardId)};
  }
  return {quiz:{title:text(quiz.title,160),questions,rewardId:rewardId(quiz.rewardId)},...(parsedPuzzle?{puzzle:parsedPuzzle}:{}),...(parsedBox?{box:parsedBox}:{}),...(clues?{clues}:{}),rewards};
}

// Synthetic examples only. Personal stories belong exclusively in the private manifest.
export const demoGames:GiftGames={
 quiz:{title:'How well do you know this little world?',rewardId:'quiz-keepsake',questions:[
  {id:'q-one',prompt:'What is the best pace for this museum?',options:['A dramatic sprint','Your own pace','A strict timetable','Backwards, obviously'],answer:1,hint:'There is no finish time.',correct:'Exactly. The exhibits can wait for you.',wrong:'Ambitious! But this is a wandering sort of place.'},
  {id:'q-two',prompt:'What opens the final letter?',options:['All twenty hearts','A perfect quiz score','Simply walking there','A secret handshake'],answer:2,hint:'Your letter is always yours.',correct:'No tests to pass for that one.',wrong:'Nice try. Affection does not need a high score.'},
  {id:'q-three',prompt:'Which material is under your feet?',options:['Walnut wood','Marshmallow','Moon dust','Extremely fancy cardboard'],answer:0,hint:'Dark grain, gallery style.',correct:'A little less cardboard this time.',wrong:'Excellent interior design proposal. Perhaps next time.'},
  {id:'q-four',prompt:'What should you do if a puzzle gets stubborn?',options:['Declare war','Ask for a hint','Apologise to it','Leave the country'],answer:1,hint:'There is a button for it.',correct:'A little help is part of the fun.',wrong:'Tempting, but the hint button is closer.'},
  {id:'q-five',prompt:'What belongs in these frames eventually?',options:['Random stock photos','Only perfect moments','Your own shared memories','Museum tax forms'],answer:2,hint:'The ordinary little moments count too.',correct:'The real exhibition will be the two of you.',wrong:'These are synthetic examples until your memories arrive.'}
 ]},
 puzzle:{title:'A picture worth putting together',hint:'The sun belongs near the top right. Tap two pieces to swap them.',demoSrc:'/gift/placeholders/memory-0.webp',rewardId:'puzzle-keepsake'},
 box:{title:'The little keepsake box',clueIds:['clue-one','clue-two','clue-three'],rewardId:'box-keepsake'},
 clues:[
  {id:'clue-one',title:'01 · The beginning',body:'Synthetic clue: the sun in the first landscape is golden. Keep its colour in mind.',hint:'Look for the warm circle in the picture.',options:['Gold','Blue','Green'],answer:0},
  {id:'clue-two',title:'02 · The little things',body:'Synthetic clue: we keep little hearts around this gallery. Remember their shape.',hint:'The collection count in the corner gives it away.',options:['Triangle','Heart','Square'],answer:1},
  {id:'clue-three',title:'03 · No hurry',body:'Synthetic clue: the letter waits at the end, whether or not you play. Remember what is waiting.',hint:'It is written just for someone.',options:['A trophy','A bill','A letter'],answer:2}
 ],
 rewards:[
  {id:'quiz-keepsake',title:'A very unofficial expert',body:'Synthetic reward: this is where a teasing message or extra memory will live.'},
  {id:'puzzle-keepsake',title:'The pieces found each other',body:'Synthetic reward: replace this with a private photo and a story.',demoSrc:'/gift/placeholders/memory-1.webp'},
  {id:'box-keepsake',title:'A little extra, kept for you',body:'Synthetic reward: your special keepsake message goes here.'}
 ]
};
demoContent.games=demoGames;

export const giftGames:GiftGames={
  quiz:{title:'A question of us',rewardId:'quiz-keepsake',questions:[
    {id:'q-watch',prompt:'The date you gifted the watch to me:',options:['29th nov 2024','30th nov 2024','29th nov 2025','30th nov 2023'],answer:1,hint:'November 2024 — right at the end of the month.',correct:'30th Nov 2024 — still one of my favourite moments.',wrong:'Close! Think back to late November 2024.'},
    {id:'q-lock',prompt:'My phone lock key:',options:['892174','866818','866817','894174','866018'],answer:1,hint:'Starts with 866.',correct:'866818 — you know me too well.',wrong:'Not quite that one — try again.'},
    {id:'q-film',prompt:'First film we watched together:',options:['Amaran','Maaran','Pooran','Myran'],answer:0,hint:'Starts with A.',correct:'Amaran — our very first movie together.',wrong:'Wrong one! Think of the first one on the list.'}
  ]},
  rewards:[
    {id:'quiz-keepsake',title:'You know us so well',body:'Every date, every little detail, every first — thank you for remembering these moments with me.'}
  ]
};

export const giftContent:GiftContent={
  recipient:'you',
  rooms:{},
  games:giftGames,
  letter:{title:'Just for you',body:'Happy birthday.\n\nThank you for every little moment we have shared — from our very first movie together to every ordinary day in between.\n\nNo matter how busy things get, you are always my favourite place to come back to. Here is to many more chapters ahead.',signature:'Always yours'},
  bonus:{title:'You found every heart',body:'Twenty hearts across every corner of this little museum. Thank you for wandering through all of our memories together.'}
};
