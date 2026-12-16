const { authenticateUser } = require("../db/queries");

const authenticateRouterGet = (req, res) => {
    res.render("authenticate")
};

const authenticateRouterPost = async(req, res) => {
    const userInput = req.body.secretPassword;

    if(userInput === process.env.SECRET_PASSWORD) {
        await authenticateUser(req.user.id)
    }
    res.redirect("/")
};

module.exports = { authenticateRouterGet, authenticateRouterPost }