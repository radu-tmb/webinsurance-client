import { createInsuranceClient } from '@e30alex/insuretech-insurance-core-client';

createInsuranceClient({
  baseURL: process.env.CLIENT_API_NEST_URL || '',
  apiKey: process.env.FRONTEND_API_KEY || '',
  loginPath: '/login',
});
