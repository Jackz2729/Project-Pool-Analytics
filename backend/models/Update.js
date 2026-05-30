const { DataTypes } =
    require("sequelize");

const sequelize =
    require("../config/database");

const Update =
    sequelize.define("Update", {

        project_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        update_message: {
            type: DataTypes.TEXT,
            allowNull: false
        }

    });

module.exports = Update;