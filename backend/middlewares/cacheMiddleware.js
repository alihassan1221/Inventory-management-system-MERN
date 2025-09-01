const cache = require("../cache");

const cacheMiddleware = (keyGenerator, ttl = 60) => {
  return (req, res, next) => {
    const key = typeof keyGenerator === "function" ? keyGenerator(req) : keyGenerator;
    const cached = cache.get(key);
    if (cached) {
      return res.json(cached);
    }

    // hijack res.json to cache response
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      cache.set(key, body, ttl);
      originalJson(body);
    };
    next();
  };
};

module.exports = cacheMiddleware;
