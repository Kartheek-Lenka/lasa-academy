export interface Lesson {
  id: string;
  title: string;
  durationLabel: string;
}

export interface VideoProvider {
  listLessons(courseId: string): Promise<Lesson[]>;
  playerLabel: string;
}

/**
 * Local provider: no stream is fetched and no third-party player loads. A real
 * Bunny Stream / Cloudflare Stream adapter implements the same interface.
 */
export const demoVideoProvider: VideoProvider = {
  playerLabel: 'Demo lesson placeholder — connect a video provider to play.',
  async listLessons(courseId) {
    return [
      { id: `${courseId}-1`, title: 'How to read a chapter', durationLabel: '[CONFIRM DURATION]' },
      { id: `${courseId}-2`, title: 'Worked example', durationLabel: '[CONFIRM DURATION]' },
      { id: `${courseId}-3`, title: 'Common mistakes', durationLabel: '[CONFIRM DURATION]' },
    ];
  },
};
