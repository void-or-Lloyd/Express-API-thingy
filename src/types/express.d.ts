import type { RateLimitInfo } from "express-rate-limit"

declare global {
  namespace Express {
    interface Request {
      user?: { player_id: string; name: string }
      rateLimit?: RateLimitInfo
    }
  }
}
export {}