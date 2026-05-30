import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import "./SubmitPage.css";
import { useNavigate } from "react-router-dom";



const departments = [
  "Computer Science",
  "Data Science",
  "Information Technology",
  "Software Engineering"
];

const semesters = [
  "Semester 1",
  "Semester 2",
  "Semester 3",
  "Semester 4"
];


function SubmitPage() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    student_name: "",
    email: "",
    department: "",
    semester: "",
    title: "",
    description: "",
    team_members: "",
    github_link: "",
    demo_link: ""
  });

  const [zipFile, setZipFile] = useState(null);
  const [presentationFile, setPresentationFile] = useState(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      student_name:
        localStorage.getItem("verified_name") || "",
      email:
        localStorage.getItem("verified_email") || ""
    }));
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submitProject = async () => {
    if (!form.student_name) {
      toast.error("Student Name is required");
      return;
    }

    if (!form.email) {
      toast.error("Email is required");
      return;
    }

    if (!form.department) {
      toast.error("Department is required");
      return;
    }

    if (!form.semester) {
      toast.error("Semester is required");
      return;
    }

    if (!form.title) {
      toast.error("Project Title is required");
      return;
    }

    if (!form.description) {
      toast.error("Project Description is required");
      return;
    }

    try {
      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      if (zipFile) {
        formData.append("zip_file", zipFile);
      }

      if (presentationFile) {
        formData.append(
          "presentation_file",
          presentationFile
        );
      }

      const res = await fetch(
        "http://localhost:5000/api/projects",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await res.json();

      if (data.success) {

  toast.success(
    "Project Submitted Successfully"
  );

  localStorage.removeItem(
    "verified_name"
  );

  localStorage.removeItem(
    "verified_email"
  );

  navigate("/");

}else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Submission Failed");
    }
  };

  return (
    <div className="submit-page">
      <div className="submit-card">

        <h1>Submit Project</h1>

        <label>
          Student Name <span className="required">*</span>
        </label>

        <input
          name="student_name"
          value={form.student_name}
          readOnly
        />

        <label>
          Email <span className="required">*</span>
        </label>

        <input
          name="email"
          value={form.email}
          readOnly
        />

       <div className="row">
  <div className="field">
    <label>
      Department
      <span className="required">*</span>
    </label>

    <select
      name="department"
      value={form.department}
      onChange={handleChange}
    >
      <option value="">
        Select Department
      </option>

      {departments.map((dept) => (
        <option key={dept} value={dept}>
          {dept}
        </option>
      ))}
    </select>
  </div>

  <div className="field">
    <label>
      Semester
      <span className="required">*</span>
    </label>

    <select
      name="semester"
      value={form.semester}
      onChange={handleChange}
    >
      <option value="">
        Select Semester
      </option>

      {semesters.map((sem) => (
        <option key={sem} value={sem}>
          {sem}
        </option>
      ))}
    </select>
  </div>
</div>

        <label>
          Project Title <span className="required">*</span>
        </label>

        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter project title"
        />

        <label>
          Project Description <span className="required">*</span>
        </label>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe your project"
        />

        <label>
          Team Members
        </label>

        <input
          name="team_members"
          value={form.team_members}
          onChange={handleChange}
          placeholder="John, David, Alex"
        />

        <label>
          GitHub Repository
        </label>

        <input
          name="github_link"
          value={form.github_link}
          onChange={handleChange}
          placeholder="https://github.com/..."
        />

        <label>
          Demo Link
        </label>

        <input
          name="demo_link"
          value={form.demo_link}
          onChange={handleChange}
          placeholder="https://demo.com"
        />

        <label>
          Project ZIP (Optional)
        </label>

        <input
          type="file"
          onChange={(e) =>
            setZipFile(
              e.target.files[0]
            )
          }
        />

        <label>
          Presentation File (Optional)
        </label>

        <input
          type="file"
          onChange={(e) =>
            setPresentationFile(
              e.target.files[0]
            )
          }
        />

        <button
          onClick={submitProject}
        >
          Submit Project
        </button>

      </div>
    </div>
  );
}

export default SubmitPage;