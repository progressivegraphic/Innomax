import React from "react";
import aboutThumb from "../../assets/images/about-thumb.png";

function AboutHomeTwo() {
  return (
    <>
      <section id="about-hometwo" className="appie-about-area mb-100">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div
                className="appie-about-box wow animated fadeInUp"
                data-wow-duration="2000ms"
                data-wow-delay="200ms"
              >
                <div className="row">
                  <div className="col-lg-6">
                    <div className="about-thumb">
                      <img src={aboutThumb} alt="" />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="appie-about-content">
                      <span>Your Trusted Partner in Global Trading.</span>
                      <h3 className="title">Welcome to Elan Securities LTD</h3>
                      <p>Your Trusted Partner in Global Trading.</p>
                      <p>
                        At Elan Securities LTD, we provide traders with
                        unparalleled access to global financial markets,
                        offering a secure and efficient trading experience.
                        Whether you’re trading forex, stocks, cryptocurrencies,
                        or commodities, our advanced technology and expert
                        support ensure that you stay ahead in the world of
                        trading.
                      </p>
                    </div>
                    <a
                      className="main-btn"
                      href="#about-hometwo"
                      style={{
                        whiteSpace: "nowrap",
                        height: "45px",
                        lineHeight: "45px",
                        padding: "0 20px",
                        position: "relative",
                        top: "20px",
                      }}
                    >
                      Read More
                    </a>
                    {/* <div className="row">
                      <div className="col-md-6">
                        <div className="appie-about-service mt-30">
                          <div className="icon">
                            <i className="fal fa-check" />
                          </div>
                          <h4 className="title">Carefully designed</h4>
                          <p>Mucker plastered bugger all mate morish are.</p>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="appie-about-service mt-30">
                          <div className="icon">
                            <i className="fal fa-check" />
                          </div>
                          <h4 className="title">Choose a App</h4>
                          <p>Mucker plastered bugger all mate morish are.</p>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutHomeTwo;
