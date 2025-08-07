import React from "react";
import featureThumb from "../../assets/images/features-thumb-2.png";
import shape13 from "../../assets/images/shape/shape-13.png";
import shape14 from "../../assets/images/shape/shape-14.png";
import shape15 from "../../assets/images/shape/shape-15.png";

function FeaturesHomeTwo() {
  return (
    <>
      <section className="appie-features-area-2 pt-90 pb-100" id="features">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="appie-section-title appie-section-title-2 text-center">
                <h3 className="appie-title">
                  Why Trade with
                  <br />
                  Elan Securities LTD?
                </h3>
                <p>
                  Get exclusive access to webinars, trading strategies, and
                  expert analysis.
                </p>
              </div>
            </div>
          </div>
          <div className="row mt-30 align-items-center">
            <div className="col-lg-6">
              <div className="appie-features-boxes">
                <div className="appie-features-box-item">
                  <h4 className="title">State-Of-The-Art Trading Platforms</h4>
                  <p>
                    Trade with confidence in a fully compliant and secure
                    environment.
                  </p>
                </div>
                <div className="appie-features-box-item item-2">
                  <h4 className="title">Market Insights & Education</h4>
                  <p>
                    Get exclusive access to webinars, trading strategies, and
                    expert analysis.
                  </p>
                </div>
                <div className="appie-features-box-item item-3">
                  <h4 className="title">State-of-the-Art Trading Platforms</h4>
                  <p>
                    Trade with MT5, and our custom-built platform for seamless
                    execution.
                  </p>
                </div>
                <div className="appie-features-box-item item-3">
                  <h4 className="title">Ultra-Low Spreads & Fast Execution</h4>
                  <p>
                    Benefit from competitive pricing and market-leading speeds.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="appie-features-thumb wow animated fadeInRight"
                data-wow-duration="2000ms"
                data-wow-delay="200ms"
              >
                <img src={featureThumb} alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="features-shape-1">
          <img src={shape15} alt="" />
        </div>
        <div className="features-shape-2">
          <img src={shape14} alt="" />
        </div>
        <div className="features-shape-3">
          <img src={shape13} alt="" />
        </div>
      </section>
    </>
  );
}

export default FeaturesHomeTwo;
