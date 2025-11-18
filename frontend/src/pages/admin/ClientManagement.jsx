import React, { useEffect, useState } from "react";
import api from "../api";

const ClientManagement = () => {
  const [clients, setClients] = useState([]);
  const [counts, setCounts] = useState({ tstatus:0, tpublished:0, tunpublished:0 });

  const fetchClients = async () => {
    try {
      const res = await api.get("/ad/client"); // backend route
      setClients(res.data.data);
      setCounts({ 
        tstatus: res.data.tstatus, 
        tpublished: res.data.tpublished, 
        tunpublished: res.data.tunpublished 
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // Toggle publish/unpublish
  const toggleStatus = async (id, currentStatus) => {
    try {
      const res = await api.patch(`/ad/client/status/${id}/${currentStatus}`);
      console.log(res.data); // debugging
      fetchClients(); // refresh data after update
    } catch (err) {
      console.error(err);
      alert(err.response?.data.message || "Error updating status");
    }
  };

  const deleteClient = async (id) => {
    if(window.confirm("Are you sure you want to delete this client?")){
      try{
        await api.delete(`/ad/client/delete/${id}`);
        fetchClients();
      }catch(err){ console.error(err) }
    }
  };

  return (
    <div className="container my-4">
      <h2>Client Management</h2>
      <table className="table table-bordered mb-3">
        <tbody>
          <tr>
            <td>Total: {counts.tstatus}</td>
            <td>Published: {counts.tpublished}</td>
            <td>Unpublished: {counts.tunpublished}</td>
          </tr>
        </tbody>
      </table>

      <a href="/ad/addclient">
        <button className="btn btn-dark mb-3">Add New Client</button>
      </a>

      <table className="table table-hover">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Status</th>
            <th>Image</th>
            <th>Name</th>
            <th>Designation</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((c, i) => (
            <tr key={c._id}>
              <td>{i+1}</td>
              <td>
                <button
                  className={`btn btn-sm ${c.status==='published'?'btn-success':'btn-warning'}`}
                  onClick={() => toggleStatus(c._id, c.status)}
                >
                  {c.status}
                </button>
              </td>
              <td>
                <img 
                  src={`${process.env.REACT_APP_API_URL}/download/${c.img}`} 
                  alt={c.name} 
                  style={{width:'70px', height:'70px', objectFit:'cover', borderRadius:'50%'}}
                />
              </td>
              <td>{c.name}</td>
              <td>{c.designation}</td>
              <td>{c.desc}</td>
              <td>
                <button 
                  className="btn btn-link text-danger p-0"
                  onClick={() => deleteClient(c._id)}
                >
                  <i className="bi bi-trash3"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientManagement;
