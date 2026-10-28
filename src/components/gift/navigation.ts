import type {PlayerPose} from './controller';
export type Destination={x:number;z:number;room:number;name:string};
export function mapPoint(point:{x:number;z:number}){
 return {x:point.x>8?124+(point.x-16)*4:47+point.x*5,y:18.5-point.z*1.75};
}
export function navigationWaypoint(pose:PlayerPose,target:Destination,currentRoom:number){
 if(pose.x>8&&target.x<8)return{x:7.5,z:-96};
 if(target.x>8&&pose.x<8)return Math.abs(pose.z+96)>2?{x:0,z:-96}:{x:target.x,z:-96};
 if(currentRoom===target.room)return{x:target.x,z:target.z};
 // Main inter-room travel follows the unobstructed central aisle.
 if(Math.abs(pose.x)>.7)return{x:0,z:pose.z};
 return{x:0,z:target.z};
}
export function navigationBearing(pose:PlayerPose,target:{x:number;z:number}){
 return Math.atan2(target.x-pose.x,-(target.z-pose.z))+pose.yaw;
}
