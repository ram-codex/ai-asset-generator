import axios from 'axios';
import { AudioAsset, GenerateAudioInput } from '../../types/asset';

export class AiGuruLabProvider {
  id = 'ai-gurulab';
  displayName = 'AI Guru Lab TTS';

  private apiKey: string;
  private baseUrl = 'https://aigurulab.tech/api/text-to-speech';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generate(input: GenerateAudioInput): Promise<AudioAsset> {
    const payload = {
      input: input.text,
      voice: input.options?.voice ?? 'am_michael'
    };

    const res = await axios.post<{
      audio: string;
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

    return {
      id: `ai-gurulab-${Date.now()}`,
      type: 'audio',
      providerId: this.id,
      url: res.data.audio, // <-- this is correct!
      createdAt: new Date().toISOString(),
      durationSeconds: 0,
      meta: {
        text: input.text,
        voice: payload.voice
      }
    };
  }
}
