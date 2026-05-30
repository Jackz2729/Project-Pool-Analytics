const { DataTypes } =
    require("sequelize");

const sequelize =
    require("../config/database");

const Comment =
    sequelize.define("Comment", {

        project_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        professor_name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        comment: {
            type: DataTypes.TEXT,
            allowNull: false
        },

        suggestion: {
            type: DataTypes.TEXT
        },

        rating: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        }

    });

module.exports = Comment;