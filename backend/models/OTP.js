const { DataTypes } =
    require("sequelize");

const sequelize =
    require("../config/database");

const OTP =
    sequelize.define("OTP", {

        email: {
            type: DataTypes.STRING,
            allowNull: false
        },

        otp: {
            type: DataTypes.STRING,
            allowNull: false
        },

        verified: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }

    });

module.exports = OTP;