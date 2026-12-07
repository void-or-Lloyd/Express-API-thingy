import express from "express"
import morgan from "morgan"
import db from "./config/db.js"
import { limit } from "./config/limiter.js"
import { devLogger, writeLogger } from "./middleware/logger.js"
import indexRouter from "./routes/index.js"
import clientRouter from "./routes/clients.routes.js"
import gameRouter from "./routes/games.routes.js"
import playerRouter from "./routes/player.router.js"

import cookieParser from "cookie-parser"

const app = express()

app.use(express.json({limit: "20kb"}))
app.use(devLogger)
app.use(cookieParser())
app.use(morgan("combined", {stream: writeLogger}))
app.use(limit)

app.use("/v1", indexRouter)
app.use("/v1/client", clientRouter)
app.use("/v1/games", gameRouter)
app.use("/v1/player", playerRouter)



app.get("/", async (req, res) => {
    console.log(await db.query("SELECT now() AS time;"))
    res.json({msg: "test"})
})


app.use((req, res) => {
    res.status(404).json({error: "Endpoint not found"})
})


export default app