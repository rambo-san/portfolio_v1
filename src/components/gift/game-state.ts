import type {GiftGames} from './content';
export type GameId='quiz'|'puzzle'|'box';
export type GameSession={answers:number[];tiles:number[];clues:string[];boxChoices:Record<string,number>;outcomes:Partial<Record<GameId,'solved'|'assisted'>>;keptOutcomes?:Partial<Record<GameId,'solved'|'assisted'>>};
export function solvedPuzzle(tiles:readonly number[]){return tiles.length===9&&tiles.every((tile,i)=>tile===i);}
export function shuffleTiles(random:()=>number=Math.random){
 const tiles=Array.from({length:9},(_,i)=>i);
 for(let i=8;i>0;i--){const j=Math.min(i,Math.max(0,Math.floor(random()*(i+1))));[tiles[i],tiles[j]]=[tiles[j],tiles[i]];}
 if(solvedPuzzle(tiles))[tiles[0],tiles[1]]=[tiles[1],tiles[0]];return tiles;
}
export function newGameSession():GameSession{return{answers:[],tiles:shuffleTiles(),clues:[],boxChoices:{},outcomes:{},keptOutcomes:{}};}
export function finishGame(state:GameSession,id:GameId,assisted=false):GameSession{
 if(state.outcomes[id])return state;const outcome=assisted?'assisted':'solved';return{...state,outcomes:{...state.outcomes,[id]:outcome},keptOutcomes:{...state.outcomes,...state.keptOutcomes,[id]:state.keptOutcomes?.[id]==='solved'?'solved':outcome}};
}
export function answerQuiz(state:GameSession,games:GiftGames,choice:number):GameSession{
 const question=games.quiz.questions[state.answers.length];if(!question||choice!==question.answer||state.outcomes.quiz)return state;
 const next={...state,answers:[...state.answers,choice]};return next.answers.length===games.quiz.questions.length?finishGame(next,'quiz'):next;
}
export function swapPuzzle(state:GameSession,a:number,b:number):GameSession{
 if(state.outcomes.puzzle||![a,b].every(i=>Number.isInteger(i)&&i>=0&&i<9)||a===b)return state;
 const tiles=[...state.tiles];[tiles[a],tiles[b]]=[tiles[b],tiles[a]];const next={...state,tiles};return solvedPuzzle(tiles)?finishGame(next,'puzzle'):next;
}
export function discoverClue(state:GameSession,id:string,games:GiftGames):GameSession{
 return !games.clues?.some(c=>c.id===id)||state.clues.includes(id)?state:{...state,clues:[...state.clues,id]};
}
export function unlockBox(state:GameSession,games:GiftGames,choices:Record<string,number>):GameSession{
 if(!games.box||!games.clues||!games.box.clueIds.every(id=>state.clues.includes(id)&&games.clues?.find(c=>c.id===id)?.answer===choices[id]))return state;
 return finishGame(state,'box');
}
export function earnedRewards(state:GameSession,games:GiftGames){return [...new Set((['quiz','puzzle','box'] as GameId[]).filter(id=>Boolean(games[id])&&(state.outcomes[id]||state.keptOutcomes?.[id])).map(id=>games[id]!.rewardId))];}

export function keptOutcome(state:GameSession,id:GameId){return state.keptOutcomes?.[id]??state.outcomes[id];}
export function returnToGame(state:GameSession,id:GameId):GameSession{
 const outcome=state.outcomes[id];if(!outcome)return state;
 const outcomes={...state.outcomes};delete outcomes[id];
 const next={...state,outcomes,keptOutcomes:{...state.outcomes,...state.keptOutcomes}};
 if(id==='quiz'&&outcome==='solved')return{...next,answers:[]};
 if(id==='puzzle'&&solvedPuzzle(state.tiles))return{...next,tiles:shuffleTiles()};
 if(id==='box'&&outcome==='solved')return{...next,boxChoices:{}};
 return next;
}
