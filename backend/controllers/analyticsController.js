
const Project =
  require("../models/Project");

const Comment =
  require("../models/Comment");

const getTopRatedProjects =
  async (req, res) => {

    try {

      const projects =
        await Project.findAll();

      const comments =
        await Comment.findAll();

      const projectRatings =
        projects.map(project => {

          const projectComments =
            comments.filter(
              comment =>
                Number(
                  comment.project_id
                ) ===
                Number(project.id)
            );

          const averageRating =
            projectComments.length > 0
              ? projectComments.reduce(
                (
                  sum,
                  comment
                ) =>
                  sum +
                  Number(
                    comment.rating || 0
                  ),
                0
              ) /
              projectComments.length
              : 0;

          return {
            id: project.id,
            title: project.title,
            averageRating:
              averageRating.toFixed(
                1
              )
          };

        });

      const topProjects =
        projectRatings
          .sort(
            (a, b) =>
              b.averageRating -
              a.averageRating
          )
          .slice(0, 3);

      res.json({
        success: true,
        projects: topProjects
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
  getTopRatedProjects
};

