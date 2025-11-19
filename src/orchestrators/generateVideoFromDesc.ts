import { addVideoJob } from '../jobs/queue';
import { GenerateVideoInput } from '../types/asset';
import { VideoJobData } from '../types/job';

export async function generateVideoFromDesc(input: GenerateVideoInput) {
  const jobData: VideoJobData = {
    type: 'video',
    providerId: input.providerId ?? 'mock-video',
    input
  };

  const job = await addVideoJob(jobData);
  return { jobId: job.id!.toString() };
}
