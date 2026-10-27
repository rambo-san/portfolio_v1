export function GiftLoading({ progress }: {progress: {loaded:number;total:number}}) {
  const {loaded,total}=progress;
  return <div className="gift-loading" role="status" aria-live="polite">
    <span>Making a little room for you</span>
    {total>0 ? <><progress value={loaded} max={total} aria-label="Room assets loaded" /><span>{Math.min(loaded,total)} of {total} details ready</span></> : <span>Opening the 3D view…</span>}
  </div>;
}
