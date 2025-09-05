"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var BasketBallCoach_1 = require("./BasketBallCoach");
var GolfCoach_1 = require("./GolfCoach");
var basketBallCoach = new BasketBallCoach_1.BasketBallCoach();
var golfCoach = new GolfCoach_1.GolfCoach();
console.log(basketBallCoach.getDailyWorkOut());
console.log(golfCoach.getDailyWorkOut());
var coaches = [];
coaches.push(basketBallCoach);
coaches.push(golfCoach);
for (var _i = 0, coaches_1 = coaches; _i < coaches_1.length; _i++) {
    var coach = coaches_1[_i];
    console.log(coach.getDailyWorkOut());
}
