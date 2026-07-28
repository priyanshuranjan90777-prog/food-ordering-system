const connection = require("../config/db");

const createOrder = (totalAmount, callback) => {
    const query = `
        INSERT INTO orders (total_amount)
        VALUES (?);
    `;

    connection.query(query, [totalAmount], callback);
};

const createOrderItem = (orderId, menuId, quantity, price, callback) => {
    const query = `
        INSERT INTO order_items (order_id, menu_id, quantity, price)
        VALUES (?, ?, ?, ?);
    `;

    connection.query(
        query,
        [orderId, menuId, quantity, price],
        callback
    );
};

module.exports = {
    createOrder,
    createOrderItem
};