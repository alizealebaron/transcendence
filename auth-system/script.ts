import { prisma } from "./lib/prisma";
import bcrypt from "bcrypt";

async function main() {
    await create_user("Tom", "tom@mail.com", "hello", "fr", "https://sinj.fr")
}

async function create_user(name: string, email: string, password: string, language: string, avatar: string) {
    password = await bcrypt.hash(password, 10);

    const user_showdown = await prisma.user_showdown.create({
        data: {
            user_name: name,
            user_email: email,
            user_password: password,
            user_role: "client",
            user_win: 0,
            user_loose: 0,
            user_elo: 100,
            user_language: language,
            user_avatar: avatar,
        },
    });
    console.log("Created user:", user_showdown);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
  