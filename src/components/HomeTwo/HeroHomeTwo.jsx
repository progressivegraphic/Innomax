import React from "react";
import heroMan from "../../assets/images/hero-mans.png";
import heroThumb from "../../assets/images/hero-thumb-3.png";
import shapeTen from "../../assets/images/shape/shape-10.png";
import shapeEleven from "../../assets/images/shape/shape-11.png";
import shapeTwelve from "../../assets/images/shape/shape-12.png";
import shapeNine from "../../assets/images/shape/shape-9.png";

function HeroHomeTwo() {
  return (
    <>
      <section className="appie-hero-area-2 mb-90">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="appie-hero-content-2">
                <span>Trade Smarter, Invest Better</span>
                <h1 className="appie-title">
                  the Future of Trading <span>Starts Here!</span>
                </h1>
                <p>
                  Experience cutting-edge technology, low spreads, and expert
                  support for seamless forex trading in Thailand, along with
                  stocks, crypto, and commodities.
                </p>
                <form
                  action="#"
                  className="d-flex align-items-center"
                  style={{ gap: "10px" }}
                >
                  <div
                    className="input-box"
                    style={{
                      flex: 1,
                      marginBottom: 0,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <input
                      type="text"
                      placeholder="info@appie.com"
                      style={{ height: "45px", borderRadius: "30px 0 0 30px" }}
                    />
                    <i className="fal fa-envelope" />
                    <button
                      type="button"
                      style={{
                        height: "45px",
                        borderRadius: "0 30px 30px 0",
                        border: "none",
                        backgroundColor: "#007bff",
                        color: "#fff",
                        padding: "0 15px",
                        cursor: "pointer",
                      }}
                    >
                      <i className="fal fa-arrow-right" />
                    </button>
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
                      top: "0",
                    }}
                  >
                    Read More
                  </a>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div
          className="appie-hero-thumb-3 wow animated fadeInRight"
          data-wow-duration="2000ms"
          data-wow-delay="400ms"
        >
          <img src={heroThumb} alt="" />
        </div>
        <div className="hero-shape-1">
          <img src={shapeNine} alt="" />
        </div>
        <div className="hero-shape-2">
          <img src={shapeTen} alt="" />
        </div>
        <div className="hero-shape-3">
          <img src={shapeEleven} alt="" />
        </div>
        <div className="hero-shape-4">
          <img src={shapeTwelve} alt="" />
        </div>
      </section>
    </>
  );
}

export default HeroHomeTwo;
