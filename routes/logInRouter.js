const { Router } = require('express');
const { logInRouterGet } = require("../controllers/logInController")
const passport = require("passport");

const logInRouter = Router()


logInRouter.get("/", logInRouterGet)
logInRouter.post("/", 
    passport.authenticate("local", {
        successRedirect: "/",
        failureRedirect: "/log-in",
        failureMessage: true,
}))

module.exports = logInRouter;