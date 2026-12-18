const { Router } = require('express');
const { indexRouterGet, indexRouterNewMessagePost, indexRouterDeleteMessagePost } = require("../controllers/indexController")

const indexRouter = Router()


indexRouter.get("/", indexRouterGet)
indexRouter.post("/new-message", indexRouterNewMessagePost)
indexRouter.post("/delete/:id", indexRouterDeleteMessagePost)

module.exports = indexRouter;