import React, { useEffect, useState } from "react";
import api from "../api";

const NewsletterManagement = () => {
  const [subscribers, setSubscribers] = useState([]);

  const fetchSubscribers = async () => {
    try {
      const res = await api.get("/ad/subscribe");
      setSubscribers(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  return (
    <div className="container my-4">
      <h4>All Newsletter Subscribers</h4>
      <table className="table table-hover">
        <thead>
          <tr>
            <th>#</th>
            <th>Email</th>
            <th>Subscribed Date</th>
          </tr>
        </thead>
        <tbody>
          {subscribers.map((s, i) => (
            <tr key={s._id}>
              <td>{i + 1}</td>
              <td>{s.email}</td>
              <td>{new Date(s.subscribedDate).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default NewsletterManagement;
