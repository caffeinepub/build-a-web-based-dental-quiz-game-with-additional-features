import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Question {
    correctAnswerIndex: bigint;
    prompt: string;
    options: Array<string>;
}
export interface QuizAttempt {
    score: bigint;
    timestamp: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLeaderboard(): Promise<Array<[Principal, bigint]>>;
    getQuestions(): Promise<Array<Question>>;
    getUserAttempts(user: Principal): Promise<Array<QuizAttempt>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initQuiz(questions: Array<Question>): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    recordAttempt(score: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
