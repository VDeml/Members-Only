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
        SELECT * FROM messages`)
    return rows;
}

async function authenticateUser(id) {
    const userId = String(id)
    return await pool.query(`UPDATE users SET membership_status = TRUE 
        WHERE users.id = $1`, [id])
}

module.exports = {
    insertUser,
    searchUserByEmail,
    searchUserById,
    getAllMessages,
    authenticateUser,
}