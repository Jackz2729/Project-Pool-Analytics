import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

function HomePage() {

  const navigate = useNavigate();

  const [topProjects, setTopProjects] =
    useState([]);

  useEffect(() => {
    loadTopProjects();
  }, []);

  const loadTopProjects = async () => {

    try {

      const res = await fetch(
        "http://localhost:5000/api/analytics/top-rated"
      );

      const data =
        await res.json();

      console.log(data);

      setTopProjects(
        data.projects || []
      );

    } catch (err) {

      console.error(err);

    }

  };

  return (
    <div
      className="container"
      style={{ paddingTop: "50px" }}
    >

      <div className="card">

        <h1>
          Project Pool Analytics
        </h1>

        <p
          style={{
            marginTop: "20px"
          }}
        >
          Student Project Submission
          and Professor Review
          Platform
        </p>

        <div className="hero-actions">

          <button
            className="hero-button"
            onClick={() =>
              navigate("/verify")
            }
          >
            Get Started
          </button>

          <button
            className="hero-button secondary"
            onClick={() =>
              navigate("/projects")
            }
          >
            Browse Projects
          </button>

          <button
            className="hero-button secondary"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            Dashboard
          </button>

        </div>

      </div>

      <div className="top-rated-section">

        <h2>
          🏆 Top Rated Projects
        </h2>

        {topProjects.length === 0 ? (

          <div className="top-project-card">
            <h3>
              No Ratings Yet
            </h3>
          </div>

        ) : (

          topProjects.map(
            (project, index) => (

              <div
                key={project.id}
                className="top-project-card"
              >

                <div className="top-project-rank">
                  #{index + 1}
                </div>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {"⭐".repeat(
                    Math.round(
                      Number(
                        project.averageRating
                      )
                    )
                  )}
                  {" "}
                  (
                  {
                    project.averageRating
                  }
                  )
                </p>

              </div>

            )
          )

        )}

      </div>

    </div>
  );
}

export default HomePage;




// import { useNavigate } from "react-router-dom";
// import "./HomePage.css";

// function HomePage() {

  



//   const navigate = useNavigate();

//   return (
//     <div className="container" style={{ paddingTop: "50px" }}>
//       <div className="card">
//         <h1>Project Pool Analytics</h1>

//         <p style={{ marginTop: "20px" }}>
//           Student Project Submission and
//           Professor Review Platform
//         </p>

//        <div className="hero-actions">

//   <button
//     className="hero-button"
//     onClick={() =>
//       navigate("/verify")
//     }
//   >
//     Get Started
//   </button>

//   <button
//     className="hero-button secondary"
//     onClick={() =>
//       navigate("/projects")
//     }
//   >
//     Browse Projects
//   </button>

//   <button
//     className="hero-button secondary"
//     onClick={() =>
//       navigate("/dashboard")
//     }
//   >
//     Dashboard
//   </button>

// </div>
//       </div>
//     </div>
//   );
// }

// export default HomePage;