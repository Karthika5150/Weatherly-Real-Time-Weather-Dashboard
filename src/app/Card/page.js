import React from "react";

const CardImgs = () => {
  return (
    <>
      <section className="section-card">
        <div className="container">
          <div className="card-contain">
            <div className="card card1">
              <div>
                <h2>Online store</h2>
                <p>
                  Sell anything. Upload your content and leave the hosting,
                  checkout, and delivery to us.
                </p>
                <div>
                    <img src='./assets/img1.png' alt='img' className="img1"/>
                </div>
              </div>
            </div>
            <div>2</div>
            <div>3</div>
          </div>
        </div>
      </section>
      <section className="round-section">
        <div className="sections"></div>
      </section>
    </>
  );
};

export default CardImgs;
