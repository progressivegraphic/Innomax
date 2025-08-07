import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import testmonialUser from "../../assets/images/testimonial-user-1.png";

function TestimonialHomeTwo() {
  const sliderRef = useRef();
  const sliderNext = () => {
    sliderRef.current.slickNext();
  };
  const sliderPrev = () => {
    sliderRef.current.slickPrev();
  };
  const settings = {
    autoplay: true,
    arrows: false,
    dots: false,
  };
  return (
    <>
      <section className="appie-testimonial-2-area mb-90" id="testimonial">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="appie-testimonial-2-box">
                <div
                  className="appie-testimonial-slider-2"
                  style={{ position: "relative" }}
                >
                  <span
                    onClick={sliderPrev}
                    className="prev slick-arrow"
                    style={{ display: "block" }}
                  >
                    <i className="fal fa-arrow-left" />
                  </span>
                  <Slider ref={sliderRef} {...settings}>
                    <div className="appie-testimonial-slider-2-item">
                      <div className="item">
                        <div className="thumb">
                          <img src={testmonialUser} alt="" />
                          <ul>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                          </ul>
                          <span>(4.7) review</span>
                        </div>
                        <div className="content">
                          <p>
                            Elan Securities LTD has completely transformed my
                            trading experience. The platform is intuitive, the
                            execution is fast, and the support team is always
                            available. Highly recommended!
                          </p>
                          <div className="author-info">
                            <h5 className="title">James R.</h5>
                            <span>Professional Trader</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="appie-testimonial-slider-2-item">
                      <div className="item">
                        <div className="thumb">
                          <img src={testmonialUser} alt="" />
                          <ul>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                          </ul>
                          <span>(4.7) review</span>
                        </div>
                        <div className="content">
                          <p>
                            I've tried multiple trading platforms, but Elan
                            Securities LTD stands out for its transparency and
                            low spreads. I feel secure knowing my investments
                            are in good hands.
                          </p>
                          <div className="author-info">
                            <h5 className="title">Sophia M.</h5>
                            <span>Investor</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="appie-testimonial-slider-2-item">
                      <div className="item">
                        <div className="thumb">
                          <img src={testmonialUser} alt="" />
                          <ul>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                            <li>
                              <i className="fas fa-star" />
                            </li>
                          </ul>
                          <span>(4.7) review</span>
                        </div>
                        <div className="content">
                          <p>
                            As a beginner, I was worried about getting into
                            trading, but Elan Securities LTD made it easy with
                            their educational resources and expert guidance.
                            Now, I trade confidently!
                          </p>
                          <div className="author-info">
                            <h5 className="title">Daniel W.</h5>
                            <span>New Trader</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Slider>
                  <span
                    onClick={sliderNext}
                    className="next slick-arrow"
                    style={{ display: "block" }}
                  >
                    <i className="fal fa-arrow-right" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TestimonialHomeTwo;
