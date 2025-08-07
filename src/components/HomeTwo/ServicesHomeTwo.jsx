import React from "react";

function ServicesHomeTwo({ className }) {
  return (
    <>
      <section
        className={`appie-services-2-area pb-100 ${className}`}
        id="service"
      >
        <div className="container">
          <div className="row align-items-end">
            <div className="col-lg-6 col-md-8">
              <div className="appie-section-title">
                <h3 className="appie-title" style={{ width: "180%" }}>
                  Your Gateway to Global Markets – Trade Forex, Stocks, Crypto &
                  Commodities with Ease
                </h3>
                <p>
                  Access top financial markets with tight spreads, high
                  liquidity, and seamless execution. Trade currencies, invest in
                  global stocks, explore cryptocurrencies, and diversify with
                  commodities—all in one secure platform.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-4">
              <div className="appie-section-title text-right">
                <a className="main-btn" href="#">
                  View all Features <i className="fal fa-arrow-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div
                className="appie-single-service-2 mt-30 wow animated fadeInUp"
                data-wow-duration="2000ms"
                data-wow-delay="200ms"
              >
                <div className="icon">
                  <i className="fas fa-bolt" />
                </div>
                <h4 className="title">Forex Trading</h4>
                <p>
                  Trade major, minor, and exotic currency pairs with tight
                  spreads and high liquidity.
                </p>
                <a href="#">
                  Read Mor <i className="fal fa-arrow-right" />
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div
                className="appie-single-service-2 item-2 mt-30 wow animated fadeInUp"
                data-wow-duration="2000ms"
                data-wow-delay="400ms"
              >
                <div className="icon">
                  <i className="fas fa-home" />
                </div>
                <h4 className="title">Stock Trading</h4>
                <p>
                  Access leading stock exchanges and invest in top global
                  companies.
                </p>
                <a href="#">
                  Read Mor <i className="fal fa-arrow-right" />
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div
                className="appie-single-service-2 item-3 mt-30 wow animated fadeInUp"
                data-wow-duration="2000ms"
                data-wow-delay="600ms"
              >
                <div className="icon">
                  <i className="fas fa-link" />
                </div>
                <h4 className="title">Commodities Trading</h4>
                <p>
                  Diversify your portfolio with gold, oil, and other essential
                  commodities.
                </p>
                <a href="#">
                  Read Mor <i className="fal fa-arrow-right" />
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div
                className="appie-single-service-2 item-4 mt-30 wow animated fadeInUp"
                data-wow-duration="2000ms"
                data-wow-delay="200ms"
              >
                <div className="icon">
                  <i className="fas fa-bell" />
                </div>
                <h4 className="title">Cryptocurrency Trading</h4>
                <p>
                  Buy and sell Bitcoin, Ethereum, and other digital assets with
                  ease.
                </p>
                <a href="#">
                  Read Mor <i className="fal fa-arrow-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServicesHomeTwo;
