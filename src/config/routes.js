export const ROUTE_RATE_LIMITS = {
  "/auth/login": {
    type: "fixed-window",
    scope: "ip",
    window: 60,
    limit: 5
  },

  "/auth/register": {
    type: "fixed-window",
    scope: "ip",
    window: 60,
    limit: 3
  },

  "/users/profile": {
    type: "token-bucket",
    scope: "user",
    bucketSize: 20,
    refillRate: 2
  },

  "/payments": {
    type: "token-bucket",
    scope: "user",
    bucketSize: 5,
    refillRate: 1
  }
};
