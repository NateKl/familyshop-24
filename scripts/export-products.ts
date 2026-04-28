import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function exportProducts() {
  console.log('Exportiere Produkte aus Datenbank...');
  
  const products = await prisma.product.findMany();
  
  const data = {
    seller: 'FamilyShop-24',
    seller_id: 'ALNLIBKLJPIS6',
    scrape_date: new Date().toISOString().split('T')[0],
    total_products_found: 159,
    products_scraped: products.length,
    products: products.map(p => ({
      id: p.id,
      asin: p.asin,
      title: p.title,
      price: p.price + ' €',
      url: 'https://www.amazon.de/dp/' + p.asin,
      description: p.description,
      images: p.images,
      category: p.category,
      availability: 'In stock'
    }))
  };
  
  const filePath = path.join(process.cwd(), 'scraped_products.json');
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  
  console.log('✅ Exportiert:', products.length, 'Produkte');
  console.log('📁 Gespeichert nach:', filePath);
  
  await prisma.$disconnect();
}

exportProducts().catch(console.error);
