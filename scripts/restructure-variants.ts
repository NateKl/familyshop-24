import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function restructureVariants() {
  console.log('Restrukturiere Produkte mit Varianten...');
  
  const products = await prisma.product.findMany();
  
  // Gruppiere Produkte
  const groups: { [key: string]: typeof products } = {};
  
  for (const product of products) {
    let baseTitle = product.title
      .replace(/\s*\([^)]*\)/g, '')
      .replace(/,\s*(Navy|White|Black|Grey|Pink|Blue|Green|Red|Yellow|Orange|Cocoa)/gi, '')
      .replace(/,\s*(0-3M|3-6M|6-9M|9-12M|12-18M|18-24M|S|M|L|XL|One Size)/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
    
    if (!groups[baseTitle]) {
      groups[baseTitle] = [];
    }
    groups[baseTitle].push(product);
  }
  
  // Verarbeite jede Gruppe
  for (const [baseTitle, items] of Object.entries(groups)) {
    if (items.length > 1) {
      // Dies ist eine Produktfamilie mit Varianten
      const parentAsin = items[0].asin || items[0].id;
      
      // Markiere alle als Kinder des ersten Produkts
      for (let i = 1; i < items.length; i++) {
        const variant = items[i];
        const variantData = extractVariantData(variant.title, baseTitle);
        
        await prisma.product.update({
          where: { id: variant.id },
          data: {
            parentAsin: parentAsin,
            variantSku: `${variant.asin}-${variantData.color || 'STD'}-${variantData.size || 'OS'}`,
            variantData: JSON.stringify(variantData),
          },
        });
      }
      
      // Markiere das erste als Parent
      const childrenAsins = items.slice(1).map(p => p.asin).filter(Boolean);
      await prisma.product.update({
        where: { id: items[0].id },
        data: {
          isParent: true,
          childrenJson: JSON.stringify(childrenAsins),
        },
      });
      
      console.log(`✓ Gruppiert: "${baseTitle.substring(0, 40)}..." (${items.length} Varianten)`);
    }
  }
  
  console.log('\n✅ Restrukturierung abgeschlossen!');
  await prisma.$disconnect();
}

function extractVariantData(title: string, baseTitle: string): { size?: string; color?: string } {
  const data: { size?: string; color?: string } = {};
  
  // Extrahiere Größe
  const sizeMatch = title.match(/(\d+-\d+M|0-\d+M|\d+M|S|M|L|XL|One Size)/i);
  if (sizeMatch) {
    data.size = sizeMatch[1];
  }
  
  // Extrahiere Farbe
  const colors = ['Navy', 'White', 'Black', 'Grey', 'Pink', 'Blue', 'Green', 'Red', 'Yellow', 'Orange', 'Cocoa', 'Beige'];
  for (const color of colors) {
    if (title.includes(color)) {
      data.color = color;
      break;
    }
  }
  
  return data;
}

restructureVariants().catch(console.error);
