import app from './app.js';
import { env } from './config/env.js';

if (!process.env.VERCEL) {
  app.listen(env.port, () => {
    console.log(`Sisyphus API запущен на порту ${env.port}`);
  });
}

export default app;
