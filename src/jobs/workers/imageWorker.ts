import dotenv from 'dotenv';
dotenv.config();

import { Worker, Job } from 'bullmq';
import { AnyJobData, JobResult } from '../../types/job';
import { MockImageProvider } from '../../providers/image/mockImageProvider';
import { DiffusionProvider } from '../../providers/image/diffusionProvider';
import { AiGuruLabImageProvider } from '../../providers/image/aiGuruLabImageProvider';
import { onAssetReady } from '../../callbacks/onAssetReady';
import { connection } from '../redisConnection';

// Instantiate providers
const mockProvider = new MockImageProvider();
const diffusionProvider = new DiffusionProvider({
  apiKey: process.env.DIFFUSION_API_KEY || ''
});
const aiGuruImageProvider = new AiGuruLabImageProvider(
  process.env.AI_GURU_LAB_API_KEY || ''
);

// Provider registry
const providers = {
  [mockProvider.id]: mockProvider,
  [diffusionProvider.id]: diffusionProvider,
  [aiGuruImageProvider.id]: aiGuruImageProvider
};

async function processImageJob(job: Job<AnyJobData, JobResult>) {
  const data = job.data;

  if (data.type !== 'image') {
    throw new Error(`Invalid job type for imageWorker: ${data.type}`);
  }

  const providerId = data.providerId ?? 'mock-image';
  const provider = providers[providerId];

  if (!provider) {
    throw new Error(`Unknown image provider: ${providerId}`);
  }

  try {
    const asset = await provider.generate(data.input);
    await onAssetReady(asset, { jobId: job.id?.toString() ?? '' });
    return { asset };
  } catch (err: any) {
    console.error('❌ IMAGE WORKER ERROR:', err?.message || err);
    if (err?.response) {
      console.error(
        '❌ IMAGE PROVIDER RESPONSE:',
        err.response.status,
        err.response.data
      );
    }
    throw err;
  }
}

export const imageWorker = new Worker<AnyJobData, JobResult>(
  'image-queue',
  processImageJob,
  { connection }
);
