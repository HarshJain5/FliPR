import React, { useState } from "react";
import api from "../api";

const AddClient = () => {
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [desc, setDesc] = useState("");
  const [img, setImg] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!name || !designation || !desc || !img){
      setMessage("All fields are required!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("designation", designation);
    formData.append("desc", desc);
    formData.append("img", img);

    try{
      await api.post("/ad/addclient", formData, {
        headers: {"Content-Type": "multipart/form-data"}
      });
      setMessage("Client added successfully!");
      setName(""); setDesignation(""); setDesc(""); setImg(null);
    }catch(err){
      console.error(err);
      setMessage("Error adding client");
    }
  };

  return (
    <div className="container my-4">
      <h4>Add New Client</h4>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="mb-2">
          <label>Name</label>
          <input type="text" className="form-control" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div className="mb-2">
          <label>Designation</label>
          <input type="text" className="form-control" value={designation} onChange={e=>setDesignation(e.target.value)} />
        </div>
        <div className="mb-2">
          <label>Description</label>
          <input type="text" className="form-control" value={desc} onChange={e=>setDesc(e.target.value)} />
        </div>
        <div className="mb-2">
          <label>Image</label>
          <input type="file" className="form-control" onChange={e=>setImg(e.target.files[0])} />
        </div>
        <button type="submit" className="btn btn-success mt-2 form-control">Add</button>
      </form>
    </div>
  );
};

export default AddClient;
