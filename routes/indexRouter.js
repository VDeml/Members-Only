const { Router } = require('express');
const { indexRouterGet, indexRouterNewMessagePost } = require("../controllers/indexController")

const indexRouter = Router()


indexRouter.get("/", indexRouterGet)
indexRouter.post("/new-message", indexRouterNewMessagePost)

module.exports = indexRouter;