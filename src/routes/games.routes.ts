import { Router } from "express"
import { allGamesController, addGamesController } from "../controller/games.controller.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.get('/', validate, allGamesController)
router.post('/add', validate, addGamesController)

export default router