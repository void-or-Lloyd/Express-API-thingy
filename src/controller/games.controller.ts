import type { Request, Response } from "express"
import { getAllgames } from "../model/games.model.js"


export async function allGamesController(req:Request, res:Response) {
    if (!process.env.JWT_SECRET) return

    try {

    }
    catch (error) {
        
    }
}


export async function addGamesController(req: Request, res: Response) {

}