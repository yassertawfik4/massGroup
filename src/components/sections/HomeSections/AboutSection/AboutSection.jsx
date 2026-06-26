import React, { useEffect } from "react";
import "../../../../styles/aboutSection.css";
import aboutImage from "../../../../assets/about-shap.svg";
import homeImage from "../../../../assets/Picture1.webp";
import "../../../../styles/button.css";
import { Link } from "react-router-dom";
import "aos/dist/aos.css";

import Aos from "aos";
function AboutSection() {
  useEffect(() => {
    Aos.init({
      duration: 700,
      easing: "ease-out",
      offset: 80,
      delay: 0,
    });
  }, []);
  return (
    <section id="about" className="mt-36 overflow-x-hidden">
      <div className="container mx-auto px-3">
        <div className="flex items-center justify-between ">
          <div
            className="flex items-start gap-4  relative"
            data-aos="fade-right"
          >
            <img
              loading="lazy"
              className="absolute z-0"
              src={aboutImage}
              alt="aboutImage"
            />
            {/* الخط العمودي */}
            <div className="w-2 h-[200px] bg-[#779696] sm:mt-5 mt-3"></div>

            <h2 className="lg:text-[53px] md:text-[35px] sm:text-[30px] text-[18px] font-bold uppercase sm:leading-20 leading-14 text-[var(--color-dark)]">
              Leading global <br /> builder and <br /> developer
            </h2>
          </div>
          <div className="flex flex-col items-end relative">
            <div
              className="flex items-end space-x-4 relative"
              data-aos="fade-left"
            >
              <span className="lg:text-[200px] md:text-[160px] sm:text-[120px] text-[70px] font-semibold outlined-text">
                0
              </span>
              <span className="lg:text-[200px] md:text-[160px] sm:text-[120px] text-[70px] font-semibold text-[var(--color-primary)]">
                6
              </span>
              <span className="lg:text-[200px] md:text-[160px] sm:text-[120px] text-[70px] font-semibold outlined-text">
                +
              </span>
              <span className="absolute lg:bottom-6 md:-bottom-4 sm:-bottom-7 -bottom-10 left-1/2 -translate-x-1/2 w-full text-center lg:text-2xl md:text-xl sm:text-lg text-sm font-medium text-[#333] opacity-40 ">
                YEARS OF VISION & INNOVATION
              </span>
            </div>
          </div>
        </div>
        <div className="flex lg:flex-row flex-col justify-between items-center my-20">
          <div className="md:w-[700px] sm:w-[500px] w-full my-14 flex flex-col justify-center lg:justify-start items-center lg:items-start">
            <h3
              data-aos="fade-down"
              className="md:text-3xl sm:text-2xl text-xl font-semibold lg:text-start text-center text-[var(--color-dark)] uppercase"
            >
              Building Industrial Excellence Since 2019
            </h3>
            <p
              data-aos="fade-up"
              className="my-4 text-[#828282] sm:text-[15px] text-[13px] font-medium leading-8 lg:max-w-[600px] lg:text-start text-center"
            >
              Mas Group for Industrial Solutions is a leading Egyptian
              contracting company founded in 2019. We specialize in{" "}
              <strong>
                construction of new industrial plants, maintenance and upgrades
                of running facilities, fabrication, and engineering services
              </strong>
              .
              <br />
              <br />
              Over the years, MAS has expanded its operations to serve a wide
              range of industrial plants, including cement production
              facilities, gold mining plants, recycling plants, steel
              manufacturing plants, and various other industries. Our commitment
              to quality, safety, and client satisfaction has positioned us as a
              trusted partner in the industrial contracting sector...
            </p>
            <div className="" data-aos="fade-up">
              <Link
                to={"/about"}
                className="inline-block font-medium text-sm
              py-3 px-14
              text-[var(--color-primary)] border border-[var(--color-primary)]
              shadow-[3px_3px_0_var(--color-primary)]
              transition ease-in-out duration-300
              rounded-[4px]
              hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] hover:shadow-none
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/50"
              >
                More About Us
              </Link>
            </div>
          </div>

          <div
            data-aos="fade-left"
            className="relative flex items-center justify-center h-fit lg:block mt-10 "
          >
            <img className="w-[700px] rounded-[10px]" src={homeImage} alt="" width={780} height={580} />
            <div className="absolute -top-3 sm:block hidden sm:w-20 sm:h-20 w-14 h-14 bg-white rounded-r-[14px] rounded-b-[10px] -left-1 md:-left-1 lg:-left-2"></div>
            <div className="absolute -bottom-2 sm:block hidden sm:w-20 sm:h-20 w-14 h-14 bg-white rounded-l-[14px] rounded-b-[10px] -right-0  md:right-0 lg:right-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
