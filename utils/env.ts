import dotenv from 'dotenv';
dotenv.config();

export const env = {
  baseUrl: process.env.BASE_URL!,
  browser: process.env.BROWSER || 'chromium',
  headless: process.env.HEADLESS === 'true',
  parallel: Number(process.env.PARALLEL || 2)
};
