import dotenv from 'dotenv';
dotenv.config();

import { videoWorker } from './videoWorker';
import { imageWorker } from './imageWorker';
import { audioWorker } from './audioWorker';

console.log('Video, Image, Audio workers started.');

videoWorker.on('completed', job => {
  console.log(`Video job ${job.id} completed`);
});
imageWorker.on('completed', job => {
  console.log(`Image job ${job.id} completed`);
});
audioWorker.on('completed', job => {
  console.log(`Audio job ${job.id} completed`);
});

