import db from "../config/db.js";
//databas


type Games = {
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
        return error
    }

}


export async function addGames(data: Games) {
    if (!process.env.JWT_SECRET) return

    try {
        // console.log(data.slug)
        // console.log(data.title)
        // console.log(data.max_score)
        const newGame = await db.query("INSERT INTO games (slug, title, max_score) VALUES ($1, $2, $3)", [data.slug, data.title, data.max_score])
        console.log(newGame)
        return newGame
    }
    catch (error) {
        console.log(error)
        return error
    }
}



export async function saveGame(){

}