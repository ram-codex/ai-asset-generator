import axios from 'axios';
import { VideoAsset, GenerateVideoInput } from '../../types/asset';
import { VideoProvider } from './mockVideoProvider';

interface RunwayConfig {
  apiKey: string;
  baseUrl?: string;
}

export class RunwayProvider implements VideoProvider {
  id = 'runway';
  displayName = 'RunwayML';

  constructor(private config: RunwayConfig) {}

  async generate(input: GenerateVideoInput): Promise<VideoAsset> {
    // TODO: Replace with real Runway API call
    // const response = await axios.post(
    //   `${this.config.baseUrl ?? 'https://api.runwayml.com'}/v1/video`,
    //   { prompt: input.prompt, ...input.options },
    //   { headers: { Authorization: `Bearer ${this.config.apiKey}` } }
    // );
    // const videoUrl = response.data.url;

    const videoUrl = 'https://example.com/runway-video.mp4';

    return {
      id: `runway-${Date.now()}`,
      type: 'video',
      providerId: this.id,
      url: videoUrl,
      createdAt: new Date().toISOString(),
      durationSeconds: input.options?.durationSeconds ?? 12,
      resolution: input.options?.resolution ?? '1080p',
      meta: {
        prompt: input.prompt
      }
    };
  }
}
