import { useEffect, useState } from "react";
import "./DashboardPage.css";

function DashboardPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/projects"
      );

      const data = await res.json();

      setProjects(data.projects || []);
    } catch (err) {
      console.error(err);
    }
  };

  const totalProjects = projects.length;

  const submittedProjects = projects.filter(
    p => p.status === "Submitted"
  ).length;

  const underReviewProjects = projects.filter(
    p => p.status === "Under Review"
  ).length;

  const approvedProjects = projects.filter(
    p => p.status === "Approved"
  ).length;

  const completedProjects = projects.filter(
    p => p.status === "Completed"
  ).length;

  const departments = {};

  projects.forEach(project => {
    const dept =
      project.department || "Unknown";

    departments[dept] =
      (departments[dept] || 0) + 1;
  });

  return (
    <div className="dashboard-page">

      <h1>Project Analytics Dashboard</h1>

      <div className="stats-grid">

        <div className="stat-card">
          <h2>{totalProjects}</h2>
          <p>Total Projects</p>
        </div>

        <div className="stat-card">
          <h2>{submittedProjects}</h2>
          <p>Submitted</p>
        </div>

        <div className="stat-card">
          <h2>{underReviewProjects}</h2>
          <p>Under Review</p>
        </div>

        <div className="stat-card">
          <h2>{approvedProjects}</h2>
          <p>Approved</p>
        </div>

        <div className="stat-card">
          <h2>{completedProjects}</h2>
          <p>Completed</p>
        </div>

      </div>

      <div className="analytics-section">

        <div className="analytics-card">

          <h2>
            Department Distribution
          </h2>

          {Object.entries(
            departments
          ).map(([dept, count]) => (

            <div
              key={dept}
              className="analytics-row"
            >
              <span>{dept}</span>
              <strong>{count}</strong>
            </div>

          ))}

        </div>

        <div className="analytics-card">

          <h2>
            Status Distribution
          </h2>

          <div className="analytics-row">
            <span>Submitted</span>
            <strong>
              {submittedProjects}
            </strong>
          </div>

          <div className="analytics-row">
            <span>
              Under Review
            </span>
            <strong>
              {underReviewProjects}
            </strong>
          </div>

          <div className="analytics-row">
            <span>Approved</span>
            <strong>
              {approvedProjects}
            </strong>
          </div>

          <div className="analytics-row">
            <span>Completed</span>
            <strong>
              {completedProjects}
            </strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default DashboardPage;