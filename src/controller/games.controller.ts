import type { Request, Response } from "express"
import { getAllgames, addGames, getGameBySlug } from "../model/games.model.js"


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
    
    try {
        console.log(req.user?.id)
        if (req.user?.id == undefined) {
            res.status(401).json({msg: "Unauthorized"})
            return
        } 
            
        await addGames(req.body, req.user.id)
        res.status(200).json({msg: "game added"})
    }
    catch (error) {
        console.log(error)
        res.status(500).json({msg: error.detail})
    }
}



export async function getGameBySlugController(req: Request, res: Response) {
    if (!process.env.JWT_SECRET) return

    try {
        // console.log(req.params.slug)
        const gameBySlug = await getGameBySlug(req.params.slug)

        if (gameBySlug == "Error") {
            res.status(500).json({msg: "Database error"})
            return
        }
        res.status(200).json({msg: gameBySlug.rows})
    }
    catch (error) {
        console.log(error)
        res.status(500).json({msg: error.detail})
    }
}