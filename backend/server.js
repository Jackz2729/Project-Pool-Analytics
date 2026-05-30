const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
dotenv.config();
const sequelize =
  require("./config/database");
require("./models");
const otpRoutes = require("./routes/otpRoutes");
const projectRoutes = require("./routes/projectRoutes");
const commentRoutes = require("./routes/commentRoutes");
const updateRoutes = require("./routes/updateRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const accessRoutes = require("./routes/accessRoutes");



const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);








app.use("/api/otp", otpRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/updates", updateRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use("/api/access", accessRoutes);









app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Project Pool Analytics API Running"
  });
});

const PORT = process.env.PORT || 5000;

sequelize
  .sync()
  .then(() => {

    console.log(
      "✅ Database Connected"
    );

    app.listen(PORT, () => {
      console.log(
        `🚀 Server running on port ${PORT}`
      );
    });

  })
  .catch(err => {
    console.error(
      "Database Error:",
      err
    );
  });