import React from "react";

function InterviewSchedule() {

  const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

  const interviews = jobs.filter(
    job => job.status === "Interview"
  );

  return (
    <div>
      <h2>Interview Schedule</h2>

      {interviews.length === 0 ? (
        <p>No interviews scheduled</p>
      ) : (
        interviews.map(job => (
          <div key={job.id}>
            <p>{job.company} - {job.role}</p>
          </div>
        ))
      )}

    </div>
  );
}

export default InterviewSchedule;