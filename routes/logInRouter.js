const { Router } = require('express');
const { logInRouterGet } = require("../controllers/logInController")
const passport = require("passport");

const logInRouter = Router()


logInRouter.get("/", logInRouterGet)
logInRouter.post("/", 
    passport.authenticate("local", {
        successRedirect: "/",
        failureRedirect: "/",
        failureMessage: true,
  }))

module.exports = logInRouter;