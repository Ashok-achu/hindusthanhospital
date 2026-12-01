import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
    FaSearch,
    FaUserMd,
    FaTransgender,
    FaTimes,
    FaStethoscope,
    FaHospital,
} from "react-icons/fa";
import doctorsData from "../data/doctors.json";

const resolveImage = (path) => {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("data:") || path.startsWith("/static/")) {
    return path;
  }
  if (path.startsWith("assets/")) {
    try {
      return require(`../assets/${path.substring(7)}`);
    } catch (e) {
      console.error("Failed to load image", path, e);
    }
  }
  return path;
};

// Canonical sequence of all departments - every department has its own distinct heading
const EXACT_DEPARTMENT_ORDER = [
  "PULMONOLOGY",
  "ORTHOPEDICS",
  "NEUROLOGY",
  "CARDIOLOGY",
  "GENERAL AND LAPROSCOPIC SURGERY",
  "DIABETOLOGY",
  "RADIOLOGY",
  "NEURO SURGEON & ENDO VASCULAR SURGEON",
  "ENT",
  "OBSTETRICS AND GYNAECOLOGY",
  "PAEDIATRICS",
  "UROLOGY & KIDNEY TRANSPLANT SURGERY",
  "NEPHROLOGY & KIDNEY TRANSPLANTATION",
  "PSYCHIATRY",
  "ARTHROSCOPY",
  "DENTAL & FACIO MAXILLARY",
  "ONCOLOGY",
  "INTENSIVISTS & CRITICAL CARE",
  "ANAESTHESIOLOGY"
];

export default function Healthcare() {
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        name: "",
        speciality: "",
        gender: ""
    });

    const [selectedDoctor, setSelectedDoctor] = useState(null);

    // Dynamic list of all departments present in data following canonical order
    const allDepartments = useMemo(() => {
        const ordered = [...EXACT_DEPARTMENT_ORDER];
        doctorsData.forEach(d => {
            const dept = (d.department || d.speciality || "").toUpperCase();
            if (dept && !ordered.includes(dept)) {
                ordered.push(dept);
            }
        });
        return ordered;
    }, []);

    // Resolve images
    const allDoctors = useMemo(() => {
        return doctorsData.map((doc) => ({
            ...doc,
            image: resolveImage(doc.image)
        }));
    }, []);

    // Filter doctors by name, qualification, designation, department, gender
    const filteredDoctors = useMemo(() => {
        return allDoctors.filter(d => {
            const q = filters.name.toLowerCase();
            const matchesName = filters.name === "" ||
                d.name.toLowerCase().includes(q) ||
                (d.fullName && d.fullName.toLowerCase().includes(q)) ||
                (d.designation && d.designation.toLowerCase().includes(q)) ||
                (d.qualification && d.qualification.toLowerCase().includes(q));

            const matchesDept = filters.speciality === "" ||
                d.speciality.toUpperCase() === filters.speciality.toUpperCase() ||
                (d.department && d.department.toUpperCase() === filters.speciality.toUpperCase());

            const matchesGender = filters.gender === "" || d.gender === filters.gender;

            return matchesName && matchesDept && matchesGender;
        });
    }, [allDoctors, filters]);

    // Group filtered doctors by department preserving the exact department order
    const groupedDepartments = useMemo(() => {
        const groups = {};
        filteredDoctors.forEach((doc) => {
            const dept = (doc.department || doc.speciality || "").toUpperCase();
            if (!groups[dept]) groups[dept] = [];
            groups[dept].push(doc);
        });

        const result = [];

        // Add each department in canonical order
        allDepartments.forEach((dept) => {
            if (groups[dept] && groups[dept].length > 0) {
                result.push({
                    department: dept,
                    docs: groups[dept]
                });
            }
        });

        // Add any remaining unlisted departments (if any)
        Object.keys(groups).forEach((dept) => {
            if (!allDepartments.includes(dept) && groups[dept].length > 0) {
                result.push({
                    department: dept,
                    docs: groups[dept]
                });
            }
        });

        return result;
    }, [filteredDoctors, allDepartments]);

    return (
        <div className="font-[Poppins] bg-slate-50 min-h-screen pt-4 sm:pt-6 pb-24">

            {/* Page Title & Breadcrumb */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-[#B61B1F] text-xs font-bold mb-3 uppercase tracking-wider">
                    <FaHospital /> Hindusthan Hospital, Coimbatore
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                    Our <span className="text-[#B61B1F]">Doctors & Specialists</span>
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
                    Meet our team of experienced consultants and surgeons across all specialized departments dedicated to compassionate, round-the-clock patient care.
                </p>
            </div>

            {/* Filters Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                    {/* NAME SEARCH */}
                    <div className="flex items-center border border-slate-200 rounded-full px-4 bg-slate-50/50 shadow-inner focus-within:border-[#B61B1F] focus-within:bg-white transition">
                        <FaSearch className="mr-2 text-slate-400 shrink-0" />
                        <input
                            placeholder="Search Doctor by Name..."
                            className="w-full py-2.5 outline-none text-xs sm:text-sm bg-transparent text-slate-900 placeholder:text-slate-400"
                            value={filters.name}
                            onChange={e => setFilters({ ...filters, name: e.target.value })}
                        />
                        {filters.name && (
                            <button onClick={() => setFilters({ ...filters, name: "" })} className="text-slate-400 hover:text-slate-600 p-1">
                                <FaTimes />
                            </button>
                        )}
                    </div>

                    {/* SPECIALITY DROPDOWN FOR ALL DEPARTMENTS */}
                    <div className="flex items-center border border-slate-200 rounded-full px-4 bg-slate-50/50 shadow-inner focus-within:border-[#B61B1F] focus-within:bg-white transition">
                        <FaUserMd className="mr-2 text-slate-400 shrink-0" />
                        <select
                            className="w-full py-2.5 outline-none bg-transparent text-xs sm:text-sm text-slate-800 cursor-pointer"
                            value={filters.speciality}
                            onChange={e => setFilters({ ...filters, speciality: e.target.value })}
                        >
                            <option value="">All Departments ({allDepartments.length})</option>
                            {allDepartments.map(dept => (
                                <option key={dept} value={dept}>{dept}</option>
                            ))}
                        </select>
                    </div>

                    {/* GENDER DROPDOWN */}
                    <div className="flex items-center border border-slate-200 rounded-full px-4 bg-slate-50/50 shadow-inner focus-within:border-[#B61B1F] focus-within:bg-white transition sm:col-span-2 lg:col-span-1">
                        <FaTransgender className="mr-2 text-slate-400 shrink-0" />
                        <select
                            className="w-full py-2.5 outline-none bg-transparent text-xs sm:text-sm text-slate-800 cursor-pointer"
                            value={filters.gender}
                            onChange={e => setFilters({ ...filters, gender: e.target.value })}
                        >
                            <option value="">All Genders</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>

                </div>

                {/* Quick Department Pill Jump Bar */}
                <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
                    <button
                        onClick={() => setFilters({ ...filters, speciality: "" })}
                        className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                            filters.speciality === ""
                                ? "bg-slate-900 text-white shadow"
                                : "bg-white text-slate-700 border border-slate-200 hover:border-slate-400"
                        }`}
                    >
                        ALL
                    </button>
                    {allDepartments.map(dept => (
                        <button
                            key={dept}
                            onClick={() => setFilters({ ...filters, speciality: dept })}
                            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                                filters.speciality.toUpperCase() === dept
                                    ? "bg-[#B61B1F] text-white shadow"
                                    : "bg-white text-slate-700 border border-slate-200 hover:border-slate-400 hover:text-[#B61B1F]"
                            }`}
                        >
                            {dept}
                        </button>
                    ))}
                </div>
            </div>

            {/* DOCTORS LIST GROUPED BY DEPARTMENT */}
            <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 space-y-12">
                {groupedDepartments.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm max-w-lg mx-auto">
                        <FaUserMd className="mx-auto text-4xl text-slate-300 mb-3" />
                        <h3 className="text-lg font-bold text-slate-800">No doctors found</h3>
                        <p className="text-xs text-slate-500 mt-1">
                            No doctors matched your current search filters.
                        </p>
                        <button
                            onClick={() => setFilters({ name: "", speciality: "", gender: "" })}
                            className="mt-4 px-5 py-2 rounded-full bg-[#B61B1F] text-white text-xs font-bold hover:bg-red-800 transition"
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    groupedDepartments.map(({ department, docs }) => (
                        <section key={department} id={`dept-${department}`} className="scroll-mt-28">

                            {/* DEPARTMENT HEADER - EXACT FORMAT */}
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-3 mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-2.5 h-8 rounded-full bg-gradient-to-b from-[#B61B1F] to-[#7A1216]" />
                                    <div>
                                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-wide uppercase">
                                            {department}
                                        </h2>
                                        <p className="text-[11px] text-slate-500 font-medium">
                                            Hindusthan Hospital • Department of {department}
                                        </p>
                                    </div>
                                </div>
                                <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-50 text-[#B61B1F] border border-red-100">
                                    {docs.length} {docs.length === 1 ? "Specialist" : "Specialists"}
                                </span>
                            </div>

                            {/* DOCTORS IN THIS EXACT DEPARTMENT */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                                {docs.map((doc, index) => (
                                    <motion.div
                                        key={doc.id || index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.35, delay: Math.min(index, 4) * 0.05 }}
                                        className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-5 text-center border border-slate-100 flex flex-col justify-between group"
                                    >
                                        <div>
                                            <div className="relative overflow-hidden rounded-2xl bg-slate-100 mb-4 aspect-[4/3] w-full flex items-center justify-center shadow-inner">
                                                <motion.img
                                                    whileHover={{ scale: 1.05 }}
                                                    transition={{ duration: 0.35 }}
                                                    src={doc.image}
                                                    alt={doc.name}
                                                    className={`w-full h-full ${
                                                        doc.image && doc.image.includes("Dummydoctor")
                                                            ? "object-contain p-8"
                                                            : "object-cover object-[center_25%]"
                                                    }`}
                                                />
                                                {doc.type && (
                                                    <span className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                                                        {doc.type === "full-time" ? "Full Time" : doc.type === "regular-op" ? "Regular OP" : "Part Time"}
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug group-hover:text-[#B61B1F] transition">
                                                {doc.name}
                                            </h3>

                                            {doc.qualification && (
                                                <p className="text-slate-600 text-xs font-semibold mt-1 tracking-wide leading-relaxed">
                                                    {doc.qualification}
                                                </p>
                                            )}

                                            {doc.designation && (
                                                <p className="text-[#B61B1F] text-xs sm:text-[13px] font-bold mt-1 leading-snug">
                                                    {doc.designation}
                                                </p>
                                            )}

                                            <p className="text-slate-500 text-[11px] mt-1.5 font-medium uppercase tracking-wide">
                                                {doc.speciality}
                                            </p>
                                        </div>

                                        <div className="mt-5 flex justify-center gap-2 pt-3 border-t border-slate-100">
                                            <button
                                                onClick={() => setSelectedDoctor(doc)}
                                                className="flex-1 px-3 py-2 border border-slate-300 text-slate-700 text-xs font-bold rounded-full hover:bg-slate-50 transition"
                                            >
                                                View Details
                                            </button>

                                            <button
                                                onClick={() =>
                                                    navigate("/appointment", {
                                                        state: {
                                                            doctorName: doc.name,
                                                            speciality: doc.speciality,
                                                            image: doc.image,
                                                        },
                                                    })
                                                }
                                                className="flex-1 px-3 py-2 bg-gradient-to-r from-[#B61B1F] to-[#7A1216] text-white text-xs font-bold rounded-full hover:opacity-95 transition shadow-sm"
                                            >
                                                Book
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                        </section>
                    ))
                )}
            </div>

            {/* DOCTOR DETAILS MODAL */}
            {selectedDoctor && (
                <div className="fixed inset-0 bg-black/60 z-[99999] flex justify-center items-center p-4 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-6 sm:p-8 rounded-3xl max-w-md w-full relative shadow-2xl border border-slate-100"
                    >
                        <button
                            className="absolute right-4 top-4 text-slate-400 hover:text-slate-800 text-lg p-1.5 rounded-full hover:bg-slate-100 transition"
                            onClick={() => setSelectedDoctor(null)}
                        >
                            <FaTimes />
                        </button>

                        <div className="relative w-36 h-36 mx-auto rounded-full overflow-hidden shadow-lg border-4 border-slate-100 bg-slate-50">
                            <img
                                src={selectedDoctor.image}
                                alt={selectedDoctor.name}
                                className={`w-full h-full ${
                                    selectedDoctor.image && selectedDoctor.image.includes("Dummydoctor")
                                        ? "object-contain p-4"
                                        : "object-cover object-[center_25%]"
                                }`}
                            />
                        </div>

                        <div className="text-center mt-5">
                            <h3 className="text-xl font-extrabold text-slate-900">
                                {selectedDoctor.name}
                            </h3>

                            {selectedDoctor.qualification && (
                                <p className="text-slate-600 text-xs font-semibold mt-1 leading-relaxed">
                                    {selectedDoctor.qualification}
                                </p>
                            )}

                            {selectedDoctor.designation && (
                                <p className="text-[#B61B1F] text-sm font-bold mt-1">
                                    {selectedDoctor.designation}
                                </p>
                            )}

                            <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                                <FaStethoscope className="text-[#B61B1F]" />
                                {selectedDoctor.speciality}
                            </div>

                            <p className="text-xs text-slate-500 mt-3">
                                Available for Consultation • Hindusthan Hospital, Avinashi Road, Coimbatore
                            </p>
                        </div>

                        <div className="mt-6">
                            <button
                                onClick={() => {
                                    const doc = selectedDoctor;
                                    setSelectedDoctor(null);
                                    navigate("/appointment", {
                                        state: {
                                            doctorName: doc.name,
                                            speciality: doc.speciality,
                                            image: doc.image,
                                        },
                                    });
                                }}
                                className="w-full py-3 bg-gradient-to-r from-[#B61B1F] to-[#7A1216] text-white font-bold text-sm rounded-full shadow-lg shadow-red-900/20 hover:opacity-95 transition"
                            >
                                Book Appointment with {selectedDoctor.name}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

        </div>
    );
}
