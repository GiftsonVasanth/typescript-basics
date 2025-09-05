import { Coach } from "./Coach";

export class GolfCoach implements Coach {
    getDailyWorkOut(): string {
        return "Practice your putting for 2 hours.";
    }
}