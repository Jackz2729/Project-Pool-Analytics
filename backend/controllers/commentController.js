
const Comment =
  require("../models/Comment");

const addComment =
  async (req, res) => {

    try {

      const {
        project_id,
        professor_name,
        comment,
        suggestion,
        rating,
        access_code
      } = req.body;

      if (
        !project_id ||
        !professor_name ||
        !comment
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Required fields missing"
        });
      }

      if (
        access_code !==
        process.env.PROFESSOR_ACCESS_CODE
      ) {
        return res.status(401).json({
          success: false,
          message:
            "Invalid professor access code"
        });
      }

      const newComment =
        await Comment.create({

          project_id,

          professor_name,

          comment,

          suggestion:
            suggestion || "",

          rating:
            rating || 0

        });

      res.json({
        success: true,
        message:
          "Comment added",
        comment:
          newComment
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
  addComment
};

