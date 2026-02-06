const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "speakapp",
    password: "7058",
    port: 5432,
});

module.exports = pool;