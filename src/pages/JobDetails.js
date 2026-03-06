import React from "react";
import { useParams } from "react-router-dom";

function JobDetails() {

  const { id } = useParams();

  const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

  const job = jobs.find(j => j.id === Number(id));

  if (!job) {
    return <p>Job not found</p>;
  }

  return (
    <div>
      <h2>Job Details</h2>

      <p>Company: {job.company}</p>
      <p>Role: {job.role}</p>
      <p>Status: {job.status}</p>

    </div>
  );
}

export default JobDetails;