export type ExperienceMode = 'loading' | 'entering' | 'playing' | 'paused' | 'inspecting' | 'error';
export type GiftInput = {
  moveX: number; moveZ: number; yaw: number; pitch: number;
  velocityX: number; velocityZ: number;
  inputMode: 'mouse' | 'touch';
  resetVersion: number;
};
export function createInput(): GiftInput {
  return { moveX:0, moveZ:0, yaw:0, pitch:0, velocityX:0, velocityZ:0, inputMode:'mouse', resetVersion:0 };
}
export function clearInput(input: GiftInput) {
  input.moveX = input.moveZ = input.yaw = input.pitch = input.velocityX = input.velocityZ = 0;
  input.resetVersion++;
}
