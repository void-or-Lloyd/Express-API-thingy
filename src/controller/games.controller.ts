import type { Request, Response } from "express"
import { getAllgames, addGames } from "../model/games.model.js"


export async function allGamesController(req:Request, res:Response) {
    if (!process.env.JWT_SECRET) return
    
    
    try {
        const games = await getAllgames()
        res.status(200).json(games)



    }
    catch (error) {
        console.log(error)
        res.status(500).json({msg: error})
    }
}


export async function addGamesController(req: Request, res: Response) {
    if (!process.env.JWT_SECRET) return
    // const games = await req.json()
    
    try {
        // console.log(req.body.slug)
        await addGames(req.body)
        res.status(200).json({msg: "game added"})
    }
    catch (error) {
        console.log(error)
        res.status(500).json({msg: error})
    }
}