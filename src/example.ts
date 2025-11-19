// example.ts
import {
  generateVideoFromDesc,
  generateImageFromDesc,
  generateAudioFromText
} from './index';

async function main() {
  const video = await generateVideoFromDesc({
    prompt: 'A futuristic city at sunset, cinematic, 10 seconds',
    providerId: 'mock-video'
  });
  console.log('Video job:', video.jobId);

  const image = await generateImageFromDesc({
    prompt: 'A cute robot reading a book',
    providerId: 'mock-image'
  });
  console.log('Image job:', image.jobId);

  const audio = await generateAudioFromText({
    text: 'Hello, this is a test of the TTS system.',
    providerId: 'mock-audio'
  });
  console.log('Audio job:', audio.jobId);
}

main().catch(console.error);
