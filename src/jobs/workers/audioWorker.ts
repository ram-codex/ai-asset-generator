import dotenv from 'dotenv';
dotenv.config();

import { Worker, Job } from 'bullmq';
import { AnyJobData, JobResult } from '../../types/job';

import { MockAudioProvider } from '../../providers/audio/mockAudioProvider';
import { TTSProvider } from '../../providers/audio/ttsProvider';
import { AiGuruLabProvider } from '../../providers/audio/aiGuruLabProvider';   

import { onAssetReady } from '../../callbacks/onAssetReady';
import { connection } from '../redisConnection';

// Instantiate providers
const mockProvider = new MockAudioProvider();
const ttsProvider = new TTSProvider({ apiKey: process.env.TTS_API_KEY || '' });
const aiGuruProvider = new AiGuruLabProvider(process.env.AI_GURU_LAB_API_KEY || '');

// Provider registry
const providers = {
  [mockProvider.id]: mockProvider,
  [ttsProvider.id]: ttsProvider,
  [aiGuruProvider.id]: aiGuruProvider
};

async function processAudioJob(job: Job<AnyJobData, JobResult>) {
  const data = job.data;

  if (data.type !== 'audio') {
    throw new Error(`Invalid job type for audioWorker: ${data.type}`);
  }

  const providerId = data.providerId ?? 'mock-audio';
  const provider = providers[providerId];

  if (!provider) {
    throw new Error(`Unknown audio provider: ${providerId}`);
  }

  try {
    const asset = await provider.generate(data.input);
    await onAssetReady(asset, { jobId: job.id?.toString() ?? '' });
    return { asset };

  } catch (err: any) {
    console.error('❌ AUDIO WORKER ERROR:', err?.message || err);

    if (err?.response) {
      console.error('❌ AI GURU RESPONSE ERROR:', err.response.status, err.response.data);
    }

    throw err; // required for BullMQ to mark job as failed
  }
}

// Worker export
export const audioWorker = new Worker<AnyJobData, JobResult>(
  'audio-queue',
  processAudioJob,
  { connection }
);
