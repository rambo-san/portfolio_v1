'use client';
/* eslint-disable @next/next/no-img-element -- Private session blob URLs cannot pass through a public image optimizer. */
import {useEffect,useRef,useState,type Dispatch,type SetStateAction} from 'react';
import type {GiftGames,GiftReward} from './content';
import type {PrivateMediaStore} from './private-media';
import {answerQuiz,discoverClue,earnedRewards,finishGame,returnToGame,keptOutcome,swapPuzzle,unlockBox,type GameId,type GameSession} from './game-state';
export type GameViewId=GameId|'clue-one'|'clue-two'|'clue-three'|'keepsakes';
type Update=Dispatch<SetStateAction<GameSession>>;
function useGameImage(resource:{storagePath?:string;demoSrc?:string},media?:PrivateMediaStore){
 const [state,setState]=useState<{path:string;url:string;error:boolean}|null>(null);const[attempt,retry]=useState(0);
 const path=resource.storagePath;
 useEffect(()=>{if(!path||!media)return;let active=true;void media.resolve(path).then(url=>{if(active)setState({path,url,error:false});}).catch(()=>{if(active)setState({path,url:'',error:true});});return()=>{active=false;};},[path,media,attempt]);
 return{url:media?(state&&state.path===path?state.url:''):resource.demoSrc??'',error:Boolean(media&&state&&state.path===path&&state.error),retry:()=>{setState(null);retry(v=>v+1);}};
}
function Reward({reward,media,assisted}:{reward:GiftReward;media?:PrivateMediaStore;assisted?:boolean}){
 const image=useGameImage(reward,media);
 return <article className="gift-reward"><p className="gift-kicker">{assisted?'WITH A LITTLE HELP':'A LITTLE KEEPSAKE'}</p><h3>{reward.title}</h3><p>{reward.body}</p>{image.url&&<img src={image.url} alt={reward.title}/>} {image.error&&<p role="alert">This photo could not open. <button onClick={image.retry}>Try the photo again</button></p>}{reward.storagePath&&!image.url&&!image.error&&<p role="status">Opening your photo…</p>}</article>;
}
function Quiz({games,state,update}:{games:GiftGames;state:GameSession;update:Update}){
 const [hint,setHint]=useState(false),[feedback,setFeedback]=useState('');
 const question=games.quiz.questions[state.answers.length];
 const heading=useRef<HTMLHeadingElement>(null);useEffect(()=>{if(state.answers.length>0)heading.current?.focus();},[state.answers.length]);
 if(!question)return null;
 return <><p className="gift-game-progress">{state.answers.length+1} / {games.quiz.questions.length} · NO TIMER</p><h3 ref={heading} tabIndex={-1}>{question.prompt}</h3><div className="gift-quiz-options">{question.options.map((option,index)=><button key={index} onClick={()=>{setFeedback(index===question.answer?question.correct:question.wrong);if(index===question.answer){update(previous=>answerQuiz(previous,games,index));setHint(false);}}}><span>{String.fromCharCode(65+index)}</span>{option}</button>)}</div><p role="status" className="gift-game-feedback">{feedback||'Every answer is a reason to tell a little story.'}</p><button className="gift-control-choice" aria-expanded={hint} onClick={()=>setHint(v=>!v)}>{hint?'Hide hint':'Hint'}</button>{hint&&<p className="gift-game-hint">{question.hint}</p>}</>;
}
function Puzzle({games,state,update,media}:{games:GiftGames;state:GameSession;update:Update;media?:PrivateMediaStore}){
 const puzzle=games.puzzle;
 const image=useGameImage(puzzle??{},media);const[selected,select]=useState<number|null>(null),[hint,setHint]=useState(false);
 if(!puzzle)return null;
 if(image.error)return <p role="alert">The puzzle picture could not open. <button onClick={image.retry}>Try the picture again</button></p>;
 if(!image.url)return <p role="status">Opening the puzzle picture…</p>;
 return <><p>Tap one piece, then another to swap them. No dragging needed.</p><div className="gift-puzzle" role="group" aria-label="Photo puzzle, three rows and three columns">{state.tiles.map((tile,slot)=><button key={slot} aria-label={`Position ${slot+1}, piece ${tile+1}`} aria-pressed={selected===slot} onClick={()=>{if(selected===null)select(slot);else{update(previous=>swapPuzzle(previous,selected,slot));select(null);}}} style={{backgroundImage:`url("${image.url}")`,backgroundPosition:`${(tile%3)*50}% ${Math.floor(tile/3)*50}%`}}><span>{tile+1}</span></button>)}</div><p role="status" className="gift-game-progress">{selected===null?'Choose a piece.':`Piece ${state.tiles[selected]+1} selected. Choose its new position.`}</p><button className="gift-control-choice" aria-expanded={hint} onClick={()=>setHint(v=>!v)}>{hint?'Hide original':'Hint / see original'}</button>{hint&&<div className="gift-puzzle-hint"><p>{puzzle.hint}</p><img src={image.url} alt="Complete reference for the photo puzzle"/><p>Pieces run 1–3 across the top, then 4–6, then 7–9.</p></div>}</>;
}
function Box({games,state,update}:{games:GiftGames;state:GameSession;update:Update}){
 const choices=state.boxChoices;const[hint,setHint]=useState(false),[feedback,setFeedback]=useState('');
 if(!games.box||!games.clues?.length)return null;
 const clues=games.clues;
 return <><p>Three little memories. One little box. Follow the numbered brass plaques around the galleries, then bring their answers here.</p><p className="gift-game-progress">{state.clues.length} / 3 CLUES FOUND</p>{games.box.clueIds.map((id,index)=>{const clue=clues.find(c=>c.id===id)!;const found=state.clues.includes(id);return <div key={id} className="gift-clue"><h3>{clue.title}</h3><p>{found?clue.body:`Find clue ${index+1} in ${id==='clue-one'?'Where it started':id==='clue-two'?'The days we keep':'Everyday magic'}.`}</p>{hint&&<p className="gift-game-hint">{clue.hint}</p>}<label>Choose the answer<select aria-label={`${clue.title}: choose the answer`} disabled={!found} value={choices[id]??''} onChange={e=>{const choice=Number(e.target.value);update(previous=>({...previous,boxChoices:{...previous.boxChoices,[id]:choice}}));}}><option value="" disabled>Select a memory</option>{clue.options.map((option,i)=><option key={i} value={i}>{option}</option>)}</select></label></div>;})}<button className="gift-button" onClick={()=>{const next=unlockBox(state,games,choices);if(next!==state){update(previous=>unlockBox(previous,games,choices));setFeedback('The box is yours to open.');}else setFeedback('Almost. Find each plaque and revisit its clue, or use a little help.');}}>Open the box</button><p role="status" className="gift-game-feedback">{feedback}</p><button className="gift-control-choice" aria-expanded={hint} onClick={()=>setHint(v=>!v)}>{hint?'Hide hints':'Hint / clue notebook'}</button></>;
}
export function GameViewer({id,games,state,update,media,onClose}:{id:GameViewId;games:GiftGames;state:GameSession;update:Update;media?:PrivateMediaStore;onClose:()=>void}){
 const close=useRef<HTMLButtonElement>(null);
 const clue=games.clues?.find(c=>c.id===id);const gameId=(['quiz','puzzle','box'].includes(id)&&games[id as GameId]?id:null) as GameId|null;
 const outcome=gameId?state.outcomes[gameId]:undefined;
 useEffect(()=>{close.current?.focus();},[id,outcome]);
 const gameEntry=gameId?games[gameId]:undefined;
 const reward=gameEntry?games.rewards.find(r=>r.id===gameEntry.rewardId):undefined;
 const earned=earnedRewards(state,games);
 return <section className="gift-game-dialog" role="dialog" aria-modal="true" aria-labelledby="gift-game-title"><button ref={close} className="gift-close" onClick={onClose} aria-label="Close activity">×</button><p className="gift-kicker">{clue?'A MEMORY CLUE':id==='keepsakes'?'YOUR LITTLE COLLECTION':'PLAY A LITTLE · STAY AWHILE'}</p><h2 id="gift-game-title">{clue?.title??(gameEntry?gameEntry.title:'Keepsakes')}</h2>
 {clue?<><p>{clue.body}</p><button className="gift-button" onClick={()=>update(previous=>discoverClue(previous,clue.id,games))}>{state.clues.includes(clue.id)?'Saved in your clue notebook':'Keep this clue'}</button><p className="gift-game-hint">You can revisit this clue from Keepsakes while paused.</p></>:id==='keepsakes'?<><p>No scores here. Just little things you have found.</p>{(games.clues??[]).filter(c=>state.clues.includes(c.id)).map(c=><article className="gift-clue" key={c.id}><h3>{c.title}</h3><p>{c.body}</p></article>)}{earned.map(key=><Reward key={key} reward={games.rewards.find(r=>r.id===key)!} media={media} assisted={(['quiz','puzzle','box'] as GameId[]).some(g=>games[g]?.rewardId===key&&keptOutcome(state,g)==='assisted')}/>)}{!earned.length&&!state.clues.length&&<p>Your collection starts when you discover a clue or finish an activity.</p>}</>:outcome&&reward?<><p role="status">{outcome==='assisted'?'Kept with a little help. You can still finish the game.':'Lovely. You found something to keep.'}</p>{id==='quiz'&&outcome==='solved'&&<p>{games.quiz.questions[games.quiz.questions.length-1].correct}</p>}<Reward reward={reward} media={media} assisted={outcome==='assisted'}/><button className="gift-button" onClick={()=>{if(gameId)update(previous=>returnToGame(previous,gameId));}}>{outcome==='assisted'?'Back to the game':'Play again'}</button></>:<>{id==='quiz'&&<Quiz games={games} state={state} update={update}/>} {id==='puzzle'&&<Puzzle games={games} state={state} update={update} media={media}/>} {id==='box'&&<Box games={games} state={state} update={update}/>}<button className="gift-control-choice" onClick={()=>{if(gameId)update(previous=>finishGame(previous,gameId,true));}}>Show my keepsake</button><p className="gift-keepsake-help">Opens your bonus message. You can return to this game afterwards.</p></>}
 <footer className="gift-game-footer"><button className="gift-control-choice" onClick={onClose}>{outcome||clue||id==='keepsakes'?'Back to the gallery':'Skip for now · back to the gallery'}</button><small>Nothing here stands between you and your letter.</small></footer></section>;
}
