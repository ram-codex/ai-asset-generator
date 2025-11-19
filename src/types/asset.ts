export type MediaType = 'video' | 'image' | 'audio';

export interface BaseAsset {
  id: string;
  type: MediaType;
  providerId: string;
  url: string; // Final URL where the asset is accessible
  createdAt: string;
  meta?: Record<string, any>;
}

export interface VideoAsset extends BaseAsset {
  type: 'video';
  durationSeconds?: number;
  resolution?: string;
}

export interface ImageAsset extends BaseAsset {
  type: 'image';
  width?: number;
  height?: number;
}

export interface AudioAsset extends BaseAsset {
  type: 'audio';
  durationSeconds?: number;
}

export type AnyAsset = VideoAsset | ImageAsset | AudioAsset;

// Common input DTOs

export interface GenerateVideoInput {
  prompt: string;
  providerId?: 'open-sora' | 'runway' | 'mock-video';
  options?: {
    durationSeconds?: number;
    resolution?: '720p' | '1080p' | '4k';
    [key: string]: any;
  };
}

export interface GenerateImageInput {
  prompt: string;
  providerId?: 'diffusion' | 'mock-image';
  options?: {
    width?: number;
    height?: number;
    steps?: number;
    [key: string]: any;
  };
}

export interface GenerateAudioInput {
  text: string;
  providerId?: 'tts' | 'mock-audio';
  options?: {
    voice?: string;
    language?: string;
    [key: string]: any;
  };
}
