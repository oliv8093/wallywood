import { readFileSync } from "node:fs";
import bcrypt from "bcrypt";
import { prisma } from "../src/lib/prisma.js";

const readJson = (filename: string) =>
  JSON.parse(
    readFileSync(new URL(`./data/${filename}`, import.meta.url), "utf-8"),
  );

async function main() {
  // Ryd op i omvendt rækkefølge, så relationerne ikke brydes
  await prisma.genrePosterRel.deleteMany();
  await prisma.cartline.deleteMany();
  await prisma.userRating.deleteMany();
  await prisma.poster.deleteMany();
  await prisma.genre.deleteMany();
  await prisma.user.deleteMany();

  const users = readJson("user.json");
  for (const user of users) {
    await prisma.user.create({
      data: { ...user, password: await bcrypt.hash(user.password, 10) },
    });
  }
  console.log(`Seedede ${users.length} brugere`);

  const genres = readJson("genre.json");
  await prisma.genre.createMany({ data: genres });
  console.log(`Seedede ${genres.length} genrer`);

  const posters = readJson("poster.json");
  await prisma.poster.createMany({ data: posters });
  console.log(`Seedede ${posters.length} plakater`);

  const genrePosterRels = readJson("genrePosterRel.json");
  await prisma.genrePosterRel.createMany({ data: genrePosterRels });
  console.log(`Seedede ${genrePosterRels.length} genre-plakat-koblinger`);

  const cartlines = readJson("cartline.json");
  await prisma.cartline.createMany({ data: cartlines });
  console.log(`Seedede ${cartlines.length} cartlines`);

  const userRatings = readJson("userRating.json");
  await prisma.userRating.createMany({ data: userRatings });
  console.log(`Seedede ${userRatings.length} bedømmelser`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
