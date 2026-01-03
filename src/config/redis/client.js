import redis from "ioredis";
import { env } from "../env";

const client = new redis({
    host: env.REDIS_HOST,
    port: env.REDIS_PORT,
    retryStrategy: (times) => Math.min(times * 50, 1000),
});
client.on("connected", () => {
    console.log("Redis connected");
});
client.on("error", (error) => {
    console.error("Redis error", error);
});
client.on("reconnecting", () => {
    console.log("Redis reconnecting");
});
client.on("end", () => {
    console.log("Redis disconnected");
});
export default client;
