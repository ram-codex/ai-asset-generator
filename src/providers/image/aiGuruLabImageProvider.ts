import axios from 'axios';
import { ImageAsset, GenerateImageInput } from '../../types/asset';

export class AiGuruLabImageProvider {
  id = 'ai-gurulab-image';
  displayName = 'AI Guru Lab Image Gen';

  private apiKey: string;
  private baseUrl = 'https://aigurulab.tech/api/generate-image';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generate(input: GenerateImageInput): Promise<ImageAsset> {
    // Pull width/height from options (or default)
    const width = input.options?.width ?? 1024;
    const height = input.options?.height ?? 1024;

    const payload = {
      width,
      height,
      input: input.prompt,
      model: input.options?.model ?? 'sdxl',
      aspectRatio: input.options?.aspectRatio ?? '1:1'
    };

    const res = await axios.post<{
      image: string; // base64 string
    }>(
      this.baseUrl,
      payload,
      {
        headers: {
          'x-api-key': this.apiKey,
          'Content-Type': 'application/json'
        }
      }
    );

    // Convert base64 string into a data URL
    const dataUrl = `data:image/png;base64,${res.data.image}`;

    return {
      id: `ai-gurulab-image-${Date.now()}`,
      type: 'image',
      providerId: this.id,
      url: dataUrl,
      createdAt: new Date().toISOString(),
      width,
      height,
      meta: {
        prompt: input.prompt,
        model: payload.model,
        aspectRatio: payload.aspectRatio
      }
    };
  }
}
