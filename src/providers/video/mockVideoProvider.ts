import { VideoAsset, GenerateVideoInput } from '../../types/asset';

export interface VideoProvider {
  id: string;
  displayName: string;
  generate(input: GenerateVideoInput): Promise<VideoAsset>;
}

export class MockVideoProvider implements VideoProvider {
  id = 'mock-video';
  displayName = 'Mock Video Provider';

  async generate(input: GenerateVideoInput): Promise<VideoAsset> {
    await new Promise(r => setTimeout(r, 500)); // simulate delay

    return {
      id: `mock-video-${Date.now()}`,
      type: 'video',
      providerId: this.id,
      url: 'https://example.com/mock-video.mp4',
      createdAt: new Date().toISOString(),
      durationSeconds: input.options?.durationSeconds ?? 10,
      resolution: input.options?.resolution ?? '720p',
      meta: {
        prompt: input.prompt
      }
    };
  }
}
