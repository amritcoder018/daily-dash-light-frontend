export type Mood = "happy" | "sad" | "motivated" | "tired"|"na";

export interface MoodLog{
    id?:string,
    date:string,
    mood:string,
    userId?:string
}