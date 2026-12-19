export type SceneTheme = 'light' | 'dark' | 'accent';

export type Scene = {
  scene_id: number;
  section: string;
  duration_sec: number;
  theme: SceneTheme;
  badge: string;
  title: string;
  subtitle: string;
  voice_over: string;
  /** Diisi otomatis oleh `npm run tts` (path relatif terhadap folder public/). */
  audio_file?: string | null;
};

export type ReelData = {
  project_metadata: {
    title: string;
    creator: string;
    resolution: string;
    fps: number;
  };
  scenes: Scene[];
};

export const totalFrames = (data: ReelData, fps: number) =>
  data.scenes.reduce((acc, s) => acc + Math.round(s.duration_sec * fps), 0);
