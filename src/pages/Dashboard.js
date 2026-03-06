import React, { useState, useEffect } from "react";
import JobCard from "../components/JobCard";

function Dashboard() {

  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    setJobs(savedJobs);
  }, []);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const deleteJob = (id) => {
    setJobs(jobs.filter(job => job.id !== id));
  };

  const filteredJobs =
    filter === "All"
      ? jobs
      : jobs.filter(job => job.status === filter);

  return (
    <div>
      <h2>Dashboard</h2>

      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Applied</option>
        <option>Interview</option>
        <option>Rejected</option>
      </select>

      {filteredJobs.length === 0 ? (
        <p>No jobs found</p>
      ) : (
        filteredJobs.map(job => (
          <JobCard key={job.id} job={job} deleteJob={deleteJob} />
        ))
      )}
    </div>
  );
}

export default Dashboard;