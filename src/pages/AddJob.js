import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddJob() {

  const navigate = useNavigate();
  const { id } = useParams();   // used for edit

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  // Load job when editing
  useEffect(() => {

    if(id){
      const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

      const job = jobs.find(j => j.id === Number(id));

      if(job){
        setCompany(job.company);
        setRole(job.role);
        setStatus(job.status);
      }
    }

  }, [id]);

  const handleSubmit = (e) => {

    e.preventDefault();

    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    if(id){
      // UPDATE JOB
      const updatedJobs = jobs.map(job =>
        job.id === Number(id)
          ? { ...job, company, role, status }
          : job
      );

      localStorage.setItem("jobs", JSON.stringify(updatedJobs));

    } else {
      // ADD JOB
      const newJob = {
        id: Date.now(),
        company,
        role,
        status
      };

      const updatedJobs = [...jobs, newJob];

      localStorage.setItem("jobs", JSON.stringify(updatedJobs));
    }

    navigate("/");
  };

  return (
    <div className="container">

      <h2>{id ? "Edit Job" : "Add Job"}</h2>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Rejected</option>
        </select>

        <button type="submit">
          {id ? "Update Job" : "Add Job"}
        </button>

      </form>

    </div>
  );
}

export default AddJob;