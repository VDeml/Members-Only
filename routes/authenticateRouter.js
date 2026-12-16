const { Router } = require("express");
const { authenticateRouterGet, authenticateRouterPost } = require("../controllers/authenticateController")
const authenticateRouter = Router();

authenticateRouter.get("/", authenticateRouterGet);
authenticateRouter.post("/", authenticateRouterPost);

module.exports = authenticateRouter;