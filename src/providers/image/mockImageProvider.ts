import { ImageAsset, GenerateImageInput } from '../../types/asset';

export interface ImageProvider {
  id: string;
  displayName: string;
  generate(input: GenerateImageInput): Promise<ImageAsset>;
}

export class MockImageProvider implements ImageProvider {
  id = 'mock-image';
  displayName = 'Mock Image Provider';

  async generate(input: GenerateImageInput): Promise<ImageAsset> {
    await new Promise(r => setTimeout(r, 300));

    return {
      id: `mock-image-${Date.now()}`,
      type: 'image',
      providerId: this.id,
      url: 'https://example.com/mock-image.png',
      createdAt: new Date().toISOString(),
      width: input.options?.width ?? 512,
      height: input.options?.height ?? 512,
      meta: {
        prompt: input.prompt
      }
    };
  }
}
