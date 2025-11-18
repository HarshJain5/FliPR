import React, { useState, useEffect } from "react";
import api from "../api"; // Axios instance

const ProjectManagement = () => {
  const [projectData, setProjectData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all projects from backend
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await api.get("/ad/project");
      setProjectData(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching projects:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Toggle status (Publish/Unpublish)
  const toggleStatus = async (id, currentStatus) => {
    try {
      await api.patch(`/ad/projectstatusupdate/${id}/${currentStatus}`);
      fetchProjects(); // refresh table
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  // Delete project
  const deleteProject = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await api.delete(`/ad/projectdelete/${id}`);
        fetchProjects(); // refresh table
      } catch (err) {
        console.error("Error deleting project:", err);
      }
    }
  };

  if (loading) {
    return <div className="text-center my-5">Loading Projects...</div>;
  }

  return (
    <section id="mid">
      <div className="container">
        <div className="row">
          <div className="col">
            <h2 className="mb-4">Project Management</h2>

            <a href="/ad/addproject">
              <button className="btn btn-dark form-control mb-3">
                Add New Project Here!!
              </button>
            </a>

            <table className="table table-hover">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Status</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Posted Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {projectData.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center">
                      No projects found.
                    </td>
                  </tr>
                ) : (
                  projectData.map((val, index) => (
                    <tr key={val._id}>
                      <td>{index + 1}</td>

                      <td>
                        <button
                          className={`btn ${
                            val.status === "published" ? "btn-success" : "btn-warning"
                          } btn-sm`}
                          onClick={() => toggleStatus(val._id, val.status)}
                        >
                          {val.status}
                        </button>
                      </td>

                      <td>
                        <img
                          src={`${process.env.REACT_APP_API_URL}/download/${val.img}`}
                          alt={val.name}
                          style={{ width: "80px", height: "80px", objectFit: "cover" }}
                        />
                      </td>

                      <td>{val.name}</td>
                      <td>{val.desc}</td>
                      <td>{new Date(val.createDate).toLocaleDateString()}</td>

                      <td>
                        <a href={`/ad/projectupdate/${val._id}`} className="me-2">
                          <i className="bi bi-pencil-fill"></i>
                        </a>
                        <button
                          className="btn btn-link p-0"
                          onClick={() => deleteProject(val._id)}
                        >
                          <i className="bi bi-trash3 text-danger"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectManagement;