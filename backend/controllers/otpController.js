
const OTP =
  require("../models/OTP");

const sendOTP =
  async (req, res) => {

    try {

      const {
        name,
        email
      } = req.body;

      if (
        !name ||
        !email
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Name and email are required"
        });
      }

      const otp =
        Math.floor(
          100000 +
          Math.random() *
          900000
        ).toString();

      await OTP.destroy({
        where: {
          email
        }
      });

      await OTP.create({

        email,

        otp,

        verified: false

      });

      console.log(
        "OTP Generated:",
        otp
      );

      return res.json({
        success: true,
        message:
          "OTP generated successfully",
        demoOTP: otp
      });

    } catch (err) {

      console.error(err);

      return res.status(500).json({
        success: false,
        message:
          "Server Error"
      });

    }

  };

const verifyOTP =
  async (req, res) => {

    try {

      const {
        email,
        otp
      } = req.body;

      const record =
        await OTP.findOne({
          where: {
            email
          }
        });

      if (!record) {
        return res.status(404).json({
          success: false,
          message:
            "OTP not found"
        });
      }

      if (
        record.otp !== otp
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid OTP"
        });
      }

      record.verified =
        true;

      await record.save();

      return res.json({
        success: true,
        message:
          "OTP verified successfully"
      });

    } catch (err) {

      console.error(err);

      return res.status(500).json({
        success: false,
        message:
          "Server Error"
      });

    }

  };

module.exports = {
  sendOTP,
  verifyOTP
};

