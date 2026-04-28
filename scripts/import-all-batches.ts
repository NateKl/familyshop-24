import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function importAllBatches() {
  console.log('Importiere alle Batch-Dateien...\n');
  
  let totalImported = 0;
  const files = [
    'scraped_products_batch3.json',
    'scraped_products_batch4.json', 
    'scraped_products_batch5.json'
  ];
  
  for (const file of files) {
    const filePath = path.join(process.cwd(), file);
    
    if (!fs.existsSync(filePath)) {
      console.log(`⚠️  ${file}: Nicht gefunden`);
      continue;
    }
    
    try {
      const rawData = fs.readFileSync(filePath, 'utf-8');
      const data = JSON.parse(rawData);
      
      if (!data.products || !Array.isArray(data.products)) {
        console.log(`⚠️  ${file}: Keine Produkte gefunden`);
        continue;
      }
      
      console.log(`📁 ${file}: ${data.products.length} Produkte`);
      
      for (const product of data.products) {
        try {
          const priceMatch = product.price?.match(/[\d.,]+/);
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
              stock: 10,
              isActive: true,
            },
          });
          
          totalImported++;
          process.stdout.write('✓');
        } catch (error) {
          process.stdout.write('✗');
        }
      }
      
      console.log('');
    } catch (error) {
      console.log(`❌ Fehler bei ${file}:`, error);
    }
  }
  
  console.log(`\n✅ Import abgeschlossen: ${totalImported} Produkte insgesamt`);
  
  // Zeige aktuelle Gesamtzahl
  const count = await prisma.product.count();
  console.log(`📊 Produkte in Datenbank: ${count}`);
  
  await prisma.$disconnect();
}

importAllBatches().catch(console.error);
