
export interface Question {
  id: number;
  text: string;
  optionA: string;
  optionB: string;
}

export type Choice = 'A' | 'B';

export interface MBTIResult {
  type: string;
  description: string;
  traits: string[];
}

export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  LOADING = 'LOADING',
  RESULT = 'RESULT'
}
