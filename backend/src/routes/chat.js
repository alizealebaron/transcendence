import prisma from "../lib/prisma.js"

// Register every new chat message in the DB
async function register_msg(content, room, user, date) {
    try {
        const message = await prisma.messages.create({
                            data: {
                                room_id: room,
                                user_id: user,
                                content: content,
                                created_at: date,
                            },
                        });
        console.log("Created message:", message);
    } catch (error) {
        console.error('Error inserting data in DB:', error);
    }
}

export default register_msg