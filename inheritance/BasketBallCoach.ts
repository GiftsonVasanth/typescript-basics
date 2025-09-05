import { Coach } from "./Coach";

export class BasketBallCoach implements Coach {
    getDailyWorkOut(): string {
        return "Practice your free throws for 30 minutes."    
    }
}