import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaClock, FaTimes } from "react-icons/fa";
import hero from "../assets/bannerimage/career.png";
import cimg from "../assets/bannerimage/trustedcare.png";

const HOSPITAL_EMAIL = "hr@hindusthanhospital.com";

export default function Careers() {
  const jobs = [
    {
      id: 1,
      title: "Radiologist",
      Exp: "0-1",
      location: "Coimbatore",
      vacancy: "1",
      qualification: "DMRD, DNBS",
      salary: "As per Hospital Norms",
    },
    {
      id: 2,
      title: "Admin Assistant",
      location: "Coimbatore",
      vacancy: "01",
      eligibility: "Fresher and experienced candidates may apply",
      salary: "As per Hospital Norms",
    },
    {
      id: 3,
      title: "Typist",
      location: "Coimbatore",
      qualification: "Any Degree",
      experience: "One Year in the Hospital Field",
      salary: "As per Industry Standards",
    },
  ];

  const [selectedJob, setSelectedJob] = useState(null);
  const [applyJob, setApplyJob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const emptyForm = {
    name: "",
    phone: "",
    email: "",
    qualification: "",
    experience: "",
    resumeLink: "",
    message: "",
  };
  const [form, setForm] = useState(emptyForm);

  const openApplyModal = (positionTitle) => {
    setSelectedJob(null);
    setSubmitted(false);
    setErrorMsg("");
    setForm(emptyForm);
    setApplyJob(positionTitle);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch("/send-mail.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          position: applyJob,
          name: form.name,
          phone: form.phone,
          email: form.email,
          qualification: form.qualification,
          experience: form.experience,
          resumeLink: form.resumeLink,
          message: form.message,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(data?.message || `Unable to send automatically. Please email ${HOSPITAL_EMAIL}.`);
      }

      setSubmitted(true);
      setForm(emptyForm);
    } catch (error) {
      console.error(error);
      setErrorMsg(error?.message || `Unable to send automatically. Please email ${HOSPITAL_EMAIL}.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-2 sm:pt-4 pb-20 font-[Poppins] bg-gradient-to-b from-gray-50 to-blue-50/40 min-h-screen">
      
      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
          <img src={hero} alt="Careers at Hindusthan Hospital" className="w-full h-48 sm:h-64 md:h-80 object-cover object-center brightness-75" />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-center">
            <div className="ml-5 sm:ml-10 md:ml-12 text-white max-w-lg">
              <motion.h1 initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="text-xl sm:text-3xl md:text-5xl font-extrabold leading-tight">
                Careers at Hindusthan Hospital
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mt-2 sm:mt-3 text-gray-200 text-xs sm:text-sm md:text-lg max-w-xs sm:max-w-md">
                Join our team of healthcare professionals making a difference.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= JOB LIST ================= */}
      <section className="max-w-7xl mx-auto px-6 mt-16">
        <h2 className="text-3xl font-bold text-blue-900">Open Positions</h2>
        <p className="text-gray-600 mt-2">Explore exciting opportunities to grow with us.</p>

        <div className="grid md:grid-cols-2 gap-8 mt-10">
          {jobs.map((job) => (
            <motion.div
              key={job.id}
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-gray-200"
            >
              <h3 className="text-xl font-bold text-blue-900">{job.title}</h3>

              <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                <span className="flex items-center gap-1"><FaMapMarkerAlt /> {job.location}</span>
                {job.vacancy && (
                  <span className="flex items-center gap-1"><FaClock /> Vacancy: {job.vacancy}</span>
                )}
              </div>

              <div className="mt-4 space-y-1.5 text-sm text-gray-700">
                {job.qualification && (
                  <p><span className="font-semibold text-blue-900">Qualification:</span> {job.qualification}</p>
                )}
                {job.experience && (
                  <p><span className="font-semibold text-blue-900">Experience:</span> {job.experience}</p>
                )}
                <p><span className="font-semibold text-blue-900">Salary:</span> {job.salary}</p>
                {job.eligibility && (
                  <p><span className="font-semibold text-blue-900">Eligibility:</span> {job.eligibility}</p>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => openApplyModal(job.title)}
                  className="bg-blue-700 text-white px-5 py-2 rounded-full shadow hover:bg-blue-800 transition"
                >
                  Apply
                </button>
                <button
                  onClick={() => setSelectedJob(job)}
                  className="border border-blue-700 text-blue-700 px-5 py-2 rounded-full hover:bg-blue-700 hover:text-white transition"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="max-w-7xl mx-auto px-6 mt-20">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col md:flex-row items-center gap-6 sm:gap-10 border">
          <img src={cimg} alt="Work with us at Hindusthan Hospital" className="w-full md:w-72 h-44 sm:h-56 object-cover rounded-xl sm:rounded-2xl shadow-lg" />

          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-bold text-blue-900">Work With Us</h3>
            <p className="text-gray-700 mt-3">
              Send your application or resume to{" "}
              <a href={`mailto:${HOSPITAL_EMAIL}`} className="font-semibold text-blue-900 underline">
                {HOSPITAL_EMAIL}
              </a>
            </p>

            <button
              onClick={() => openApplyModal("General Application")}
              className="mt-6 bg-blue-700 text-white px-8 py-3 rounded-full shadow hover:bg-blue-800 transition"
            >
              Apply Now
            </button>
          </div>
        </div>
      </section>

      {/* ================= JOB DETAILS MODAL ================= */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/60 z-[99999] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-gray-100">
            <button
              onClick={() => setSelectedJob(null)}
              aria-label="Close details"
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-800 p-2 rounded-full hover:bg-gray-100 transition"
            >
              <FaTimes />
            </button>
            <h3 className="text-2xl font-bold text-blue-900">{selectedJob.title}</h3>
            <div className="mt-4 space-y-2 text-sm text-gray-700">
              <p><span className="font-semibold text-blue-900">Location:</span> {selectedJob.location}</p>
              {selectedJob.vacancy && (
                <p><span className="font-semibold text-blue-900">Vacancy:</span> {selectedJob.vacancy}</p>
              )}
              {selectedJob.qualification && (
                <p><span className="font-semibold text-blue-900">Qualification:</span> {selectedJob.qualification}</p>
              )}
              {selectedJob.experience && (
                <p><span className="font-semibold text-blue-900">Experience:</span> {selectedJob.experience}</p>
              )}
              <p><span className="font-semibold text-blue-900">Salary:</span> {selectedJob.salary}</p>
              {selectedJob.eligibility && (
                <p><span className="font-semibold text-blue-900">Eligibility:</span> {selectedJob.eligibility}</p>
              )}
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setSelectedJob(null)}
                className="px-5 py-2 rounded-full border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition"
              >
                Close
              </button>
              <button
                onClick={() => openApplyModal(selectedJob.title)}
                className="px-6 py-2 rounded-full bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= CAREER APPLICATION MODAL ================= */}
      {applyJob && (
        <div className="fixed inset-0 bg-black/60 z-[99999] flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-gray-100 my-8">
            <button
              onClick={() => setApplyJob(null)}
              aria-label="Close application form"
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-800 p-2 rounded-full hover:bg-gray-100 transition"
            >
              <FaTimes />
            </button>

            <h3 className="text-2xl font-bold text-blue-900">Career Application</h3>
            <p className="text-sm text-gray-600 mt-1">
              Applying for: <span className="font-semibold text-blue-800">{applyJob}</span>
            </p>

            {submitted ? (
              <div className="mt-6 bg-green-50 border border-green-200 rounded-2xl p-5 text-center">
                <p className="text-green-800 font-semibold">Application Submitted Successfully!</p>
                <p className="text-xs text-green-700 mt-1">
                  Your details have been shared with {HOSPITAL_EMAIL}. Our HR team will contact you soon.
                </p>
                <button
                  onClick={() => setApplyJob(null)}
                  className="mt-4 bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-800 transition"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-700"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Qualification *</label>
                    <input
                      type="text"
                      name="qualification"
                      required
                      value={form.qualification}
                      onChange={handleChange}
                      placeholder="e.g. DMRD, DNBS"
                      className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Experience</label>
                    <input
                      type="text"
                      name="experience"
                      value={form.experience}
                      onChange={handleChange}
                      placeholder="e.g. 2 Years"
                      className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Resume / Drive Link (Optional)</label>
                  <input
                    type="url"
                    name="resumeLink"
                    value={form.resumeLink}
                    onChange={handleChange}
                    placeholder="https://drive.google.com/..."
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Message / Cover Note</label>
                  <textarea
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your experience..."
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-blue-700 resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-700 text-white py-3 rounded-full font-semibold shadow hover:bg-blue-800 transition disabled:opacity-60"
                >
                  {loading ? "Sending Application..." : "Submit Application"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
