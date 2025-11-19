import { addAudioJob } from '../jobs/queue';
import { GenerateAudioInput } from '../types/asset';
import { AudioJobData } from '../types/job';

export async function generateAudioFromText(input: GenerateAudioInput) {
  const jobData: AudioJobData = {
    type: 'audio',
    providerId: input.providerId ?? 'mock-audio',
    input
  };

  const job = await addAudioJob(jobData);
  return { jobId: job.id!.toString() };
}
