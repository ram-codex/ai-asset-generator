import { Queue, Job } from 'bullmq';
import { AnyJobData, JobResult } from '../types/job';
import { connection } from './redisConnection';  // ✅ use shared connection

export const videoQueue = new Queue<AnyJobData>('video-queue', { connection });
export const imageQueue = new Queue<AnyJobData>('image-queue', { connection });
export const audioQueue = new Queue<AnyJobData>('audio-queue', { connection });

export async function addVideoJob(data: AnyJobData) {
  return videoQueue.add('generate-video', data);
}

export async function addImageJob(data: AnyJobData) {
  return imageQueue.add('generate-image', data);
}

export async function addAudioJob(data: AnyJobData) {
  return audioQueue.add('generate-audio', data);
}

export async function getJob(
  type: 'video' | 'image' | 'audio',
  id: string
) {
  const queue =
    type === 'video' ? videoQueue :
    type === 'image' ? imageQueue :
    audioQueue;

  return queue.getJob(id);
}
