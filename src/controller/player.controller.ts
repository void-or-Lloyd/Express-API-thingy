import type { Request, Response } from "express"
import { createPlayer, getPlayer, getAllPlayers } from "../model/player.model.js"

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


export async function getPlayerController(req: Request, res: Response) {
    try {
        const player = await getPlayer(Number(req.params.id))
        
        if (!player) res.status(400).json({msg: "Something went wrong"})
        console.log(player)
        res.status(200).json(player)
    }
    catch (error) {
        res.send(error)
    }
}



export async function getAllPlayersController(req: Request, res: Response) {
    try {
        const players = await getAllPlayers()

        if (!players) res.status(400).json({msg: "Something went wrong"})
        res.status(200).json(players)
    }
    catch (error) {
        res.send(error)
    }
}