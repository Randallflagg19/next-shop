import { fetcher } from '../../../utils/fetcher';
import { productsSchema } from '../utils/schemas';

export const getProducts = async () => {
  const baseUrl = typeof window === 'undefined' ? (process.env.NEXTAUTH_URL || 'http://localhost:3000') : '';
  const url = `${baseUrl}/api/products`;
  if (typeof window === 'undefined') {
    // Server-side log to terminal
    console.log('[SSR] fetching products from:', url);
  } else {
    // Client-side log to browser console
    // eslint-disable-next-line no-console
    console.log('[CSR] fetching products from:', url);
  }
  return await fetcher(url, {
    method: 'GET',
    schema: productsSchema,
  });
};
