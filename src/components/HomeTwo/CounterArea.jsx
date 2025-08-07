import React from "react";
import counterIconOne from "../../assets/images/icon/counter-icon-1.svg";
import counterIconTwo from "../../assets/images/icon/counter-icon-2.svg";
import counterIconThree from "../../assets/images/icon/counter-icon-3.svg";
import counterIconFour from "../../assets/images/icon/counter-icon-4.svg";

function CounterArea({ style }) {
  return (
    <>
      <section
        className="appie-counter-area pt-90 pb-190"
        id="counter"
        style={style}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="appie-section-title">
                <h3 className="appie-title">What Sets Us Apart</h3>
                <p>Elan Securities LTD Features</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div
              className="col-lg-3 col-md-6 wow fadeInUp"
              data-wow-duration="1s"
              data-wow-delay="0.1s"
              style={{ padding: "20px" }}
            >
              <div className="counter-box p-4 bg-white rounded shadow border">
                <div
                  className="icon-circle bg-primary mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                >
                  <img
                    src={counterIconOne}
                    alt="icon"
                    style={{ width: "20px", height: "20px" }}
                  />
                </div>
                <h5 className="font-weight-bold">Advanced Trading Platforms</h5>
                <p className="mb-3">
                  Trade on industry-leading platforms such as MT5, and our
                  custom-built platform, designed for easy navigation and
                  optimal trading performance.
                </p>
                <a href="#" className="text-decoration-none font-weight-bold">
                  Read More <i className="fal fa-arrow-right"></i>
                </a>
              </div>
            </div>
            <div
              className="col-lg-3 col-md-6 wow fadeInUp"
              data-wow-duration="1s"
              data-wow-delay="0.3s"
              style={{ padding: "20px" }}
            >
              <div className="counter-box p-4 bg-white rounded shadow border">
                <div
                  className="icon-circle bg-danger mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                >
                  <img
                    src={counterIconTwo}
                    alt="icon"
                    style={{ width: "20px", height: "20px" }}
                  />
                </div>
                <h5 className="font-weight-bold">24/7 Customer Support</h5>
                <p className="mb-3">
                  Our dedicated support team is available 24/7, offering expert
                  assistance and troubleshooting for any questions or issues you
                  may encounter.
                </p>
                <a href="#" className="text-decoration-none font-weight-bold">
                  Read More <i className="fal fa-arrow-right"></i>
                </a>
              </div>
            </div>
            <div
              className="col-lg-3 col-md-6 mt-4 mt-md-0 wow fadeInUp"
              data-wow-duration="1s"
              data-wow-delay="0.5s"
              style={{ padding: "20px" }}
            >
              <div className="counter-box p-4 bg-white rounded shadow border">
                <div
                  className="icon-circle bg-primary mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                >
                  <img
                    src={counterIconThree}
                    alt="icon"
                    style={{ width: "20px", height: "20px" }}
                  />
                </div>
                <h5 className="font-weight-bold">
                  Low Spreads & Fast Execution
                </h5>
                <p className="mb-3">
                  Benefit from ultra-low spreads and lightning-fast execution
                  speeds, allowing you to trade at competitive prices with no
                  delays.
                </p>
                <a href="#" className="text-decoration-none font-weight-bold">
                  Read More <i className="fal fa-arrow-right"></i>
                </a>
              </div>
            </div>
            <div
              className="col-lg-3 col-md-6 mt-4 mt-md-0 wow fadeInUp"
              data-wow-duration="1s"
              data-wow-delay="0.7s"
              style={{ padding: "20px" }}
            >
              <div className="counter-box p-4 bg-white rounded shadow border">
                <div
                  className="icon-circle bg-warning mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "40px", height: "40px", borderRadius: "50%" }}
                >
                  <img
                    src={counterIconFour}
                    alt="icon"
                    style={{ width: "20px", height: "20px" }}
                  />
                </div>
                <h5 className="font-weight-bold">Multiple Asset Classes</h5>
                <p className="mb-3">
                  Diversify your portfolio by trading across forex, stocks,
                  cryptocurrencies, and commodities, all from a single platform.
                </p>
                <a href="#" className="text-decoration-none font-weight-bold">
                  Read More <i className="fal fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default CounterArea;
