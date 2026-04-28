import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function groupVariants() {
  console.log('Analysiere Produkte für Varianten-Gruppierung...');
  
  const products = await prisma.product.findMany();
  console.log(`Gefunden: ${products.length} Produkte`);
  
  // Analysiere Titel nach Mustern
  const groups: { [key: string]: typeof products } = {};
  
  for (const product of products) {
    // Extrahiere Basis-Titel (ohne Farbe/Größe)
    let baseTitle = product.title
      .replace(/\s*\([^)]*\)/g, '') // Entferne (Klammern)
      .replace(/,\s*(Navy|White|Black|Grey|Pink|Blue|Green|Red|Yellow|Orange)/gi, '') // Farben
      .replace(/,\s*(0-3M|3-6M|6-9M|9-12M|12-18M|18-24M|S|M|L|XL)/gi, '') // Größen
      .replace(/\s+/g, ' ')
      .trim();
    
    if (!groups[baseTitle]) {
      groups[baseTitle] = [];
    }
    groups[baseTitle].push(product);
  }
  
  // Zeige Gruppen
  console.log('\nGefundene Produkt-Gruppen:');
  const sortedGroups = Object.entries(groups)
    .sort((a, b) => b[1].length - a[1].length);
  
  for (const [title, items] of sortedGroups.slice(0, 20)) {
    console.log(`- "${title.substring(0, 50)}..." (${items.length} Varianten)`);
  }
  
  console.log(`\nInsgesamt: ${Object.keys(groups).length} einzigartige Produkte mit ${products.length} Varianten`);
  
  await prisma.$disconnect();
}

groupVariants().catch(console.error);
