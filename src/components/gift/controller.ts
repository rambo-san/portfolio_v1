export type ExperienceMode = 'loading' | 'entering' | 'playing' | 'paused' | 'inspecting' | 'error';
export type GiftInput = {
  moveX: number; moveZ: number; yaw: number; pitch: number;
  velocityX: number; velocityZ: number;
  inputMode: 'mouse' | 'touch';
  resetVersion: number;
  relocate?: {x:number;z:number;yaw:number};
};
export function createInput(): GiftInput {
  return { moveX:0, moveZ:0, yaw:0, pitch:0, velocityX:0, velocityZ:0, inputMode:'mouse', resetVersion:0 };
}
export function clearInput(input: GiftInput) {
  input.moveX = input.moveZ = input.yaw = input.pitch = input.velocityX = input.velocityZ = 0;
  input.resetVersion++;
}

export type PlayerPose={x:number;z:number;yaw:number;pitch:number};
export function lookStep(current:{yaw:number;pitch:number},delta:{yaw:number;pitch:number}){
 const bounded=(v:number,max:number)=>Number.isFinite(v)?Math.max(-max,Math.min(max,v)):0;
 return {yaw:current.yaw+bounded(delta.yaw,.28),pitch:Math.max(-1.12,Math.min(1.12,current.pitch+bounded(delta.pitch,.2)))};
}
export function pointerLookDelta(dx:number,dy:number,sensitivity=.003){
 const safe=(v:number)=>Number.isFinite(v)&&Math.abs(v)<1200?v:0;
 return {yaw:-safe(dx)*sensitivity,pitch:-safe(dy)*sensitivity};
}

// A key pressed after a pause/reset belongs to the new input generation.
export function discardStaleKeys(keys:Map<string,number>,version:number){
 for(const [key,pressedAt]of keys)if(pressedAt!==version)keys.delete(key);
}
