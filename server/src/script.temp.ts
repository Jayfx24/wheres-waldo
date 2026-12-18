import { prisma } from "./lib/prisma.ts";

async function main() {
  // Create a new user with a post
  
  await prisma.scene.create({
    data: {
      title: "Space colony chaos",
      imgUrl:
        "https://res.cloudinary.com/o80idlbd/image/upload/v1795426070/Wheres-Waldo-Space-Station-Super-High-Resolution-scaled.jpg",
      character: {
        createMany: {
          data: [
            {
              name: "waldo",
              imgUrl:
                "https://res.cloudinary.com/o80idlbd/image/upload/v1795426484/latest.webp",
              xCor: 0.40378006872852235,
              yCor: 0.4115120274914089,
            },
            {
              name: "odlaw",
              imgUrl:
                "https://res.cloudinary.com/o80idlbd/image/upload/v1795426539/Headshot_-_Odlaw.webp",
              xCor: 0.06872852233676977,
              yCor: 0.4518900343642612,
            },
            {
              name: "wenda",
              imgUrl:
                "https://res.cloudinary.com/o80idlbd/image/upload/v1795426588/Headshot_-_Wenda.webp",
              xCor: 0.29467353951890035,
              yCor: 0.34192439862542956,
            },
            {
              name: "wizard",
              imgUrl:
                "https://res.cloudinary.com/o80idlbd/image/upload/v1795426587/Headshot_-_Wizard.webp",
              xCor: 0.7809278350515464,
              yCor: 0.38230240549828176,
            },
          ],
        },
      },
    },
    include: {
      character: true,
    },
  });


  // Fetch all users with their posts
  //   const allUsers = await prisma.user.findMany({
  //     include: {
  //       posts: true,
  //     },
  //   });
  //   console.log("All users:", JSON.stringify(allUsers, null, 2));
}

export async function seed (){
  await main()
    .then(async () => {
      await prisma.$disconnect();
    })
    .catch(async (e) => {
      console.error(e, " SEED ERROR");
      await prisma.$disconnect();
      process.exit(1);
    });
}
