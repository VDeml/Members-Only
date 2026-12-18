const { Router } = require("express");
const { authenticateRouterGet, authenticateRouterPost, authenticateRouterAdminPost } = require("../controllers/authenticateController")
const authenticateRouter = Router();

authenticateRouter.get("/", authenticateRouterGet);
authenticateRouter.post("/", authenticateRouterPost);
authenticateRouter.post("/admin", authenticateRouterAdminPost)

module.exports = authenticateRouter;