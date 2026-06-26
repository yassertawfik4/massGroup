import React from "react";
import "../../../../styles/borderSpinAnimation.css";
import { Link } from "react-router-dom";
import underline from "../../../../assets/underline.svg";
import serviceOne from "../../../../assets/Picture2.webp";
import serviceTwo from "../../../../assets/Picture3.webp";
import serviceThree from "../../../../assets/Picture4.webp";
import serviceFour from "../../../../assets/Picture1.webp";

function OurServices() {
  const boxes = [
    {
      title: "Construction of New Industrial Plants (Greenfield)",
      desc: "Complete solutions for establishing new industrial plants, including installation of mechanical equipment, ducts, piping, steel structures, civil works, electrical, instrumentation, painting, insulation, and full project management.",
      img: serviceOne,
    },
    {
      title: "Maintenance & Upgrades (Brownfield)",
      desc: "Comprehensive maintenance services for running plants: repair, overhaul, and replacement of industrial machinery and equipment with a focus on efficiency, safety, and extending equipment lifespan.",
      img: serviceTwo,
    },
    {
      title: "Fabrication & Supply",
      desc: "Fabrication of ducts, piping, mechanical equipment, and steel structures. Procurement and supply of industrial items through a trusted vendor network, ensuring quality and compliance with project specifications.",
      img: serviceThree,
    },
    {
      title: "Engineering & Miscellaneous Services",
      desc: "Reverse engineering, design of new equipment, civil and steel structures, construction engineering studies, consulting, and technical support for industrial projects across Egypt and the Gulf region.",
      img: serviceFour,
    },
  ];

  return (
    <section id="services" className="my-10">
      <div className="container mx-auto px-3">
        <div className="flex flex-col justify-center items-center my-12">
          <div className="flex items-center gap-4" data-aos="fade-down">
            <span className="w-10 h-[4px] bg-[var(--color-primary)]"></span>
            <h2 className="sm:text-[40px] text-[35px] md:text-[50px] font-semibold text-center text-[var(--color-dark)]">
              Our Services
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
            className="text-sm md:w-[730px] text-center text-[#828282] font-medium mt-4"
            data-aos="fade-down"
          >
            Mas Group for Industrial Solutions provides comprehensive
            contracting services in the industrial sector, from building new
            plants to maintaining, upgrading, and engineering existing
            facilities with a strong commitment to safety, quality, and client
            satisfaction.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-12 items-stretch">
          {boxes.map((box, index) => (
            <div
              key={index}
              className="border-animated h-full"
              data-aos="fade-down"
            >
              <div className="content h-full shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
                <div className="border border-[#dee2e6] p-2">
                  <img
                    loading="lazy"
                    src={box.img}
                    alt={box.title}
                    className="w-full h-60 object-cover"
                  />
                </div>
                <h3 className="sm:text-xl text-[17px] my-3 font-semibold mb-3 text-[#263640]">
                  {box.title}
                </h3>
                <p className="sm:text-sm text-[12px] text-[#828282] leading-relaxed line-clamp-4">
                  {box.desc}
                </p>
                <div className="mt-auto"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center" data-aos="fade-down">
          <Link
            to={"/services"}
            className="inline-block font-medium text-sm
              py-3 px-14
              text-[var(--color-primary)] border border-[var(--color-primary)]
              shadow-[3px_3px_0_var(--color-primary)]
              transition ease-in-out duration-300
              rounded-[4px]
              hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] hover:shadow-none
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/50"
          >
            More Services
          </Link>
        </div>
      </div>
    </section>
  );
}

export default OurServices;
