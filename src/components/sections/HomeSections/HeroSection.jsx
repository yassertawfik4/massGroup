import "../../../styles/word_animation.css";
import "../../../styles/heroSection.css";
import { Link } from "react-router-dom";
import "aos/dist/aos.css";
function HeroSection() {
  return (
    <section id="hero" className="relative heroSection ">
      <div className="w-full h-full bg-black opacity-20 absolute"></div>
      <div className="bg-slide bg1"></div>
      <div className="bg-slide bg2"></div>
      <div className="bg-slide bg3"></div>
      <div className="container mx-auto px-3">
        {/* hero section */}
        <div className="relative z-30 flex flex-col items-start justify-center h-screen gap-8">
          <h2
            className="md:text-[55px] sm:text-[45px] text-[50px] font-bold flex flex-col text-white "
            data-aos="fade-up"
          >
            <span className="flex flex-col sm:flex-row sm:items-center sm:gap-2 ">
              BUILT ON
              <span className="automotion-section *:text-[var(--color-primary)]">
                <span className="message  ">TRUST</span>
                <span className="message">EXCELLENCE</span>
                <span className="message">QUALITY</span>
                <span className="message">INNOVATION</span>
              </span>
            </span>
            SINCE 2019
          </h2>
          <div className="relative z-30">
            <Link
              data-aos="fade-right"
              to={"/Projects"}
              className="bg-[var(--color-primary)] text-white px-4 py-3 rounded-md text-[14px] cursor-pointer 
                     font-medium border-2 border-[var(--color-primary)] 
                     transition-all duration-300 flex items-center gap-2 "
            >
              Explore Our Projects
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-5 "
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
      <div className="footbg absolute bottom-[-1px] left-0 w-full h-[100px]"></div>
    </section>
  );
}

export default HeroSection;
