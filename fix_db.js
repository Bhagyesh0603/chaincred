const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.$executeRaw`DELETE FROM "Order" WHERE "contractId" > 2147483647`;
  console.log('Deleted bad rows:', result);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
