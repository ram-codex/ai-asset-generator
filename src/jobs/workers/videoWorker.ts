import { Worker, Job } from 'bullmq';
import { AnyJobData, JobResult } from '../../types/job';
import { MockVideoProvider } from '../../providers/video/mockVideoProvider';
import { OpenSoraProvider } from '../../providers/video/openSoraProvider';
import { RunwayProvider } from '../../providers/video/runwayProvider';
import { onAssetReady } from '../../callbacks/onAssetReady';
import { connection } from '../redisConnection';   // ✅ use shared connection

const mockProvider = new MockVideoProvider();
const openSoraProvider = new OpenSoraProvider({ apiKey: process.env.OPEN_SORA_API_KEY || '' });
const runwayProvider = new RunwayProvider({ apiKey: process.env.RUNWAY_API_KEY || '' });

const providers = {
  [mockProvider.id]: mockProvider,
  [openSoraProvider.id]: openSoraProvider,
  [runwayProvider.id]: runwayProvider
};

async function processVideoJob(job: Job<AnyJobData, JobResult>) {
  const data = job.data;
  if (data.type !== 'video') {
    throw new Error(`Invalid job type for videoWorker: ${data.type}`);
  }

  const providerId = data.providerId ?? 'mock-video';
  const provider = providers[providerId];

  if (!provider) {
    throw new Error(`Unknown video provider: ${providerId}`);
  }

  const asset = await provider.generate(data.input);
  await onAssetReady(asset, { jobId: job.id?.toString() ?? '' });

  return { asset };
}

export const videoWorker = new Worker<AnyJobData, JobResult>(
  'video-queue',
  processVideoJob,
  { connection }    // ✅ important
);
