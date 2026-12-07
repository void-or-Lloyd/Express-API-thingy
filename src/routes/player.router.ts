import { Router } from "express"
import { createPlayerController, getPlayerController, getAllPlayersController } from "../controller/player.controller.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.post("/add", validate, createPlayerController)
router.get("/:id", validate, getPlayerController)
router.get("/", validate, getAllPlayersController) 

export default router