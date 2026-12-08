import db from "../config/db.js";
//databas


type Games = {
    client_id: number, 
    slug: string,
    title: string,
    max_score: number
}


export async function getAllgames() {
    if (!process.env.JWT_SECRET) return

    try {
        const games = await db.query("SELECT * FROM games")
        // console.log(games.rows)
        return games.rows
    }
    catch (error) {
        console.log(error)
        throw error
    }

}



export async function addGames(data: Games, client_id: string) {
    if (!process.env.JWT_SECRET) return

    try {
        const newGame = await db.query("INSERT INTO games (client_id, slug, title, max_score) VALUES ($1, $2, $3, $4)", [client_id, data.slug, data.title, data.max_score])
        // console.log(newGame)
        return newGame ?? null
    }
    catch (error) {
        console.log(error)
        throw error
    }
}



export async function getGameBySlug(data: any) {
    if (!process.env.JWT_SECRET) return

    try {
        const gameBySlug = await db.query("SELECT * FROM games WHERE slug = $1", [data])
        
        if (!gameBySlug.rowCount) return "Error"
        


        return gameBySlug ?? null
    }
    catch (error) {
        console.log(error)
        throw error
    }
}



export async function saveGame(){

}