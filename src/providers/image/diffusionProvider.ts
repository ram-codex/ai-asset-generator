import axios from 'axios';
import { ImageAsset, GenerateImageInput } from '../../types/asset';
import { ImageProvider } from './mockImageProvider';

interface DiffusionConfig {
  apiKey: string;
  baseUrl?: string;
}

export class DiffusionProvider implements ImageProvider {
  id = 'diffusion';
  displayName = 'Diffusion Image';

  constructor(private config: DiffusionConfig) {}

  async generate(input: GenerateImageInput): Promise<ImageAsset> {
    // TODO: Replace with real diffusion API call
    // const response = await axios.post(
    //   `${this.config.baseUrl ?? 'https://api.diffusion.com'}/v1/image`,
    //   { prompt: input.prompt, ...input.options },
    //   { headers: { Authorization: `Bearer ${this.config.apiKey}` } }
    // );
    // const imageUrl = response.data.url;

    const imageUrl = 'https://example.com/diffusion-image.png';
    const width = input.options?.width ?? 768;
    const height = input.options?.height ?? 768;

    return {
      id: `diffusion-${Date.now()}`,
      type: 'image',
      providerId: this.id,
      url: imageUrl,
      createdAt: new Date().toISOString(),
      width,
      height,
      meta: {
        prompt: input.prompt
      }
    };
  }
}
