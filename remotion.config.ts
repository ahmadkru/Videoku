import {Config} from '@remotion/cli/config';

// Kualitas output default (H.264 MP4).
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// Panduan Animasi: untuk three.js pakai --gl=angle (atau swangle di server tanpa GPU).
// Kalau video berkedip / ada frame rusak, render dengan:
//   --concurrency=1 --image-format=png
