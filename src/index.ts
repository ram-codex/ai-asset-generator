// src/index.ts

export * from './types/asset';
export * from './types/job';

export { generateVideoFromDesc } from './orchestrators/generateVideoFromDesc';
export { generateImageFromDesc } from './orchestrators/generateImageFromDesc';
export { generateAudioFromText } from './orchestrators/generateAudioFromText';

// Optionally export providers if consumers want direct control
export { MockVideoProvider } from './providers/video/mockVideoProvider';
export { OpenSoraProvider } from './providers/video/openSoraProvider';
export { RunwayProvider } from './providers/video/runwayProvider';

export { MockImageProvider } from './providers/image/mockImageProvider';
export { DiffusionProvider } from './providers/image/diffusionProvider';

export { MockAudioProvider } from './providers/audio/mockAudioProvider';
export { TTSProvider } from './providers/audio/ttsProvider';
