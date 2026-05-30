const { DataTypes } =
    require("sequelize");

const sequelize =
    require("../config/database");

const StatusHistory =
    sequelize.define(
        "StatusHistory",
        {

            project_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            old_status: {
                type: DataTypes.STRING
            },

            new_status: {
                type: DataTypes.STRING
            },

            changed_by: {
                type: DataTypes.STRING
            }

        }
    );

module.exports =
    StatusHistory;
