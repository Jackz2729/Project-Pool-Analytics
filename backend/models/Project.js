
const {
    DataTypes
} = require("sequelize");

const sequelize =
    require("../config/database");

const Project =
    sequelize.define("Project", {

        student_name: {
            type: DataTypes.STRING
        },

        email: {
            type: DataTypes.STRING
        },

        department: {
            type: DataTypes.STRING
        },

        semester: {
            type: DataTypes.STRING
        },

        title: {
            type: DataTypes.STRING
        },

        description: {
            type: DataTypes.TEXT
        },

        team_members: {
            type: DataTypes.TEXT
        },

        github_link: {
            type: DataTypes.STRING
        },

        demo_link: {
            type: DataTypes.STRING
        },

        zip_file: {
            type: DataTypes.STRING
        },

        presentation_file: {
            type: DataTypes.STRING
        },

        supporting_docs: {
            type: DataTypes.JSON
        },

        status: {
            type: DataTypes.STRING,
            defaultValue: "Submitted"
        }

    });

module.exports = Project;

