import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const prisma = new PrismaClient({ log: ['query', 'warn', 'error'] });
    console.log('[API] GET /api/products');

    const products = await prisma.product.findMany();

    console.log(`[API] /api/products -> ${products.length} items`);

    res.status(200).json(products);
    res.end();
  } catch (err) {
    console.error('[API] /api/products error:', err);
    res.status(500).end();
  }
};
