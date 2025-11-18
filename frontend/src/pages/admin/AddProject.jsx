import React, { useState } from "react";
import api from "../api"; // Axios instance

const AddProject = () => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [img, setImg] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !desc || !img) {
      setMessage("All fields are required!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("desc", desc);
    formData.append("img", img);

    try {
      const res = await api.post("/ad/addproject", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setMessage("Project added successfully!");
      setName("");
      setDesc("");
      setImg(null);
    } catch (err) {
      console.error(err);
      setMessage("Error adding project. Try again.");
    }
  };

  return (
    <section id="mid" className="container my-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h4>Add New Project</h4>
          {message && <p>{message}</p>}
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="mb-2">
              <label>Project Image</label>
              <input
                type="file"
                className="form-control"
                onChange={(e) => setImg(e.target.files[0])}
              />
            </div>

            <div className="mb-2">
              <label>Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="mb-2">
              <label>Description</label>
              <input
                type="text"
                className="form-control"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-warning form-control mt-2">
              Add New
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddProject;
