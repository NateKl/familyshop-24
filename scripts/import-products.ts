import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function importProducts() {
  try {
    // Lade die gescrapten Produkte
    const dataPath = path.join(process.cwd(), 'scraped_products.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    const { products } = JSON.parse(rawData);

    console.log(`Importiere ${products.length} Produkte...`);

    for (const product of products) {
      // Extrahiere Preis (€15.90 -> 15.90)
      const priceMatch = product.price.match(/[\d.,]+/);
      const price = priceMatch ? parseFloat(priceMatch[0].replace(',', '.')) : 0;

      await prisma.product.upsert({
        where: { asin: product.asin },
        update: {
          title: product.title,
          description: product.description || '',
          price: price,
          images: JSON.stringify(product.images || []),
          category: product.category || 'Sonstiges',
          updatedAt: new Date(),
        },
        create: {
          asin: product.asin,
          title: product.title,
          description: product.description || '',
          price: price,
          images: JSON.stringify(product.images || []),
          category: product.category || 'Sonstiges',
          stock: 10, // Default stock
          isActive: true,
        },
      });

      console.log(`✓ Importiert: ${product.title.substring(0, 50)}...`);
    }

    console.log('\n✅ Alle Produkte erfolgreich importiert!');
  } catch (error) {
    console.error('❌ Fehler beim Import:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

importProducts();
