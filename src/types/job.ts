import { MediaType, GenerateVideoInput, GenerateImageInput, GenerateAudioInput, AnyAsset } from './asset';

export type JobStatus = 'queued' | 'active' | 'completed' | 'failed';

export interface BaseJobData {
  id?: string;
  type: MediaType;
  providerId?: string;
}

export interface VideoJobData extends BaseJobData {
  type: 'video';
  input: GenerateVideoInput;
}

export interface ImageJobData extends BaseJobData {
  type: 'image';
  input: GenerateImageInput;
}

export interface AudioJobData extends BaseJobData {
  type: 'audio';
  input: GenerateAudioInput;
}

export type AnyJobData = VideoJobData | ImageJobData | AudioJobData;

export interface JobResult {
  asset?: AnyAsset;
  error?: string;
}
