const redis = require("redis");
const redisClient = redis.createClient({
  username: "default",
  password: "gKO8OqXqPurytYjq3omewH15RgZmYwxl",
  socket: {
    host: "ultrasmooth-tail-right-40989.db.redis.io",
    port: 12704,
  },
});

// const connectReddis = async () => {
//   await redisClient.connect();
//   console.log("Connected to Reddis");
// };
// connectReddis();

module.exports = redisClient;
