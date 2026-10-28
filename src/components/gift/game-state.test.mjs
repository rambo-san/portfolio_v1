import test from 'node:test';
import assert from 'node:assert/strict';
import {demoGames,parseGiftContent} from './content.ts';
import {newGameSession,shuffleTiles,solvedPuzzle,answerQuiz,swapPuzzle,discoverClue,unlockBox,finishGame,earnedRewards} from './game-state.ts';
const manifest={recipient:'You',rooms:{},letter:{title:'Letter',body:'Text',signature:'Me'},bonus:{title:'Bonus',body:'Text'}};
const privateGames=()=>({...structuredClone(demoGames),puzzle:{...demoGames.puzzle,storagePath:'gift/her/puzzle.webp'}});
test('optional games preserve legacy manifests and private schema rejects unsafe references',()=>{
 assert.equal(parseGiftContent(manifest,'her').games,undefined);
 assert.equal(parseGiftContent({...manifest,games:privateGames()},'her').games.quiz.questions.length,5);
 for(const mutate of [g=>g.puzzle.storagePath='gift/other/p.webp',g=>g.puzzle.storagePath='https://public/p.webp',g=>g.quiz.questions[0].answer=9,g=>g.quiz.questions.push(g.quiz.questions[0]),g=>g.quiz.rewardId='missing',g=>g.box.clueIds=['clue-one','clue-one','clue-three'],g=>g.rewards[0].storagePath='gift/her/p?token=x',g=>g.clues[0].id='constructor']){
  const games=privateGames();mutate(games);assert.throws(()=>parseGiftContent({...manifest,games},'her'));
 }
 const games=privateGames();games.rewards[0].demoSrc='https://bad.test/p';assert.equal(parseGiftContent({...manifest,games},'her').games.rewards[0].demoSrc,undefined);
});
test('quiz allows retries and finishes once without score or timer penalties',()=>{
 let state=newGameSession();const initial=state;
 state=answerQuiz(state,demoGames,0);assert.equal(state,initial);
 for(const q of demoGames.quiz.questions)state=answerQuiz(state,demoGames,q.answer);
 assert.equal(state.outcomes.quiz,'solved');assert.equal(earnedRewards(state,demoGames).length,1);
 assert.equal(finishGame(state,'quiz',true),state);
});
test('puzzle shuffles to a valid non-solved permutation and swaps reliably',()=>{
 for(const random of [()=>0,()=>.9999,Math.random]){const tiles=shuffleTiles(random);assert.deepEqual([...tiles].sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8]);assert.equal(solvedPuzzle(tiles),false);}
 const state={...newGameSession(),tiles:[1,0,2,3,4,5,6,7,8]};assert.equal(swapPuzzle(state,-1,1),state);
 const solved=swapPuzzle(state,0,1);assert.equal(solvedPuzzle(solved.tiles),true);assert.equal(solved.outcomes.puzzle,'solved');
});
test('clues work in any order, duplicate discovery is harmless and box requires correct discovered answers',()=>{
 let state=newGameSession();const choices=Object.fromEntries(demoGames.clues.map(c=>[c.id,c.answer]));assert.equal(unlockBox(state,demoGames,choices),state);
 for(const clue of [...demoGames.clues].reverse())state=discoverClue(state,clue.id,demoGames);
 assert.equal(discoverClue(state,'clue-one',demoGames),state);assert.equal(discoverClue(state,'unknown',demoGames),state);
 assert.equal(unlockBox(state,demoGames,{...choices,'clue-one':1}),state);
 assert.equal(unlockBox(state,demoGames,choices).outcomes.box,'solved');
});
test('skip preserves unfinished state, assisted outcomes are explicit and fresh sessions clear all private progress',()=>{
 let state=newGameSession();assert.deepEqual(earnedRewards(state,demoGames),[]);
 state=finishGame(state,'box',true);assert.equal(state.outcomes.box,'assisted');assert.deepEqual(earnedRewards(state,demoGames),['box-keepsake']);
 assert.equal(finishGame(state,'box'),state);const fresh=newGameSession();assert.deepEqual(fresh.outcomes,{});assert.deepEqual(fresh.clues,[]);assert.deepEqual(fresh.answers,[]);assert.deepEqual(fresh.boxChoices,{});
});
