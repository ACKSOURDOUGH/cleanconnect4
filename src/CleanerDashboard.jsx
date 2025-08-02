import { useState, useEffect } from "react";

export default function CleanerDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch('/api/jobs.json')
      .then(res => res.json())
      .then(data => setJobs(data));
  }, []);

  const handleAction = (id, action) => {
    setJobs(jobs.map(job => job.id === id ? { ...job, status: action } : job));
  };

  const earnings = jobs.filter(j => j.status === "completed").length * 100;

  return (
    <div className="min-h-screen p-6 bg-gray-50 text-gray-800">
      <h1 className="text-2xl font-bold mb-4">Cleaner Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2">
          <h2 className="text-xl font-semibold mb-2">New Job Requests</h2>
          {jobs.filter(j => j.status === "pending").length === 0 ? (
            <p className="text-sm text-gray-500">No new requests.</p>
          ) : (
            jobs.filter(j => j.status === "pending").map(job => (
              <div key={job.id} className="bg-white p-4 rounded shadow mb-3">
                <div className="font-medium">{job.address}</div>
                <div className="text-sm text-gray-600">{job.time}</div>
                <div className="mt-2 space-x-2">
                  <button
                    onClick={() => handleAction(job.id, "accepted")}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >Accept</button>
                  <button
                    onClick={() => handleAction(job.id, "declined")}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >Decline</button>
                </div>
              </div>
            ))
          )}

          <h2 className="text-xl font-semibold mt-6 mb-2">Upcoming Jobs</h2>
          {jobs.filter(j => j.status === "accepted").length === 0 ? (
            <p className="text-sm text-gray-500">No upcoming jobs.</p>
          ) : (
            jobs.filter(j => j.status === "accepted").map(job => (
              <div key={job.id} className="bg-green-50 border border-green-300 p-4 rounded mb-3">
                <div className="font-medium">{job.address}</div>
                <div className="text-sm text-gray-700">{job.time}</div>
                <button
                  onClick={() => handleAction(job.id, "completed")}
                  className="mt-2 bg-green-600 text-white px-3 py-1 rounded"
                >Mark Complete</button>
              </div>
            ))
          )}
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Earnings</h2>
          <p className="text-2xl text-green-700 font-bold">${earnings}</p>
          <p className="text-sm text-gray-600 mt-1">(based on $100 per job)</p>
        </div>
      </div>
    </div>
  );
}