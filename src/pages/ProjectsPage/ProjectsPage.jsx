import "../../styles/Projects.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";
import Project1 from "../../assets/Project1.webp";
import Project2 from "../../assets/Project2.webp";
import Project3 from "../../assets/Project3.webp";
import Project4 from "../../assets/Project4.webp";
import Project5 from "../../assets/Project5.webp";
import Project6 from "../../assets/Project6.webp";
import Project7 from "../../assets/Project7.webp";
import Project8 from "../../assets/Project8.webp";
import Project9 from "../../assets/Project9.webp";
import Project10 from "../../assets/Project10.webp";
import Project11 from "../../assets/Project11.webp";
import Project12 from "../../assets/Project12.webp";

const projects = [
  {
    id: 1,
    name: "Cement Plant Construction",
    description:
      "Turnkey civil and mechanical execution for a new cement production line — from foundations through to commissioning.",
    images: [Project1, Project2],
  },
  {
    id: 2,
    name: "Steel Structure Fabrication",
    description:
      "Design, fabrication, and on-site erection of heavy steel structures for industrial facilities.",
    images: [Project3, Project4],
  },
  {
    id: 3,
    name: "Gold Mining Facility",
    description:
      "Civil works and equipment installation for a gold ore processing and recovery plant.",
    images: [Project5, Project6],
  },
  {
    id: 4,
    name: "Plant Maintenance & Upgrades",
    description:
      "Scheduled maintenance, shutdown services, and capacity upgrades for running production facilities.",
    images: [Project7, Project8],
  },
  {
    id: 5,
    name: "Power & Utilities Infrastructure",
    description:
      "Installation of utility networks, piping, and power distribution across industrial sites.",
    images: [Project9, Project10],
  },
  {
    id: 6,
    name: "Material Handling Systems",
    description:
      "Conveyor lines and bulk material handling systems engineered for continuous heavy-duty operation.",
    images: [Project11, Project12],
  },
];

function ProjectsPage() {
  return (
    <section id="projectPage" className="my-20 min-h-screen">
      {/* Hero Section */}
      <div className="ProjectImage xl:h-[80vh] lg:h-[70vh] h-[60vh] w-full relative">
        <div className="absolute w-full h-full top-0 bg-[#232323] opacity-[0.6]"></div>
        <div className="relative z-30 pt-48 ">
          <h2 className="text-center font-bold floatUpAn md:text-[45px] text-[30px] text-white">
            MAS Group Projects
          </h2>
        </div>
        <div className="footbg absolute bottom-[-1px] left-0 w-full h-[100px]"></div>
      </div>
      <div className="container mx-auto px-6 pb-20 my-10" data-aos="fade-down">
        {/* Section Header */}
        <div
          className={`text-center transform transition-all duration-1000 delay-200 `}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark)] mb-4">
            Our Featured
            <span className="text-[var(--color-primary)]"> Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm">
            Discover our portfolio of successful industrial projects and
            engineering solutions
          </p>
        </div>
      </div>
      {/* Projects Grid */}
      <div className="container mx-auto px-6 pb-20">
        <div className="relative">
          {/* Grid */}
          <div
            data-aos="fade-down"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-out border border-gray-100 hover:border-[var(--color-primary)]/30"
              >
                {/* Image Slider */}
                <div className="relative overflow-hidden h-56">
                  <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    loop
                    className="w-full h-full"
                  >
                    {project.images.map((img, idx) => (
                      <SwiperSlide key={idx}>
                        <img
                          src={img}
                          alt={`${project.name} ${idx + 1}`}
                          className="w-full h-full object-cover  "
                          loading="lazy"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[var(--color-dark)] mb-2 group-hover:text-[var(--color-primary)] transition-colors duration-300 line-clamp-2">
                    {project.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[var(--color-primary)]/0 via-[var(--color-primary)]/5 to-[var(--color-primary)]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary)]/90 to-[var(--color-dark)] py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Next Project?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Let’s discuss how we can bring your industrial vision to life with
            our expertise and dedication.
          </p>
          <Link
            to="/contact"
            className="bg-white text-[var(--color-primary)] cursor-pointer px-8 py-4 rounded-full font-semibold hover:bg-[var(--color-light)] hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-xl inline-block"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProjectsPage;
