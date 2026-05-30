
const Project = require("../models/Project");
const Comment = require("../models/Comment");
const Update = require("../models/Update");
const StatusHistory = require("../models/StatusHistory");

const createProject = async (req, res) => {

  try {

    const {
      student_name,
      email,
      department,
      semester,
      title,
      description
    } = req.body;

    if (
      !student_name ||
      !email ||
      !department ||
      !semester ||
      !title ||
      !description
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    const project = await Project.create({

      ...req.body,

      zip_file:
        req.files?.zip_file?.[0]?.filename || null,

      presentation_file:
        req.files?.presentation_file?.[0]?.filename || null,

      supporting_docs:
        req.files?.supporting_docs?.map(
          file => file.filename
        ) || [],

      status: "Submitted"

    });

    res.status(201).json({
      success: true,
      projectId: project.id
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

const getProjects = async (req, res) => {

  try {

    const projects =
      await Project.findAll();

    res.json({
      success: true,
      projects
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

const getProjectById = async (req, res) => {

  try {

    const project =
      await Project.findByPk(
        req.params.id
      );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    const projectComments =
      await Comment.findAll({
        where: {
          project_id:
            project.id
        }
      });

    const projectUpdates =
      await Update.findAll({
        where: {
          project_id:
            project.id
        }
      });

    const projectHistory =
      await StatusHistory.findAll({
        where: {
          project_id:
            project.id
        }
      });

    res.json({
      ...project.toJSON(),
      comments: projectComments,
      updates: projectUpdates,
      statusHistory: projectHistory
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

const updateProjectStatus =
  async (req, res) => {

    try {

      const { id } =
        req.params;

      const {
        new_status,
        changed_by,
        access_code
      } = req.body;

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

      const project =
        await Project.findByPk(id);

      if (!project) {
        return res.status(404).json({
          success: false,
          message:
            "Project not found"
        });
      }

      await StatusHistory.create({
        project_id: id,
        old_status:
          project.status,
        new_status,
        changed_by:
          changed_by ||
          "Professor"
      });

      project.status =
        new_status;

      await project.save();

      res.json({
        success: true,
        message:
          "Status updated"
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
  createProject,
  getProjects,
  getProjectById,
  updateProjectStatus
};
