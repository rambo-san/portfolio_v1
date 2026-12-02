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

test('assisted quiz can resume at its current question without losing its keepsake',async()=>{
 const {returnToGame,keptOutcome}=await import('./game-state.ts');
 let state=answerQuiz(newGameSession(),demoGames,demoGames.quiz.questions[0].answer);
 state=finishGame(state,'quiz',true);const answers=[...state.answers];
 state=returnToGame(state,'quiz');assert.deepEqual(state.answers,answers);assert.equal(state.outcomes.quiz,undefined);
 assert.deepEqual(earnedRewards(state,demoGames),['quiz-keepsake']);assert.equal(keptOutcome(state,'quiz'),'assisted');
 for(const question of demoGames.quiz.questions.slice(1))state=answerQuiz(state,demoGames,question.answer);
 assert.equal(state.outcomes.quiz,'solved');assert.equal(keptOutcome(state,'quiz'),'solved');
 state=returnToGame(state,'quiz');assert.deepEqual(state.answers,[]);assert.equal(state.outcomes.quiz,undefined);assert.deepEqual(earnedRewards(state,demoGames),['quiz-keepsake']);
});
test('puzzle assistance preserves the board; replay only reshuffles a completed puzzle',async()=>{
 const {returnToGame}=await import('./game-state.ts');let state={...newGameSession(),tiles:[1,0,2,3,4,5,6,7,8]};
 state=finishGame(state,'puzzle',true);state=returnToGame(state,'puzzle');assert.deepEqual(state.tiles,[1,0,2,3,4,5,6,7,8]);
 state=swapPuzzle(state,0,1);assert.equal(state.outcomes.puzzle,'solved');
 state=returnToGame(state,'puzzle');assert.equal(solvedPuzzle(state.tiles),false);assert.equal(state.outcomes.puzzle,undefined);assert.deepEqual(earnedRewards(state,demoGames),['puzzle-keepsake']);
});
test('box assistance resumes selected answers and replay retains discovered clues and other games',async()=>{
 const {returnToGame}=await import('./game-state.ts');let state=newGameSession();
 for(const clue of demoGames.clues)state=discoverClue(state,clue.id,demoGames);
 const choices=Object.fromEntries(demoGames.clues.map(c=>[c.id,c.answer]));state={...state,boxChoices:choices};
 state=finishGame(state,'quiz',true);state=finishGame(state,'box',true);state=returnToGame(state,'box');
 assert.deepEqual(state.boxChoices,choices);assert.equal(state.clues.length,3);assert.equal(state.outcomes.quiz,'assisted');
 state=unlockBox(state,demoGames,state.boxChoices);assert.equal(state.outcomes.box,'solved');
 state=returnToGame(state,'box');assert.deepEqual(state.boxChoices,{});assert.equal(state.clues.length,3);assert.equal(earnedRewards(state,demoGames).length,2);
});
test('previous-session assisted outcomes can resume even before kept-outcome tracking existed',async()=>{
 const {returnToGame}=await import('./game-state.ts');const state={...newGameSession(),outcomes:{quiz:'assisted'},keptOutcomes:undefined};
 const resumed=returnToGame(state,'quiz');assert.equal(resumed.outcomes.quiz,undefined);assert.deepEqual(earnedRewards(resumed,demoGames),['quiz-keepsake']);
});
test('quiz-only manifests with five options validate and complete cleanly',async()=>{
 const {giftGames}=await import('./content.ts');
 const parsed=parseGiftContent({...manifest,games:giftGames},'her');
 assert.equal(parsed.games.quiz.questions.length,3);
 assert.equal(parsed.games.quiz.questions[1].options.length,5);
 assert.equal(parsed.games.puzzle,undefined);
 assert.equal(parsed.games.box,undefined);
 let state=newGameSession();
 for(const q of parsed.games.quiz.questions)state=answerQuiz(state,parsed.games,q.answer);
 assert.equal(state.outcomes.quiz,'solved');
 assert.deepEqual(earnedRewards(state,parsed.games),['quiz-keepsake']);
});
