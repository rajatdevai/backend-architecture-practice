import redis from "../config/redis/client.js";
import crypto from "crypto";

export async function responseCache(req, res, next) {
  // Cache only GET requests
  if (req.method !== "GET") return next();

  // Only cache safe routes (example)
  if (!req.path.startsWith("/users")) return next();

  const queryHash = crypto
    .createHash("md5")
    .update(JSON.stringify(req.query))
    .digest("hex");

  const cacheKey = `cache:${req.method}:${req.path}:${queryHash}`;

  const cached = await redis.get(cacheKey);

  if (cached) {
    res.setHeader("X-Cache", "HIT");
    return res.json(JSON.parse(cached));
  }

  // Monkey-patch res.json to capture response
  const originalJson = res.json.bind(res);

  res.json = (body) => {
    redis.setex(cacheKey, 30, JSON.stringify(body)); // 30s TTL
    res.setHeader("X-Cache", "MISS");
    return originalJson(body);
  };

  next();
}
