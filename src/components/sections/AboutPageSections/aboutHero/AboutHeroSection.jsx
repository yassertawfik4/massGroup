import React, { useState } from "react";
import "../../../../styles/aboutheroSection.css";
import underline from "../../../../assets/underline.svg";
import aboutCover from "../../../../assets/Picture1.jpg";

function AboutHeroSection() {
  const faqs = [
    {
      q: "Vision",
      a: "To establish ourselves as a premier leader in the industrial contracting sector, setting benchmarks for quality, safety, and innovation across Egypt and the Gulf region.",
    },
    {
      q: "Mission",
      a: "To provide exceptional services and solutions for industrial projects, from installing new plants to maintaining and upgrading existing ones, ensuring optimal performance and client satisfaction.",
    },
    {
      q: "Values",
      a: "We are committed to client satisfaction, collaboration and teamwork, safety as a lifestyle, and excellence in execution.",
    },
    {
      q: "Industries which company serve",
      a: "We serve a wide range of sectors including cement plants, gold mining, steel manufacturing, recycling plants, and other industrial facilities.",
    },
    {
      q: "Company establishment",
      a: "Mas Group for Industrial Solutions was established in 2019 and has since built a strong reputation in the industrial contracting sector.",
    },
  ];

  const [open, setOpen] = useState(0);

  return (
    <section>
      <div className="aboutImage xl:h-[80vh] lg:h-[80vh] h-[60vh] w-full relative">
        <div className="absolute w-full h-full top-0 bg-[#232323] opacity-[0.6]"></div>

        <div className="relative z-30 pt-48">
          <h2 className="text-center font-bold floatUpAn text-[45px] text-white">
            Who we are..?
          </h2>
        </div>
        <div className="footbg absolute bottom-[-1px] left-0 w-full h-[100px]"></div>
      </div>

      <div className="container mx-auto lg:max-w-6xl max-w-4xl px-4">
        <div className="py-5">
          <div className="flex flex-col justify-center items-center my-12">
            <div className="flex items-center gap-4" data-aos="fade-down">
              <span className="w-10 h-[4px] bg-[var(--color-primary)]"></span>
              <h2 className="sm:text-[40px] text-[35px] md:text-[50px] font-semibold text-center text-[#263640]">
                About Us
                <span className="flex items-center justify-center">
                  <img
                    className="md:w-72 sm:w-52 w-44"
                    src={underline}
                    alt="underline"
                    style={{
                      filter:
                        "brightness(0) saturate(100%) invert(48%) sepia(26%) saturate(1824%) hue-rotate(174deg) brightness(92%) contrast(90%)",
                    }}
                  />
                </span>
              </h2>
              <span className="w-10 h-[4px] bg-[var(--color-primary)]"></span>
            </div>

            <p
              className="text-sm md:w-[730px] text-center text-[#828282] font-medium mt-4 leading-7"
              data-aos="fade-down"
            >
              Mas Group for Industrial Solutions is a leading Egyptian
              contracting company established in 2019. We specialize in the
              construction of new industrial plants, maintenance and upgrades of
              running facilities, fabrication, supply services, and engineering
              solutions. Our commitment to quality, safety, and innovation has
              made us a trusted partner in Egypt and the Gulf region.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-14">
          <div
            className="lg:block flex items-center justify-center"
            data-aos="fade-right"
          >
            <div className="relative w-fit">
              <span className="absolute top-5 left-5 w-full h-full rounded-xl bg-[var(--color-primary)]"></span>
              <img
                className="relative w-full max-h-[400px] rounded-xl z-10 shadow-md"
                src={aboutCover}
                alt="aboutCover"
              />
            </div>
          </div>
          <div className="" data-aos="fade-left">
            <h2 className="text-[40px] font-semibold text-[#263640]">
              Who we are?
            </h2>
            <p className="text-[#828282] py-3 text-[15px] font-medium leading-7">
              Since its establishment, Mas Group has delivered specialized
              contracting solutions to cement plants, gold mining facilities,
              recycling plants, and steel manufacturing industries. We combine
              technical expertise, innovation, and a client-first approach to
              deliver outstanding results.
            </p>
            <p className="text-[#828282] py-3 text-[15px] font-medium leading-7">
              With a strong focus on safety and sustainability, we aim to drive
              efficiency and growth for our clients, while setting new standards
              in industrial contracting across Egypt and the Gulf.
            </p>

            <ul className="space-y-4 mt-6">
              {[
                "Client-Centric Approach",
                "Collaboration & Teamwork",
                "Safety as a Lifestyle",
                "Excellence in Execution",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="text-[var(--color-primary)]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                  <span className="text-[#263640] font-medium text-[14px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-center lg:gap-20 gap-10 my-16">
          {["Our Vision", "Our Mission", "Our Values", "Our Experience", "Commitment"].map(
            (text, i) => (
              <div
                key={i}
                className="relative flex items-center justify-center w-32 h-32 rounded-full bg-white text-[#263640] font-semibold shadow-lg"
                data-aos="fade-down"
                data-aos-delay={i * 200}
              >
                <div className="absolute inset-0 rounded-full border-2 border-[var(--color-primary)]"></div>
                <div
                  className="absolute inset-0 rounded-full p-[2px]"
                  style={{
                    background:
                      "conic-gradient(from 0deg, white 20deg, transparent 120deg, white 200deg, transparent 360deg)",
                    animation: "spinBorder 3s linear infinite",
                  }}
                ></div>
                <div className="absolute inset-[3px] rounded-full bg-white"></div>
                <span className="z-10 text-[13px] text-[#263640]">{text}</span>
              </div>
            )
          )}
        </div>

        <div
          className="container lg:max-w-6xl sm:max-w-4xl py-10 mx-auto"
          data-aos="fade-right"
        >
          <div className="mt-12 space-y-4">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className={`rounded-lg border-2 transition ${
                    isOpen ? "border-[var(--color-primary)]" : "border-gray-100"
                  }`}
                >
                  <button
                    className="flex items-center justify-between w-full md:p-6 p-2"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                  >
                    <span className="font-semibold text-gray-700 md:text-lg text-[12px]">
                      {item.q}
                    </span>
                    <span
                      className={`rounded-full transition grid place-items-center w-8 h-8
                        ${
                          isOpen
                            ? "bg-[var(--color-primary)] text-white"
                            : "bg-gray-200 text-gray-600"
                        }`}
                    >
                      {isOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v12M6 12h12" />
                        </svg>
                      )}
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm text-gray-600">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHeroSection;