export type View = 'recording' | 'transcript' | 'share';

export interface Speaker {
  id: string;
  name: string;
  avatar?: string;
}

export interface TranscriptSegment {
  id: string;
  speakerId: string;
  startTime: string;
  endTime: string;
  text: string;
  isActive?: boolean;
}

export interface Meeting {
  id: string;
  title: string;
  date: string;
  duration: string;
  speakers: number;
  archiveNo: string;
  segments: TranscriptSegment[];
}
