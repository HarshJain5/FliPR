import React from "react";

const Dashboard = () => {
  return (
    <>

      <section id="mid">
        <div className="container">
          <div className="row">

            <div className="col">
              <h2 className="text-center my-2">Dashboard</h2>

              <div className="card bg-primary" style={{ width: "30rem" }}>
                <div className="card-body text-white">
                  <h5 className="card-title">Welcome Admin</h5>
                  <p className="card-text">Your dashboard overview will appear here.</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default Dashboard;
