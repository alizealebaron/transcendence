import prisma from "../lib/prisma.js"

// Register every new message in the DB
async function register_msg(content, room, user, date) {
    try {
        const message = await prisma.messages.create({
                            data: {
                                room_id: room,
                                user_id: user,
                                content: content,
                                msg_date: date,
                            },
                        });
        console.log("Created user:", message);
    } catch (error) {
        console.error('Error inserting data in DB:', error);
    }
}

export default register_msg