// load query for messages
const { getAllMessages, insertNewMessage } = require("../db/queries")

async function indexRouterGet(req, res) {
    const messages = await getAllMessages();
    res.render("index", { messages: messages})
};

async function indexRouterNewMessagePost(req, res) {
    const { newMessageTitle, newMessageText } = req.body
    const userId = req.user.id
    await insertNewMessage(newMessageTitle, newMessageText, userId)
    res.redirect("/")
}

module.exports = { indexRouterGet, indexRouterNewMessagePost }