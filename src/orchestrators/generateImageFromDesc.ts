import { addImageJob } from '../jobs/queue';
import { GenerateImageInput } from '../types/asset';
import { ImageJobData } from '../types/job';

export async function generateImageFromDesc(input: GenerateImageInput) {
  const jobData: ImageJobData = {
    type: 'image',
    providerId: input.providerId ?? 'mock-image',
    input
  };

  const job = await addImageJob(jobData);
  return { jobId: job.id!.toString() };
}
