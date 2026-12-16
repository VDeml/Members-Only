// load query for messages
const { getAllMessages } = require("../db/queries")

async function indexRouterGet(req, res) {
    const messages = await getAllMessages();
    res.render("index", { messages: messages})
};


module.exports = indexRouterGet