import masGroup from "../../../assets/masGroup.webp";
import "../../../styles/footerAnimation.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div
      className="w-full h-auto border-t-2"
      style={{ borderColor: "rgba(153, 153, 153, .3137254902)" }}
    >
      <div className="container mx-auto px-3 flex flex-col md:flex-row justify-between py-6">
        {/* اللوجو + وصف */}
        <div className="mb-4 sm:mb-0">
          <img className="w-44" src={masGroup} alt="Mas Group Logo" width={635} height={382} />
          <p className="md:w-[450px] font-medium text-[13px] my-4 text-[#828282] leading-6">
            Mas Group for Industrial Solutions is a leading Egyptian contracting
            company established in 2019. We specialize in the construction of
            new industrial plants, maintenance & upgrades of running facilities,
            fabrication & supply services, and advanced engineering solutions.
            Our focus on safety, quality, and client satisfaction has positioned
            us as a trusted partner in Egypt and the Gulf region.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 my-4">
            {/* Facebook */}
            <Link
              to="#"
              className="relative w-10 h-10 flex items-center justify-center shadow-md rounded-full text-[#1877F2] border-[#1877F2] overflow-hidden group"
            >
              <span className="absolute inset-0 bg-[#1877F2] translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500"></span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-8 h-8 relative z-10 group-hover:text-white transition-colors"
              >
                <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2c0-2 1.2-3 3-3 .9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2v1.7h2.6l-.4 3h-2.2v7A10 10 0 0 0 22 12" />
              </svg>
            </Link>

            {/* LinkedIn */}
            <Link
              to="#"
              className="relative w-10 h-10 flex items-center justify-center shadow-md rounded-full text-[#0A66C2] border-[#0A66C2] overflow-hidden group"
            >
              <span className="absolute inset-0 bg-[#0A66C2] translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500"></span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-8 h-8 relative z-10 group-hover:text-white transition-colors"
              >
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17V10.7H6V17H8.34M7.17 9.6A1.34 1.34 0 1 0 7.17 6.9 1.34 1.34 0 0 0 7.17 9.6M18 17V13.4C18 11.4 17 10.3 15.2 10.3C14 10.3 13.3 11 13 11.6V10.7H10.7V17H13V13.7C13 13 13.5 12.3 14.4 12.3C15.3 12.3 15.6 13 15.6 13.7V17H18Z" />
              </svg>
            </Link>

            {/* Twitter */}
            <Link
              to="#"
              className="relative w-10 h-10 flex items-center justify-center shadow-md rounded-full text-black border-black overflow-hidden group"
            >
              <span className="absolute inset-0 bg-black translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500"></span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-8 h-8 relative z-10 group-hover:text-white transition-colors"
              >
                <path d="M22.46 6c-.77.35-1.6.59-2.46.69a4.25 4.25 0 0 0 1.87-2.34 8.56 8.56 0 0 1-2.7 1.04 4.24 4.24 0 0 0-7.2 3.87 12 12 0 0 1-8.72-4.42 4.24 4.24 0 0 0 1.31 5.66A4.2 4.2 0 0 1 2.8 9v.05a4.24 4.24 0 0 0 3.4 4.15c-.42.12-.86.18-1.32.18-.32 0-.63-.03-.93-.09a4.26 4.26 0 0 0 3.96 2.95A8.5 8.5 0 0 1 2 19.54a12 12 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.74 8.74 0 0 0 22.46 6" />
              </svg>
            </Link>

            {/* Instagram */}
            <Link
              to="#"
              className="relative w-10 h-10 flex items-center justify-center shadow-md rounded-full text-[#E4405F] border-[#E4405F] overflow-hidden group"
            >
              <span className="absolute inset-0 bg-[#E4405F] translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500"></span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-6 h-6 relative z-10 group-hover:text-white transition-colors"
              >
                <path d="M7 2C4.2 2 2 4.2 2 7V17C2 19.8 4.2 22 7 22H17C19.8 22 22 19.8 22 17V7C22 4.2 19.8 2 17 2H7M12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7M18 6.5A1.5 1.5 0 0 1 19.5 8A1.5 1.5 0 0 1 18 9.5A1.5 1.5 0 0 1 16.5 8A1.5 1.5 0 0 1 18 6.5Z" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Contact Us */}
        <div className="my-5 md:my-0">
          <div className="flex flex-col items-center">
            <h2 className="text-[20px] font-semibold text-center text-[var(--color-dark)]">
              Contact Us
            </h2>
            <div
              className="w-24 h-[3px] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, var(--color-primary), #ffffff, var(--color-primary))",
                backgroundSize: "200% 200%",
                animation: "moveGradient 3s ease-in-out infinite",
              }}
            ></div>
          </div>
          <div className="flex flex-col gap-4 mt-4">
            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center lg:w-10 md:w-16 sm:w-10 w-13 h-10 border rounded-full text-[var(--color-primary)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                  />
                </svg>
              </div>
              <p className="text-sm text-gray-700">
                25T, Hadayek Al-Ahram, Cairo–Fayoum Road, Giza, Egypt
              </p>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 border rounded-full text-[var(--color-primary)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
              </div>
              <p className="text-sm text-gray-700">info@mas-inds.com</p>
            </div>

            {/* Telephone */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 border rounded-full text-[var(--color-primary)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                  />
                </svg>
              </div>
              <p className="text-sm text-gray-700">+20 101 805 7057</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center py-4 border-t border-gray-200">
        <p className="text-[12px] text-center">
          © {new Date().getFullYear()} Mas Group for Industrial Solutions.
          Developed by{" "}
          <Link
            to={"https://wa.me/201061432981"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-primary)]"
          >
            Yasser Tawfik
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Footer;
