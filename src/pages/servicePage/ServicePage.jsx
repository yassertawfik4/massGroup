import React from "react";
import underline from "../../assets/underline.svg";
import "../../styles/servicepageAnimation.css";
import serviceOne from "../../assets/Picture1.jpg";
import serviceTwo from "../../assets/Picture2.jpg";
import serviceThree from "../../assets/Picture3.jpg";
import serviceFour from "../../assets/Picture4.jpg";
import serviceFive from "../../assets/servicceOne.jpg";
import { Link } from "react-router-dom";

function ServicePage() {
  const services = [
    {
      title: "Construction of New Industrial Plants (Greenfield)",
      desc: "Complete contracting solutions for establishing new industrial plants, including installation of mechanical equipment, piping, ducts, steel structures, civil works, electrical and instrumentation systems, painting, insulation, and full project management.",
      img: serviceOne,
    },
    {
      title: "Maintenance & Upgrades (Brownfield)",
      desc: "Comprehensive maintenance and upgrade services for operating plants: repair, overhaul, and replacement of industrial machinery and equipment with a focus on safety, efficiency, and extending the service life of assets.",
      img: serviceTwo,
    },
    {
      title: "Fabrication & Supply Services",
      desc: "Fabrication of ducts, piping, mechanical equipment, and steel structures, alongside the procurement and supply of industrial items through a trusted vendor network, ensuring quality and compliance with project specifications.",
      img: serviceThree,
    },
    {
      title: "Engineering & Technical Services",
      desc: "Reverse engineering, design of new equipment, structural and construction engineering studies, as well as consulting and technical support tailored for industrial projects across Egypt and the Gulf region.",
      img: serviceFour,
    },
    {
      title: "Specialized Industrial Solutions",
      desc: "Vendor surveillance, rope access inspection, tank integrity programs, advanced technical studies, and other specialized services that meet international standards.",
      img: serviceFive,
    },
  ];

  return (
    <section id="servicePage" className="my-20 min-h-screen">
      {/* Hero Section */}
      <div className="servicePageImage xl:h-[80vh] lg:h-[70vh] h-[60vh] w-full relative">
        <div className="absolute w-full h-full top-0 bg-[#232323] opacity-[0.6]"></div>
        <div className="relative z-30 pt-48">
          <h2 className="text-center font-bold floatUpAn text-[45px] text-white">
            Our Services
          </h2>
        </div>
        <div className="footbg absolute bottom-[-1px] left-0 w-full h-[100px]"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-3 mt-20">
        <div className="text-center">
          <span
            className="text-[14px] mb-2 inline-block uppercase font-semibold tracking-[1px]"
            style={{
              background:
                "linear-gradient(270deg, #263640, #263640cc, var(--color-primary), var(--color-primary))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            data-aos="fade-down"
          >
            Driving industrial growth with innovation, safety, and quality
          </span>
        </div>

        {/* Title */}
        <div
          className="flex justify-center items-center gap-4 mt-10"
          data-aos="fade-down"
        >
          <span className="w-10 h-[4px] bg-[var(--color-primary)]"></span>
          <h2 className="sm:text-[40px] text-[35px] md:text-[50px] font-semibold text-center text-[#263640]">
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

        {/* Service Cards */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
          data-aos="fade-down"
        >
          {services.map((service, i) => (
            <div
              key={i}
              className="relative rounded-lg shadow-lg p-6 
                 hover:shadow-2xl hover:-translate-y-2 
                 transition-all duration-500 ease-in-out"
            >
              <div className="border border-[#dee2e6] p-2">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-64 object-cover "
                />
              </div>
              <div className="py-3">
                <h3 className="sm:text-xl text-[17px] font-bold text-[#263640] mb-2">
                  {service.title}
                </h3>
                <p className="text-[#828282] sm:text-sm text-[12px] leading-relaxed font-medium">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="flex justify-center mt-16">
          <Link
            to="/contact"
            className="inline-block font-medium text-sm
              py-3 px-14
              text-[var(--color-primary)] border border-[var(--color-primary)]
              shadow-[3px_3px_0_var(--color-primary)]
              transition ease-in-out duration-300
              rounded-[4px]
              hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] hover:shadow-none
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/50"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ServicePage;
