import test from 'node:test';
import assert from 'node:assert/strict';
import {assertPrivatePath,parseGiftContent} from './content.ts';
test('private paths stay inside the exact recipient namespace',()=>{
  assert.equal(assertPrivatePath('gift/recipient/photo.webp','recipient'),'gift/recipient/photo.webp');
  for(const bad of ['gift/other/photo.webp','gift/recipient/../secret','https://host/image','gift/recipient/p?token=secret','gift/recipient/p#hash','gift/recipient\\p'])assert.throws(()=>assertPrivatePath(bad,'recipient'));
});
test('private manifest rejects oversized or cross-recipient fields',()=>{
  const valid={recipient:'You',rooms:{beginning:{title:'A beginning',dateLabel:'Add a date',items:{photo:{caption:'A memory',storagePath:'gift/recipient/photo.webp'}}}},letter:{title:'Letter',body:'Text',signature:'Me'},bonus:{title:'Bonus',body:'Text'}};
  assert.equal(parseGiftContent(valid,'recipient').rooms.beginning.items.photo.caption,'A memory');
  assert.throws(()=>parseGiftContent(valid,'other'));
  assert.throws(()=>parseGiftContent({...valid,letter:{...valid.letter,body:'x'.repeat(30001)}},'recipient'));
});
