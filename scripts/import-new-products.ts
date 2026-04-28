import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function importNewProducts() {
  console.log('Importiere neue Produkte...');
  
  let totalImported = 0;
  
  // Importiere aus beiden neuen Dateien
  const files = ['scraped_products_new.json', 'scraped_products_new2.json'];
  
  for (const file of files) {
    const filePath = path.join(process.cwd(), file);
    
    if (!fs.existsSync(filePath)) {
      console.log(`⚠️ Datei nicht gefunden: ${file}`);
      continue;
    }
    
    const rawData = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(rawData);
    
    if (!data.products || !Array.isArray(data.products)) {
      console.log(`⚠️ Keine Produkte in ${file}`);
      continue;
    }
    
    console.log(`\n📁 ${file}: ${data.products.length} Produkte gefunden`);
    
    for (const product of data.products) {
      try {
        // Extrahiere Preis
        const priceMatch = product.price?.match(/[\d.,]+/);
        const price = priceMatch ? parseFloat(priceMatch[0].replace(',', '.')) : 0;
        
        // Upsert Produkt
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
            stock: 10,
            isActive: true,
          },
        });
        
        totalImported++;
        process.stdout.write(`✓`);
      } catch (error) {
        process.stdout.write(`✗`);
      }
    }
  }
  
  console.log(`\n\n✅ Import abgeschlossen: ${totalImported} Produkte`);
  
  await prisma.$disconnect();
}

importNewProducts().catch(console.error);
