// load query for messages
const { getAllMessages, insertNewMessage, deleteMessage } = require("../db/queries")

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

async function indexRouterDeleteMessagePost(req, res) {
    console.log(req.params.id)
    await deleteMessage(req.params.id);
    res.redirect("/")
}

module.exports = { indexRouterGet, indexRouterNewMessagePost, indexRouterDeleteMessagePost }