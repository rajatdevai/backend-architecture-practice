import express from "express";
import { env } from "./config/env.js";
import { rateLimiting } from "./middleware/rateLimiter";
import { authenticate } from "./middleware/authenticate";
import { validateRequest } from "./middleware/validateRequest";
import { errorHandler, notFoundHandler, unauthorizedHandler, forbiddenHandler } from "./middleware/errorHandler";
import { authProxy } from "./proxy/auth.proxy";
import { userProxy } from "./proxy/user.proxy";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(rateLimiting);
app.use('/auth', authProxy);
app.use('/user', authenticate, userProxy);
app.use(errorHandler);
app.use(notFoundHandler);
app.use(unauthorizedHandler);
app.use(forbiddenHandler);

app.listen(env.PORT, () => {
  console.log(`API Gateway running on port ${env.PORT}`);
});
