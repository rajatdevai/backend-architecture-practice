-- KEYS[1] = bucket key
-- ARGV[1] = now (ms)
-- ARGV[2] = refill rate (tokens/sec)
-- ARGV[3] = bucket size
-- ARGV[4] = ttl (seconds)

local key = KEYS[1]
local now = tonumber(ARGV[1])
local refillRate = tonumber(ARGV[2])
local bucketSize = tonumber(ARGV[3])
local ttl = tonumber(ARGV[4])

local data = redis.call("HMGET", key, "tokens", "lastRefillTs")

local tokens = tonumber(data[1])
local lastRefillTs = tonumber(data[2])

if tokens == nil then
  tokens = bucketSize
  lastRefillTs = now
end

local delta = math.max(0, now - lastRefillTs)
local refill = (delta / 1000) * refillRate

tokens = math.min(bucketSize, tokens + refill)

if tokens < 1 then
  redis.call("HMSET", key, "tokens", tokens, "lastRefillTs", now)
  redis.call("EXPIRE", key, ttl)
  return 0
end

tokens = tokens - 1

redis.call("HMSET", key, "tokens", tokens, "lastRefillTs", now)
redis.call("EXPIRE", key, ttl)

return 1
