import redis from "../config/redis/client.js";
import fs from "fs";
import path from "path";

const luaScript = fs.readFileSync(
  path.join(
    process.cwd(),
    "src/config/redis/lua/userRateLimiter.lua"
  ),
  "utf8"
);


// --- IP CONFIG ---
const IP_WINDOW = 60;
const IP_LIMIT = 100;
const IP_TTL_BUFFER = 10;

// --- USER CONFIG ---
const USER_REFILL_RATE = 10; // tokens/sec
const USER_BUCKET_SIZE = 50;
const USER_TTL = 120; // seconds

export async function rateLimiter(req, res, next) {
    try {
        // --------------------
        // 1️⃣ IP RATE LIMIT
        // --------------------
        const ip = req.ip;
        const ipWindow = Math.floor(Date.now() / 1000 / IP_WINDOW);
        const ipKey = `rl:ip:${ip}:${ipWindow}`;

        const ipCount = await redis.incr(ipKey);

        if (ipCount === 1) {
            await redis.expire(ipKey, IP_WINDOW + IP_TTL_BUFFER);
        }

        if (ipCount > IP_LIMIT) {
            return res.status(429).json({ error: "Too many requests (IP)" });
        }

        // --------------------
        // 2️⃣ USER RATE LIMIT (only if authenticated)
        // --------------------
        if (req.user?.id) {
            const userKey = `rl:user:${req.user.id}`;
            const allowed = await redis.eval(
                userLuaScript,
                1,
                userKey,
                Date.now(),
                USER_REFILL_RATE,
                USER_BUCKET_SIZE,
                USER_TTL
            );

            if (!allowed) {
                return res.status(429).json({ error: "Too many requests (User)" });
            }
        }

        next();
    } catch (err) {
        // Fail-open
        next();
    }
}
