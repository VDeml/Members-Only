const pool = require("./pool")

async function insertUser(fullName, email, hashedPassword) { 
    const { rows } = await pool.query(`
        INSERT INTO users (name, email, password)
        VALUES ($1, $2, $3) RETURNING id, name, email, password
        `, [fullName, email, hashedPassword])
    return rows[0]
}

async function searchUserByEmail(email) {
    return await pool.query("SELECT * FROM users WHERE email = $1", [email])
}

async function searchUserById(id) {
    return await pool.query("SELECT * FROM users WHERE id = $1", [id])
}

async function getAllMessages() {
    const { rows } = await pool.query(`
        SELECT messages.title, messages.message, messages.added, messages.id, users.name, users.email FROM messages
         JOIN users ON messages.user_id = users.id `)
    return rows;
}

async function insertNewMessage(messageTitle, messageText, userId) {
    await pool.query(`
        INSERT INTO messages (title, message, user_id)
        VALUES ($1, $2, $3)
        `, [messageTitle, messageText, userId])
};

async function deleteMessage(messageId) {
    await pool.query(`
        DELETE FROM messages WHERE id = $1
        `, [messageId])
}

async function authenticateUser(id) {
    return await pool.query(`UPDATE users SET membership_status = TRUE 
        WHERE users.id = $1`, [id])
}

async function promoteToAdmin(id) {
    return await pool.query(`UPDATE users SET admin_status = TRUE 
        WHERE users.id = $1`, [id])
};



module.exports = {
    insertUser,
    searchUserByEmail,
    searchUserById,
    getAllMessages,
    authenticateUser,
    insertNewMessage,
    promoteToAdmin,
    deleteMessage,
}