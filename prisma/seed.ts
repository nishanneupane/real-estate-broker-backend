import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is not set');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: databaseUrl,
  }),
});

const properties = [
  {
    title: 'Modern City Apartment',
    description:
      'A bright 2-bedroom apartment in the city center with balcony and skyline views.',
  },
  {
    title: 'Family Home in Suburbs',
    description:
      'Spacious 4-bedroom home with private garden, garage, and easy school access.',
  },
  {
    title: 'Luxury Penthouse Suite',
    description:
      'Top-floor penthouse with floor-to-ceiling windows, premium finishes, and rooftop access.',
  },
  {
    title: 'Cozy Studio for Singles',
    description:
      'Efficient studio layout ideal for single professionals near transit and cafes.',
  },
  {
    title: 'Waterfront Villa Retreat',
    description:
      'Private villa with water views, large patio, and open-concept living spaces.',
  },
  {
    title: 'Downtown Loft Residence',
    description:
      'Industrial-style loft with exposed brick, high ceilings, and modern amenities.',
  },
  {
    title: 'Renovated Heritage House',
    description:
      'Historic character home thoughtfully renovated with updated kitchen and bathrooms.',
  },
  {
    title: 'Mountain View Cottage',
    description:
      'Quiet cottage escape with mountain views and a wood-finished interior.',
  },
  {
    title: 'Green Eco Smart Home',
    description:
      'Energy-efficient smart home featuring solar panels and automated climate control.',
  },
  {
    title: 'Riverside Duplex Unit',
    description:
      'Two-level duplex near the river with generous natural light and storage.',
  },
  {
    title: 'Gated Community Townhouse',
    description:
      'Secure townhouse in a gated community with shared fitness and pool facilities.',
  },
  {
    title: 'Beachfront Bungalow',
    description:
      'Relaxed beachfront bungalow with direct beach path and large outdoor deck.',
  },
];

async function main() {
  await prisma.property.deleteMany();

  await prisma.property.createMany({
    data: properties,
  });

  const count = await prisma.property.count();
  console.log(`Seed complete: ${count} properties created.`);
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
