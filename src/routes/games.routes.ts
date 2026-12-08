import { Router } from "express"
import { allGamesController, addGamesController, getGameBySlugController } from "../controller/games.controller.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.get('/', validate, allGamesController)
router.post('/add', validate, addGamesController)
router.get('/:slug', validate, getGameBySlugController)

export default router