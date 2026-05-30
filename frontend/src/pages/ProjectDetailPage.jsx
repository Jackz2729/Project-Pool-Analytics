import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ProjectDetailPage.css";

function ProjectDetailPage() {


  const [accessMessage, setAccessMessage] =
    useState("");

  const [accessType, setAccessType] =
    useState("");

  const [reviewSuccess, setReviewSuccess] =
    useState("");

  const { id } = useParams();

  const [updateMessage, setUpdateMessage] =
    useState("");

  const [refreshKey, setRefreshKey] =
    useState(0);

  const [project, setProject] = useState(null);

  const [loading, setLoading] = useState(true);

  const [professorVerified, setProfessorVerified] =
    useState(false);

  const [accessCode, setAccessCode] =
    useState("");

  const [professorName, setProfessorName] =
    useState("");

  const [comment, setComment] =
    useState("");

  const [suggestion, setSuggestion] =
    useState("");

  const [rating, setRating] =
    useState("5");

  const [newStatus, setNewStatus] =
    useState("Submitted");

  const [activeTab, setActiveTab] =
    useState("overview");

  useEffect(() => {
    loadProject();
  }, [refreshKey]);


  const loadProject = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/projects/${id}`
      );

      const data = await res.json();

      setProject(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addUpdate = async () => {
    if (!updateMessage.trim()) {
      return;
    }

    try {
      const res = await fetch(
        "http://localhost:5000/api/updates",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            project_id: project.id,
            update_message:
              updateMessage
          })
        }
      );

      const data = await res.json();

      if (data.success) {
        setUpdateMessage("");
        setRefreshKey(
          prev => prev + 1
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const verifyProfessor = async () => {

    if (!accessCode.trim()) {

      setAccessMessage(
        "Enter access code"
      );

      setAccessType("error");

      return;
    }

    try {

      const res = await fetch(
        "http://localhost:5000/api/access/verify",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            accessCode
          })
        }
      );

      const data =
        await res.json();

      if (!data.success) {

        setAccessMessage(
          "Invalid Access Code"
        );

        setAccessType("error");

        return;
      }

      setProfessorVerified(true);

      setAccessMessage(
        "Access Granted"
      );

      setAccessType("success");

    } catch (err) {

      console.error(err);

    }

  };


  const addComment = async () => {

    try {

      const res = await fetch(
        "http://localhost:5000/api/comments",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            project_id: project.id,
            professor_name:
              professorName,
            comment,
            suggestion,
            rating,
            access_code:
              accessCode
          })
        }
      );

      const data =
        await res.json();

      if (data.success) {

        setComment("");
        setSuggestion("");

        setRefreshKey(
          prev => prev + 1
        );

      } else {

        setAccessMessage(
          data.message
        );

        setAccessType("error");

      }

    } catch (err) {

      console.error(err);

    }
  };

  const submitReview = async () => {

    try {

      const commentRes = await fetch(
        "http://localhost:5000/api/comments",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            project_id: project.id,
            professor_name:
              professorName,
            comment,
            suggestion,
            rating,
            access_code:
              accessCode
          })
        }
      );

      const commentData =
        await commentRes.json();

      if (!commentData.success) {

        setAccessMessage(
          commentData.message
        );

        setAccessType("error");

        return;
      }

      const statusRes = await fetch(
        `http://localhost:5000/api/projects/${project.id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            new_status:
              newStatus,
            changed_by:
              professorName,
            access_code:
              accessCode
          })
        }
      );

      const statusData =
        await statusRes.json();

      if (!statusData.success) {

        setAccessMessage(
          statusData.message
        );

        setAccessType("error");

        return;
      }

      setReviewSuccess(
        "Review submitted successfully"
      );

      setComment("");
      setSuggestion("");

      setAccessMessage(
        "Review Submitted Successfully"
      );

      setAccessType("success");

      setActiveTab("comments");

      setRefreshKey(
        prev => prev + 1
      );



    } catch (err) {

      console.error(err);

    }

  };

  // const updateStatus = async () => {

  //   try {

  //     const res = await fetch(
  //       `http://localhost:5000/api/projects/${project.id}/status`,
  //       {
  //         method: "PUT",

  //         headers: {
  //           "Content-Type":
  //             "application/json"
  //         },

  //         body: JSON.stringify({
  //           new_status:
  //             newStatus,

  //           changed_by:
  //             professorName,

  //           access_code:
  //             accessCode
  //         })
  //       }
  //     );

  //     const data =
  //       await res.json();

  //     if (data.success) {

  //       setRefreshKey(
  //         prev => prev + 1
  //       );

  //     } else {

  //       alert(data.message);

  //     }

  //   } catch (err) {

  //     console.error(err);

  //   }
  // };

  if (loading) {
    return (
      <div className="detail-page">
        Loading...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="detail-page">
        Project Not Found
      </div>
    );
  }



  return (
    <div className="detail-page">

      <div className="project-header">

        <h1>
          {project.title}
        </h1>

        <span className="status-badge">
          {project.status}
        </span>

      </div>

      <div className="tabs">

        <button
          onClick={() =>
            setActiveTab("overview")
          }
        >
          Overview
        </button>

        <button
          onClick={() =>
            setActiveTab("updates")
          }
        >
          Updates
        </button>

        <button
          onClick={() =>
            setActiveTab("comments")
          }
        >
          Comments
        </button>

        <button
          onClick={() =>
            setActiveTab("history")
          }
        >
          History
        </button>

        <button
          onClick={() =>
            setActiveTab("professor")
          }
        >
          Professor Review
        </button>

      </div>

      {activeTab === "overview" && (

        <div className="card">

          <h3>Project Information</h3>

          <p>
            <strong>Student:</strong>{" "}
            {project.student_name}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {project.email}
          </p>

          <p>
            <strong>Department:</strong>{" "}
            {project.department}
          </p>

          <p>
            <strong>Semester:</strong>{" "}
            {project.semester}
          </p>

          <p>
            <strong>Description:</strong>
          </p>

          <p>
            {project.description}
          </p>

          {project.github_link && (
            <p>
              <strong>GitHub:</strong>{" "}
              <a
                href={project.github_link}
                target="_blank"
                rel="noreferrer"
              >
                Repository
              </a>
            </p>
          )}

          {project.demo_link && (
            <p>
              <strong>Demo:</strong>{" "}
              <a
                href={project.demo_link}
                target="_blank"
                rel="noreferrer"
              >
                Open Demo
              </a>
            </p>
          )}

          <h3>Project Files</h3>

          {project.zip_file && (
            <p>
              📦 ZIP:
              {" "}
              <a
                href={`http://localhost:5000/uploads/zip/${project.zip_file}`}
                target="_blank"
                rel="noreferrer"
              >
                Download ZIP
              </a>
            </p>
          )}

          {project.presentation_file && (
            <p>
              📊 Presentation:
              {" "}
              <a
                href={`http://localhost:5000/uploads/presentations/${project.presentation_file}`}
                target="_blank"
                rel="noreferrer"
              >
                Download Presentation
              </a>
            </p>
          )}

          {project.supporting_docs?.map(
            (doc, index) => (

              <p key={index}>
                📄 Supporting Document
                {" "}
                {index + 1}
                {" "}
                <a
                  href={`http://localhost:5000/uploads/documents/${doc}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Download
                </a>
              </p>

            )
          )}

        </div>

      )}

      {activeTab === "updates" && (

        <div className="card">

          <h3>Student Updates</h3>
          <br />
          <textarea
            value={updateMessage}
            onChange={(e) =>
              setUpdateMessage(
                e.target.value
              )
            }
            placeholder="Describe your latest progress..."
          />

          <button
            onClick={addUpdate}
            className="primary-btn"
          >
            Add Update
          </button>

          {/* <hr /> */}

          {project.updates &&
            project.updates.map(
              (update) => (

                <div
                  key={update.id}
                  className="timeline-item"
                >

                  <p>
                    {
                      update.update_message
                    }
                  </p>

                  <small>
                    {new Date(
                      update.created_at
                    ).toLocaleString()}
                  </small>

                </div>

              )
            )}

        </div>

      )}

      {activeTab === "comments" && (

        <div className="card">

          <h3>
            Professor Comments
          </h3>

          {project.comments?.length === 0 && (
            <p>No comments yet</p>
          )}

          {project.comments?.map(
            (item) => (

              <div
                key={item.id}
                className="comment-box"
              >

                <h4>
                  {item.professor_name}
                </h4>

                <div>
                  Rating:
                  {"⭐".repeat(
                    item.rating || 0
                  )}
                </div>

                <p>
                  {item.comment}
                </p>

                {item.suggestion && (
                  <p>
                    <strong>
                      Suggestion:
                    </strong>
                    {" "}
                    {item.suggestion}
                  </p>
                )}

              </div>

            )
          )}

        </div>

      )}

      {activeTab === "professor" && (

        <div className="card">

          {!professorVerified ? (

            <>
              <h3>
                Professor Access
              </h3>
  <br />
              {accessMessage && (

                <div
                  className={`access-banner ${accessType}`}
                >
                  {accessMessage}
                </div>

              )}

              <div className="access-row">

                <input
                  placeholder="Access Code"
                  value={accessCode}
                  onChange={(e) =>
                    setAccessCode(e.target.value)
                  }
                />

                <button
                  onClick={verifyProfessor}
                  className="primary-btn"
                >
                  Verify
                </button>

              </div>
            </>

          ) : (

            <>
              <button
                className="primary-btn"
                style={{
                  marginBottom: "15px"
                }}
                onClick={() => {
                  setProfessorVerified(false);
                  setAccessCode("");
                }}
              >
                Exit Professor Mode
              </button>
              <h3>
                Professor Review
              </h3>

              <input
                placeholder="Professor Name"
                value={professorName}
                onChange={(e) =>
                  setProfessorName(
                    e.target.value
                  )
                }
              />

              <textarea
                placeholder="Comment"
                value={comment}
                onChange={(e) =>
                  setComment(
                    e.target.value
                  )
                }
              />

              <textarea
                placeholder="Suggestion"
                value={suggestion}
                onChange={(e) =>
                  setSuggestion(
                    e.target.value
                  )
                }
              />

              <select
                value={rating}
                onChange={(e) =>
                  setRating(
                    e.target.value
                  )
                }
              >
                <option value="1">
                  ⭐
                </option>

                <option value="2">
                  ⭐⭐
                </option>

                <option value="3">
                  ⭐⭐⭐
                </option>

                <option value="4">
                  ⭐⭐⭐⭐
                </option>

                <option value="5">
                  ⭐⭐⭐⭐⭐
                </option>
              </select>



              <br /> <br />

              <h3>
                Update Status
              </h3>

              {/* <select
          value={newStatus}
          onChange={(e) =>
            setNewStatus(
              e.target.value
            )
          }
        >
          <option>
            Submitted
          </option>

          <option>
            Under Review
          </option>

          <option>
            Revision Requested
          </option>

          <option>
            Approved
          </option>

          <option>
            Completed
          </option>
        </select> */}
              <select
                value={newStatus}
                onChange={(e) =>
                  setNewStatus(e.target.value)
                }
              >

                <option value="Submitted">
                  Submitted
                </option>

                <option value="Under Review">
                  Under Review
                </option>

                <option value="Revision Requested">
                  Revision Requested
                </option>

                <option value="Approved">
                  Approved
                </option>

                <option value="Completed">
                  Completed
                </option>

              </select>

              <button
                className="primary-btn"
                onClick={submitReview}
              >
                Submit Review
              </button>

            </>



          )}

        </div>

      )}

      {activeTab === "history" && (

        <div className="card">

          <h3>Status History</h3>

          {project.statusHistory?.length === 0 && (
            <p>No status changes yet</p>
          )}

          {project.statusHistory?.map(
            (item) => (

              <div
                key={item.id}
                className="history-item"
              >

                <div>
                  <strong>
                    {item.old_status}
                  </strong>

                  {" → "}

                  <strong>
                    {item.new_status}
                  </strong>
                </div>

                <div>
                  Changed By:
                  {" "}
                  {item.changed_by}
                </div>

                <small>
                  {new Date(
                    item.created_at
                  ).toLocaleString()}
                </small>

              </div>

            )
          )}

        </div>

      )}

    </div>
  );
}

export default ProjectDetailPage;