import dotenv from 'dotenv';
dotenv.config();

import 'dotenv/config';
import express from 'express';
import bodyParser from 'body-parser';

import { generateVideoFromDesc } from '../orchestrators/generateVideoFromDesc';
import { generateImageFromDesc } from '../orchestrators/generateImageFromDesc';
import { generateAudioFromText } from '../orchestrators/generateAudioFromText';

import { getJob } from '../jobs/queue';

import type {
  GenerateVideoInput,
  GenerateImageInput,
  GenerateAudioInput
} from '../types/asset';

import type { JobResult } from '../types/job';

const app = express();
app.use(bodyParser.json());

// ---------------- VIDEO ----------------
app.post('/api/video', async (req, res) => {
  try {
    const body = req.body as GenerateVideoInput;
    const { jobId } = await generateVideoFromDesc(body);
    res.json({ jobId });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ---------------- IMAGE ----------------
app.post('/api/image', async (req, res) => {
  try {
    const body = req.body as GenerateImageInput;
    const { jobId } = await generateImageFromDesc(body);
    res.json({ jobId });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ---------------- AUDIO ----------------
app.post('/api/audio', async (req, res) => {
  try {
    const body = req.body as GenerateAudioInput;
    const { jobId } = await generateAudioFromText(body);
    res.json({ jobId });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ---------------- JOB STATUS ----------------
app.get('/api/jobs/:type/:id', async (req, res) => {
  try {
    const type = req.params.type as 'video' | 'image' | 'audio';
    const id = req.params.id;

    const job = await getJob(type, id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    const state = await job.getState();
    const result = job.returnvalue as JobResult | undefined;

    res.json({
      id: job.id,
      state,
      progress: job.progress,
      asset: result?.asset ?? null,
      error: result?.error ?? null
    });

  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`);
});
