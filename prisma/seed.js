/* eslint-disable no-console */
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const products = [
    {
      id: 'sku_demo_1',
      name: 'Demo T‑Shirt',
      description: 'Comfortable cotton t‑shirt',
      price: 1999,
      image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800',
    },
    {
      id: 'sku_demo_2',
      name: 'Demo Hoodie',
      description: 'Warm and cozy hoodie',
      price: 4999,
      image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=800',
    },
    {
      id: 'sku_demo_3',
      name: 'Demo Sneakers',
      description: 'Lightweight everyday sneakers',
      price: 8999,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800',
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: p,
      create: p,
    });
  }

  console.log('Seeded demo products:', products.length);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


