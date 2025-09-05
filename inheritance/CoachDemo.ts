import { BasketBallCoach } from "./BasketBallCoach";
import { GolfCoach } from "./GolfCoach";
import { Coach } from "./Coach";

let basketBallCoach = new BasketBallCoach();
let golfCoach = new GolfCoach();

console.log(basketBallCoach.getDailyWorkOut());
console.log(golfCoach.getDailyWorkOut());


let coaches: Coach[] = [];
coaches.push(basketBallCoach);
coaches.push(golfCoach);

for (let coach of coaches) {
    console.log(coach.getDailyWorkOut());
}