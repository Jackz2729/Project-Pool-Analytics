
const Update =
  require("../models/Update");

const addUpdate =
  async (req, res) => {

    try {

      const {
        project_id,
        update_message
      } = req.body;

      if (
        !project_id ||
        !update_message
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Update message required"
        });
      }

      const update =
        await Update.create({

          project_id,

          update_message

        });

      res.json({
        success: true,
        message:
          "Update added",
        update
      });

    } catch (err) {

      console.error(err);

      res.status(500).json({
        success: false,
        message:
          "Server Error"
      });

    }

  };

module.exports = {
  addUpdate
};

