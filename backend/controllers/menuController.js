const { getAllMenuItems } = require("../models/menuModel");

const getMenu = (req, res) => {

    getAllMenuItems((err, results) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Failed to fetch menu"
            });

        }

        res.json(results);

    });

};

module.exports = {
    getMenu
};