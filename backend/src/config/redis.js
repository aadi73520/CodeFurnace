const {createClient} = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-19729.crce206.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 19729
    }
});

// Chatgpt

// redisClient.on('error', (err) => {
//     console.error('❌ Redis connection error:', err.message);
//     // Optional: gracefully shutdown or alert
// });

module.exports = redisClient;
