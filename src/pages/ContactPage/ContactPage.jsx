import { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/ContactPage.css";
import "../../styles/aboutheroSection.css";

function ContactPage() {
  const [formData, setFormData] = useState({
    fname: "",
    email: "",
    phonenumber: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const WEB3FORMS_KEY = "b84647e0-224e-45a6-acba-bb14a8eca7c6";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
    setSent(false);
  };

  const validate = () => {
    const errs = {};
    if (!formData.fname.trim()) errs.fname = "Name is required";
    if (!formData.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Invalid email address";
    }
    if (!formData.phonenumber.trim())
      errs.phonenumber = "Phone number is required";
    if (!formData.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }
    try {
      setSubmitting(true);
      // Payload واضح لـ Web3Forms
      const payload = {
        access_key: WEB3FORMS_KEY,
        subject: formData.subject || "New message from MAS website",
        from_name: formData.fname,
        from_email: formData.email,
        replyto: formData.email,
        phone: formData.phonenumber,
        message: formData.message,
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
        setFormData({
          fname: "",
          email: "",
          phonenumber: "",
          subject: "",
          message: "",
        });
        setErrors({});
      } else {
        setErrors((p) => ({
          ...p,
          submit: data.message || "Sending failed. Please try again later.",
        }));
      }
    } catch (err) {
      setErrors((p) => ({ ...p, submit: "Network error. Please try again." }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="min-h-screen">
      {/* Hero Section */}
      <div className="contactPageImage xl:h-[80vh] lg:h-[70vh] h-[60vh] w-full relative">
        <div className="absolute w-full h-full top-0 bg-[#232323] opacity-[0.6]"></div>

        <div className="relative z-30 pt-48">
          <h2 className="text-center font-bold floatUpAn text-[45px] text-white te">
            Contact Us
          </h2>
        </div>
        <div className="footbg absolute bottom-[-1px] left-0 w-full h-[100px]"></div>
      </div>

      {/* Form Section */}
      <div className="container mx-auto px-4">
        <div className="text-center mt-20">
          <span
            className="sm:text-[35px] text-[25px] mb-2 inline-block uppercase font-semibold tracking-[1px]"
            style={{
              background:
                "linear-gradient(270deg, #263640, #263640cc, var(--color-primary), var(--color-primary))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            How can we help you?
          </span>
          <p className="text-sm font-medium text-[#828282]">
            Fill out the form and we'll reply as soon as possible.
          </p>
        </div>

        <div className="contactForm flex justify-center items-center my-20">
          <form
            className="sm:w-[600px] w-full"
            onSubmit={handleSubmit}
            noValidate
          >
            {/* رسائل نجاح/فشل */}
            {sent && (
              <div className="mb-4 rounded-md border border-green-200 bg-green-50 p-3 text-green-700">
                Your message has been sent. We'll get back to you soon.
              </div>
            )}
            {errors.submit && (
              <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-red-700">
                {errors.submit}
              </div>
            )}

            {/* Name */}
            <div className="input-group flex flex-col my-3">
              <input
                type="text"
                name="fname"
                id="fname"
                placeholder="Name"
                value={formData.fname}
                onChange={handleChange}
                required
                aria-invalid={!!errors.fname}
              />
              {errors.fname && <p className="error-text">{errors.fname}</p>}
            </div>

            {/* Email & Phone */}
            <div className="flex input-group justify-center items-center gap-5 my-3">
              <div className="flex flex-col w-full ">
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="error-text">{errors.email}</p>}
              </div>
              <div className="flex flex-col w-full gap-4">
                <input
                  type="text"
                  name="phonenumber"
                  id="phonenumber"
                  placeholder="Phone Number"
                  value={formData.phonenumber}
                  onChange={handleChange}
                  required
                  aria-invalid={!!errors.phonenumber}
                />
                {errors.phonenumber && (
                  <p className="error-text">{errors.phonenumber}</p>
                )}
              </div>
            </div>

            {/* subject */}
            <div className="flex input-group justify-center items-center gap-5 my-3">
              <input
                type="text"
                name="subject"
                id="subject"
                placeholder="Subject (optional)"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            {/* Message */}
            <div className="input-group">
              <textarea
                rows="5"
                id="message"
                name="message"
                placeholder="Enter your message here"
                value={formData.message}
                onChange={handleChange}
                required
                aria-invalid={!!errors.message}
              ></textarea>
              {errors.message && <p className="error-text">{errors.message}</p>}
            </div>

            {/* (اختياري) HoneyPot لمكافحة السبام */}
            {/* <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" /> */}

            {/* Submit Button */}
            <div className="flex justify-center items-center">
              <button
                type="submit"
                className="formbtn cursor-pointer"
                disabled={submitting}
              >
                {submitting ? "Sending..." : "Send"}
              </button>
            </div>

            {/* Social Media Section */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center my-16">
              <div>
                <span className="font-bold text-[#263640]">
                  Or through social media
                </span>
              </div>
              <div className="relative mx-5">
                <span className="sm:inline-block hidden w-32 h-[1px] bg-[#e4e4e4]"></span>
              </div>
              <div className="flex justify-center items-center gap-5 ms-5">
                {/* Facebook */}
                <Link
                  to={""}
                  className="text-[22px] text-gray-600 hover:text-[#1877F2] transition-all duration-300"
                  aria-label="Facebook"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                  >
                    <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24h11.495v-9.294H9.691V11.01h3.13V8.414c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.314h3.587l-.467 3.696h-3.12V24h6.116C23.4 24 24 23.4 24 22.674V1.326C24 .6 23.4 0 22.675 0z" />
                  </svg>
                </Link>
                {/* WhatsApp */}
                <Link
                  to={""}
                  className="text-[22px] text-gray-600 hover:text-[#25D366] transition-all duration-300"
                  aria-label="WhatsApp"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                  >
                    <path d="M20.52 3.478A11.797 11.797 0 0012 0C5.37 0 0 5.373 0 12c0 2.118.552 4.195 1.601 6.024L.057 24l6.111-1.598A11.91 11.91 0 0012 24c6.627 0 12-5.373 12-12 0-3.192-1.244-6.196-3.48-8.522zM12 22.083c-1.95 0-3.86-.52-5.53-1.504l-.395-.232-3.62.946.967-3.532-.256-.41A10.05 10.05 0 012.042 12c0-5.49 4.468-9.958 9.958-9.958 2.656 0 5.153 1.037 7.032 2.916a9.889 9.889 0 012.916 7.042c0 5.49-4.468 9.958-9.958 9.958zm5.388-7.465c-.294-.147-1.74-.86-2.01-.959-.27-.099-.468-.147-.667.147-.198.294-.767.959-.94 1.158-.173.198-.347.223-.64.075-.294-.147-1.24-.457-2.363-1.457-.874-.78-1.465-1.74-1.638-2.034-.173-.294-.018-.453.13-.6.134-.133.294-.347.44-.52.147-.173.196-.294.294-.489.099-.198.05-.367-.025-.514-.075-.147-.667-1.612-.913-2.208-.24-.576-.485-.498-.667-.507l-.57-.01c-.197 0-.52.075-.793.367-.27.294-1.04 1.016-1.04 2.48 0 1.465 1.065 2.877 1.213 3.074.149.198 2.097 3.201 5.08 4.487.71.306 1.263.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.74-.711 1.985-1.398.245-.686.245-1.273.171-1.398-.075-.124-.27-.198-.563-.345z" />
                  </svg>
                </Link>
                {/* Instagram */}
                <Link
                  to={""}
                  className="text-[22px] text-gray-600 hover:text-[#E4405F] transition-all duration-300"
                  aria-label="Instagram"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                  >
                    <path d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0-3.675c-3.204 0-3.584.012-4.85.07-1.17.054-1.97.24-2.427.403a4.92 4.92 0 00-1.75 1.145 4.92 4.92 0 00-1.145 1.75c-.163.457-.349 1.257-.403 2.427-.058 1.266-.07 1.646-.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.24 1.97-.403 2.427a4.92 4.92 0 001.145 1.75 4.92 4.92 0 001.75 1.145c.457.163 1.257.349 2.427.403 1.266.058 1.646.07 4.85.07s3.584-.012 4.85-.07c1.17-.054 1.97-.24 2.427-.403a4.92 4.92 0 001.75-1.145 4.92 4.92 0 001.145-1.75c.163-.457.349-1.257.403-2.427.058-1.28.07-1.689.07-4.948s-.012-3.668-.07-4.948c-.058-1.28-.274-2.379-.598-3.248a6.86 6.86 0 00-1.61-2.47 6.86 6.86 0 00-2.47-1.61c-.869-.324-1.968-.54-3.248-.598C15.668.012 15.259 0 12 0z" />
                  </svg>
                </Link>
                {/* LinkedIn */}
                <Link
                  to={""}
                  className="text-[22px] text-gray-600 hover:text-[#0077B5] transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                  >
                    <path d="M20.447 20.452H16.9v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.447-2.136 2.941v5.665h-3.546V9h3.405v1.561h.049c.475-.9 1.637-1.85 3.37-1.85 3.6 0 4.267 2.368 4.267 5.452v6.289zM5.337 7.433a2.062 2.062 0 11.001-4.124 2.062 2.062 0 01-.001 4.124zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                  </svg>
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
