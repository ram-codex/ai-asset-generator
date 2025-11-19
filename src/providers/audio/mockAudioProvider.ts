import { AudioAsset, GenerateAudioInput } from '../../types/asset';

export interface AudioProvider {
  id: string;
  displayName: string;
  generate(input: GenerateAudioInput): Promise<AudioAsset>;
}

export class MockAudioProvider implements AudioProvider {
  id = 'mock-audio';
  displayName = 'Mock Audio Provider';

  async generate(input: GenerateAudioInput): Promise<AudioAsset> {
    await new Promise(r => setTimeout(r, 200));

    return {
      id: `mock-audio-${Date.now()}`,
      type: 'audio',
      providerId: this.id,
      url: 'https://example.com/mock-audio.mp3',
      createdAt: new Date().toISOString(),
      durationSeconds: 5,
      meta: {
        text: input.text
      }
    };
  }
}
