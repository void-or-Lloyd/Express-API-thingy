import generateUniqueId from "generate-unique-id";
import db from "../config/db.js";
//databas


type Games = {
    id: string,
    slug: string,
    title: string,
    max_score: number
}


export async function getAllgames() {
    if (!process.env.JWT_SECRET) return

    try {
        const games = await db.query("SELECT * FROM games")
        return games
    }
    catch (error) {
        console.log(error)
        return error
    }

}


export async function addGames(data: Games) {
    if (!process.env.JWT_SECRET) return
    const id = generateUniqueId()

    try {
        await db.query("INSERT INTO games (id, slug, title, max_score) VALUES ($1, $2, $3, $4)", [id, data.slug, data.title, data.max_score])
        return id
    }
    catch (error) {
        console.log(error)
        return error
    }
}



export async function saveGame(){

}