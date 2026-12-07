import db from "../config/db.js"

interface AddPlayer {
    game_id: number,
    username: string
}

export async function createPlayer(data: AddPlayer) {
    try {
        const player = await db.query("INSERT INTO players (game_id, username) VALUES ($1, $2)", [data.game_id, data.username])
        return player ?? null
    }
    catch (error) {
        console.log(error)
        return "Database error"
    }
}



export async function getPlayer(data: number) {
    try {
        const player = await db.query("SELECT * FROM players WHERE id = $1", [data])
        return player.rows ?? null
    }
    catch (error) {
        console.log(error) 
        return "Database error"
    }
}



export async function getAllPlayers() {
    try {
        const player = await db.query("SELECT * FROM players")
        return player.rows ?? null
    }
    catch (error) {
        console.log(error)
        return "Database error"
    }
}