import React from "react";
import shape13 from "../../assets/images/shape/shape-13.png";
import shape14 from "../../assets/images/shape/shape-14.png";
import shape15 from "../../assets/images/shape/shape-15.png";

function DownloadHomeTwo({ className }) {
  return (
    <>
      <section
        className={`appie-download-area pt-150 pb-160 mb-90 ${className || ""}`}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-5">
              <div className="appie-download-content">
                <h3
                  className="title"
                  style={{ color: "#334da1", fontSize: "41px" }}
                >
                  Join thousands of traders worldwide and experience a
                  world-class trading environment with Elan Securities LTD.
                </h3>

                <ul>
                  <li>
                    <a className="item-2" href="#">
                      <i className="fab fa-google-play" />
                      <span>Try Free Demo</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="download-shape-1">
          <img src={shape15} alt="" />
        </div>
        <div className="download-shape-2">
          <img src={shape14} alt="" />
        </div>
        <div className="download-shape-3">
          <img src={shape13} alt="" />
        </div>
      </section>
    </>
  );
}

export default DownloadHomeTwo;
