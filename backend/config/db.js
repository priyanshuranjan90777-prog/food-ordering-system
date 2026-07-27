const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "root123",
    database: "food_ordering"
});

connection.connect((err) => {
    if (err) {
        console.error("❌ Database connection failed:", err.message);
        return;
    }

    console.log("✅ Connected to MySQL Database");
});

module.exports = connection;