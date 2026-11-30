import { Router } from "express"
import { allGamesController } from "../controller/games.controller.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.get('/', validate, allGamesController)
router.get('/add', validate, allGamesController)

export default router