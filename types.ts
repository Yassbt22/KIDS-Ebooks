export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface PageData {
  id: number;
  title: string;
  sceneDescription: string;
  dialogue: DialogueLine[];
  textOnly?: string;
}

export interface ImageGenerationConfig {
  prompt: string;
  aspectRatio: string;
}

export enum GeneratorState {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  EDITING = 'EDITING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS'
}