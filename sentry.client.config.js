import * as Sentry from '@sentry/nextjs';
import { getEnv } from './utils/env';

Sentry.init({
  dsn: getEnv('SENTRY_DSN'),
});
