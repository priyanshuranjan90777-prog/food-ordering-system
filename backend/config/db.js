const mysql = require("mysql2");

const dbConfig = {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root123",
    database: process.env.DB_NAME || "food_ordering",
    port: process.env.DB_PORT || 3306
};

const connection = mysql.createConnection(dbConfig);

function connectDatabase() {

    connection.connect((err) => {

        if (!err) {
            console.log("✅ Connected to MySQL Database");
            return;
        }

        console.log("❌ MySQL not ready. Retrying in 5 seconds...");
        setTimeout(connectDatabase, 5000);

    });

}

connectDatabase();

connection.on("error", (err) => {

    if (err.code === "PROTOCOL_CONNECTION_LOST") {
        console.log("⚠️ MySQL connection lost. Reconnecting...");
        connectDatabase();
    } else {
        throw err;
    }

});

module.exports = connection;