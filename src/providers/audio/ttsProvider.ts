import axios from 'axios';
import { AudioAsset, GenerateAudioInput } from '../../types/asset';
import { AudioProvider } from './mockAudioProvider';

interface TTSConfig {
  apiKey: string;
  baseUrl?: string;
}

export class TTSProvider implements AudioProvider {
  id = 'tts';
  displayName = 'TTS Provider';

  constructor(private config: TTSConfig) {}

  async generate(input: GenerateAudioInput): Promise<AudioAsset> {
    // TODO: Replace with real TTS API call
    // const response = await axios.post(
    //   `${this.config.baseUrl ?? 'https://api.tts.com'}/v1/tts`,
    //   { text: input.text, ...input.options },
    //   { headers: { Authorization: `Bearer ${this.config.apiKey}` } }
    // );
    // const audioUrl = response.data.url;

    const audioUrl = 'https://example.com/tts-audio.mp3';

    return {
      id: `tts-${Date.now()}`,
      type: 'audio',
      providerId: this.id,
      url: audioUrl,
      createdAt: new Date().toISOString(),
      durationSeconds: 7,
      meta: {
        text: input.text
      }
    };
  }
}
