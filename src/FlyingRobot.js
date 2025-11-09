import Robot from './robot.js'; 

export default class FlyingRobot extends Robot {
    constructor(name, legs) {
        super(name, legs);
        this.canFly = true;
        console.log(`${this.name} can fly: ${this.canFly}`);
    }
   takeoff() {
       console.log(`Have a good flight ${this.name}`);
   }
   land() {
       console.log(`Welcome back ${this.name}`);
   }
   sayHi() {
       super.sayHi();
       console.log(`Also, I am a flying robot!`);
   }
} 