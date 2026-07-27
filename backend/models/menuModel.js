const connection = require("../config/db");

const getAllMenuItems = (callback) => {
    const query = "SELECT * FROM menu";

    connection.query(query, callback);
};

module.exports = {
    getAllMenuItems
};