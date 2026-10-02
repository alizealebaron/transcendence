import { prisma } from "./lib/prisma";
import bcrypt from "bcrypt";
// import { Prisma } from './generated/prisma';


async function main() {
    await register("yoo3", "yo1o@omail.com", "JsP1234567", "fr", "https://sinj.fr")
    // await login("yo", "JsP1234567")
}

async function register(name: string, email: string, password: string, language: string, avatar: string) {
    if (await email_validation(email) == null) {
        console.log("Invalid Email");
        return;
    }
    
    if (await password_validation(password) == false) return;
    password = await bcrypt.hash(password, 10);
    
    try {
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
    }   catch (e: any) {
        if (e?.code === 'P2002') {
            console.log("E-mail or Username already exist.");
        }
        else {
            console.log(e)
        }
    }
}

async function password_validation(password: string) {
    var lowerCaseLetters = /[a-z]/g;
    if (!password.match(lowerCaseLetters)) {
        console.log("Invalid password, must contain at least 1 lowercase letter.");
        return false;
    }
    var upperCaseLetters = /[A-Z]/g;
    if (!password.match(upperCaseLetters)) {
        console.log("Invalid password, must contain at least 1 uppercase letter.");
        return false;
    }
    var numbers = /[0-9]/g;
    if (!password.match(numbers)) {
        console.log("Invalid password, must contain at least 1 number.");
        return false;
    }
    if (!(password.length >= 8)) {
        console.log("Invalid password, password is too short, must be at least 8 characters.");
        return false;
    }
    return true
}

async function login(name: string, password: string) {
    const valid_user = await prisma.user_showdown.findFirst({
        where: {
            user_name: name,
        },
        select: {
            user_password: true,
        },
    });
    const valid_pswd = valid_user?.user_password;
    if (valid_pswd != null) {
        // console.log(valid_pswd)
        if (await bcrypt.compare(password, valid_pswd)) {
            console.log("Connected as", name, ". Welcome in showdown!")
        } else {
            console.log("Invalid Password or Username.")
        }
    }
}

async function email_validation(email: string) {
    return email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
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
