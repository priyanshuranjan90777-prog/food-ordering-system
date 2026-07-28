const {
    createOrder,
    createOrderItem
} = require("../models/orderModel");

const placeOrder = (req, res) => {

    const { cartItems, totalAmount } = req.body;

    createOrder(totalAmount, (err, orderResult) => {

        if (err) {
            return res.status(500).json(err);
        }

        const orderId = orderResult.insertId;

        let completed = 0;

        cartItems.forEach(item => {

            createOrderItem(
                orderId,
                item.id,
                item.quantity,
                item.price,

                (err) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    completed++;

                    if (completed === cartItems.length) {

                        res.json({
                            message: "Order placed successfully!",
                            orderId
                        });

                    }

                }
            );

        });

    });

};

module.exports = {
    placeOrder
};