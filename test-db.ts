import "dotenv/config";
import { prisma } from "./lib/db";

async function main() {
  console.log("Testing Prisma database connection...");

  const result = await prisma.$queryRaw<
    { now: Date }[]
  >`SELECT NOW()`;

  console.log("DATABASE CONNECTION SUCCESS");
  console.log(result);
}

main()
  .catch((error) => {
    console.error("DATABASE CONNECTION FAILED");
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });