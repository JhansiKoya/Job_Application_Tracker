import React from "react";
import { Link } from "react-router-dom";

function JobCard({ job, deleteJob }) {
  return (
    <div className="card">

      <h3>{job.company}</h3>
      <p>{job.role}</p>
      <p><b>Status:</b> {job.status}</p>

      <div className="card-buttons">

        <Link to={`/job/${job.id}`} className="view-btn">
          View
        </Link>

        <Link to={`/edit/${job.id}`} className="edit-btn">
          Edit
        </Link>

        <button
          className="delete-btn"
          onClick={() => deleteJob(job.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default JobCard;