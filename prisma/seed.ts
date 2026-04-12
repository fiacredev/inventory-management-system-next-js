import  {PrismaClient} from '@prisma/client';

const prisma = new PrismaClient();

async function main() {

    const demoUserId = "4c0032d1-329a-4558-9a51-fa7eb998fe30";

    await prisma.product.createMany({
          data: Array.from({ length : 25 }).map((_,i) => ({
            userId: demoUserId,
            name: `Product ${i + 1}`,        
            price:(Math.random() * 90 + 10).toFixed(2),
            quanity: Math.floor(Math.random() * 20),
            lowStockAt:5,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 5)),
        })),
    });

    console.log("Seeding completed.");
    console.log(`creates 25 products for userId: ${demoUserId}`);
}

main()
.catch((e) =>{
    console.error(e);
    process.exit(1);
})
.finally(
    async () =>{
        await prisma.$disconnect();
    }
);


// import { PrismaClient } from "@prisma/client"

// const prisma = new PrismaClient()

// async function main() {
//   await prisma.authorizedUser.createMany({
//     data: [
//       {
//         userId: "4c0032d1-329a-4558-9a51-fa7eb998fe30",
//         email: "checkmepocket@gmail.com",
//       }
//     ],
//     skipDuplicates: true,
//   })

//   console.log("Seeded 5 authorized users")
// }

// main()
//   .catch((e) => {
//     console.error(e)
//     process.exit(1)
//   })
//   .finally(async () => {
//     await prisma.$disconnect()
//   })