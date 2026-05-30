import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./BrowsePage.css";


function BrowsePage() {

  
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");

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

  const filteredProjects = projects.filter(
    (project) =>
      project.title
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      project.student_name
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  
  return (
    <div className="browse-page">

      <div className="browse-header">
        <h1>Browse Projects</h1>
        <br />
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      {/* <div className="project-grid">
         
        {filteredProjects.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className="project-card"
          >
            <h3>{project.title}</h3>

            <p>
              <strong>Student:</strong>{" "}
              {project.student_name}
            </p>

            <p>
              <strong>Department:</strong>{" "}
              {project.department}
            </p>

            <p>
              <strong>Semester:</strong>{" "}
              {project.semester}
            </p>

            <span className="status">
              {project.status}
            </span>
          </Link>
        ))}

      </div> */}

      <div className="project-grid">

  {filteredProjects.length === 0 ? (

    <div className="empty-state">

      <h2>No Projects Found</h2>

      <p>
        Try changing your search
        criteria or submit a new
        project.
      </p>

    </div>

  ) : (

    filteredProjects.map((project) => (
      <Link
        key={project.id}
        to={`/projects/${project.id}`}
        className="project-card"
      >
        <h3>{project.title}</h3>

        <p>
          <strong>Student:</strong>{" "}
          {project.student_name}
        </p>

        <p>
          <strong>Department:</strong>{" "}
          {project.department}
        </p>

        <p>
          <strong>Semester:</strong>{" "}
          {project.semester}
        </p>

        <span className="status">
          {project.status}
        </span>
      </Link>
    ))

  )}

</div>

    </div>
  );
}

export default BrowsePage;