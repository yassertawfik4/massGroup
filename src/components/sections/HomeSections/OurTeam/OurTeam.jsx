import React from "react";
import underline from "../../../../assets/underline.svg";
import person from "../../../../assets/sas.webp";
import { Link } from "react-router-dom";

function OurTeam() {
  const teams = [
    {
      img: person,
      name: "Prof. Dr. John Carter",
      role: "Chairman",
      points: [
        "Professor of Civil and Structural Engineering",
        "Established projects in USA & UAE",
        "Expert in construction management & safety",
        "Leading authority in infrastructure development",
      ],
    },
    {
      img: person,
      name: "Dr. Emily Johnson",
      role: "Technical Director",
      points: [
        "Specialist in NDT and welding inspection",
        "Managed large-scale energy projects",
        "Author of 10+ engineering research papers",
        "Certified international NDT trainer",
      ],
    },
    {
      img: person,
      name: "Eng. Michael Brown",
      role: "Senior Consultant",
      points: [
        "Expert in pipeline welding inspection",
        "20+ years of industrial field experience",
        "Consultant for oil & gas projects",
        "Trainer in advanced material testing",
      ],
    },
    {
      img: person,
      name: "Eng. Michael Brown",
      role: "Senior Consultant",
      points: [
        "Expert in pipeline welding inspection",
        "20+ years of industrial field experience",
        "Consultant for oil & gas projects",
        "Trainer in advanced material testing",
      ],
    },
  ];

  return (
    <section id="team" className="my-20 bg-[#f7f8fc] py-5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col justify-center items-center my-12">
          <div className="flex items-center gap-4" data-aos="fade-down">
            <span className="w-10 h-[4px] bg-[var(--color-primary)]"></span>
            <h2 className="sm:text-[40px] text-[25px] md:text-[50px] font-semibold text-center text-[var(--color-dark)]">
              Ready to Start Your Next Project?
              <span className="flex items-center justify-center">
                <img
                  className="md:w-96 sm:w-60 w-48"
                  src={underline}
                  alt="uder"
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
            Let’s discuss how we can bring your industrial vision to life with
            our expertise and dedication.
          </p>
          <div
            className="flex items-center justify-center"
            data-aos="fade-down"
          >
            <Link
              to={"/services"}
              className="inline-block font-medium text-sm
              py-3 px-14 mt-10
              text-[var(--color-primary)] border border-[var(--color-primary)]
              shadow-[3px_3px_0_var(--color-primary)]
              transition ease-in-out duration-300
              rounded-[4px]
              hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] hover:shadow-none
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/50"
            >
              Get In Touch
            </Link>
          </div>
        </div>
        {/* make swiper */}
      </div>
    </section>
  );
}

export default OurTeam;
