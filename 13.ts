import 'date-wizard';

declare module 'date-wizard' {
    export function pad(ind : number) : string;
    export interface DateDetails {
        year: number;
        month: number;
        date: number;
        hours:number;
        minutes:number;
        seconds:number;
    }
}