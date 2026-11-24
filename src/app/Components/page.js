import React from "react";

const Sidebar = () => {
  return (
    <>
      <div>
        <div className="sidebar-content">
          <div className="side-div1">
            <div className="side-div1-logo">
              <div className="logo-div">
                <img src="/assets/logo.png" className="img-fluid" alt="img" />
              </div>
              <p className="logo-name">SkySense</p>
            </div>
          </div>
          <div className="side-div2">
            <div className="navicon-div">
              <img
                src="/assets/navicon1.png"
                alt="img"
                className="img-fluid"
              />
            </div>
            <div className="navicon-div">
              <img
                src="/assets/navicon2.png"
                alt="img"
                className="img-fluid"
              />
            </div>
            <div className="navicon-div">
              <img
                src="/assets/navicon3.png"
                alt="img"
                className="img-fluid"
              />
            </div>
            <div className="navicon-div">
              <img
                src="/assets/navicon4.png"
                alt="img"
                className="img-fluid"
              />
            </div>
            <div className="navicon-div">
              <img
                src="/assets/navicon5.png"
                alt="img"
                className="img-fluid"
              />
            </div>
          </div>
          <div className="side-div3">
            <div className="navicon-div">
              <img
                src="/assets/navicon6.png"
                alt="img"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
