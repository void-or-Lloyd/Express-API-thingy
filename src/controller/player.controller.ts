import type { Request, Response } from "express"
import { createPlayer } from "../model/player.model.js"

export async function createPlayerController(req: Request, res: Response) {
    try {
        const player = await createPlayer(req.body)

        if (!player) res.status(401).json({msg: "Something went wrong"})
        res.status(201).json({msg: "Player created"})
    }
    catch (error) {
        res.send(error)
    }
}