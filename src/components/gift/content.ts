export type MemoryContent = { caption: string; storagePath?: string };
export type GiftContent = {
  recipient: string;
  rooms: Record<string,{title:string;dateLabel:string;items:Record<string,MemoryContent>}>;
  letter: {title:string;body:string;signature:string};
  bonus: {title:string;body:string};
  musicPath?: string;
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
  return {recipient:text(source.recipient,100),rooms,
    letter:{title:text(letter.title,160),body:text(letter.body,30000),signature:text(letter.signature,160)},
    bonus:{title:text(bonus.title,160),body:text(bonus.body,12000)},
    ...(source.musicPath?{musicPath:assertPrivatePath(text(source.musicPath,500),uid)}:{})};
}

export const demoContent:GiftContent={
  recipient:'you',rooms:{},
  letter:{title:'A letter, just for you',body:'This is where your personal letter will live.\n\nReplace this placeholder with the things only you can say: a favourite memory, the little things you appreciate, and everything you are looking forward to together.\n\nThe finished letter will be loaded privately after sign-in. Until then, this preview contains no personal message.',signature:'Your signature goes here'},
  bonus:{title:'You found the little extra',body:'Every heart, every corner. This is a placeholder for your secret message or favourite memory. The real surprise will be private.'},
};
