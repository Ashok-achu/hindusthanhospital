import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import appointmentHero from "../assets/bannerimage/appointment.png";
import { getDepartmentOptions, resolveAppointmentPrefill } from "../utils/appointmentPrefill";

export default function Appointment() {
  const location = useLocation();
  const initialPrefill = resolveAppointmentPrefill(location.state);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    department: initialPrefill.department,
    doctor: initialPrefill.doctor,
    date: "",
    message: ""
  });

  useEffect(() => {
    const { doctor, department } = resolveAppointmentPrefill(location.state);
    if (doctor || department) {
      setForm((prev) => ({
        ...prev,
        ...(department ? { department } : {}),
        ...(doctor ? { doctor } : {}),
      }));
    }
  }, [location.state]);

  const departmentOptions = getDepartmentOptions(form.department);

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone) {
      alert("Please fill required fields");
      return;
    }

    const message = `Appointment Request

Name : ${form.name}
Phone : ${form.phone}
Department : ${form.department}
Doctor : ${form.doctor}
Date : ${form.date}
Message : ${form.message}
`;

    window.open(
      `https://wa.me/919994159010?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setSuccess(true);

    setForm({
      name: "",
      phone: "",
      department: "",
      doctor: "",
      date: "",
      message: ""
    });

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (

    <div className="pt-2 sm:pt-4 pb-24 bg-gray-50 font-[Poppins]">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
          <img
            src={appointmentHero}
            alt="Book an Appointment at Hindusthan Hospital"
            className="w-full h-44 sm:h-64 md:h-80 object-cover object-center brightness-75"
          />
          <div className="absolute inset-0 bg-blue-900/70 flex items-center">
            <h1 className="ml-5 sm:ml-8 text-white text-2xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Book Appointment
            </h1>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-10 sm:mt-16">

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="mb-6 p-4 rounded-xl bg-green-100 text-green-700 font-semibold text-center shadow">
            ✅ Appointment request submitted successfully! Our team will contact you shortly.
          </div>
        )}

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="bg-white rounded-3xl shadow-xl p-6 sm:p-10 space-y-6"
        >

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Quick Appointment Booking
          </h2>

          <p className="mt-3 text-gray-600">
            For appointment support, email <a className="font-semibold text-rose-600" href="mailto:reception@hindusthanhospital.com">reception@hindusthanhospital.com</a>.
          </p>

          {/* NAME + PHONE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              name="name"
              value={form.name}
              placeholder="Patient Name *"
              onChange={handleChange}
              className="w-full border rounded-xl p-3 sm:p-4 outline-none focus:ring-2 focus:ring-rose-500"
            />
            <input
              name="phone"
              type="tel"
              value={form.phone}
              placeholder="Mobile Number *"
              onChange={handleChange}
              className="w-full border rounded-xl p-3 sm:p-4 outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          {/* DEPARTMENT */}
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 sm:p-4"
          >
            <option value="">Select Department</option>
            {departmentOptions.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          {/* DOCTOR */}
          <input
            name="doctor"
            value={form.doctor}
            placeholder="Preferred Doctor (Optional)"
            onChange={handleChange}
            className="w-full border rounded-xl p-3 sm:p-4"
          />

          {/* DATE */}
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 sm:p-4"
          />

          {/* MESSAGE */}
          <textarea
            name="message"
            value={form.message}
            placeholder="Symptoms / Message"
            rows="4"
            onChange={handleChange}
            className="w-full border rounded-xl p-3 sm:p-4"
          />

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-rose-600 to-orange-500 text-white py-4 rounded-xl font-bold hover:scale-[1.02] active:scale-95 transition"
          >
            Submit Appointment
          </button>

        </motion.form>

      </section>

    </div>

  );

}
