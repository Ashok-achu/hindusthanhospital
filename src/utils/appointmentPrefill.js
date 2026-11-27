export const APPOINTMENT_DEPARTMENTS = [
  "Anaesthesiology",
  "Cardiology",
  "Cardiothoracic Surgery",
  "Dental & Facio Maxillary",
  "Dermatology",
  "Emergency Care",
  "Endocrinology",
  "ENT",
  "General Medicine & Diabetology",
  "General Surgery",
  "Intensive Care Unit",
  "Kidney Transplant",
  "Liver Transplant",
  "Medical Gastroenterology",
  "Microbiology",
  "Nephrology",
  "Neuro Surgery",
  "Neurology",
  "Neuroscience",
  "Obstetrics & Gynaecology",
  "Oncology",
  "Orthopaedics",
  "Paediatrics & Neonatal Surgery",
  "Paediatrics & Neonatology",
  "Pathology",
  "Physical Medicine & Rehabilitation",
  "Plastic Surgery",
  "Psychiatry",
  "Pulmonology",
  "Radiology",
  "Robotic Surgery",
  "Surgical Gastroenterology",
  "Urology",
  "Vascular Surgery",
];

const DEPARTMENT_ALIASES = {
  Dentistry: "Dental & Facio Maxillary",
  Diabetology: "General Medicine & Diabetology",
  "Diabetology & General Medicine": "General Medicine & Diabetology",
  "General Medicine": "General Medicine & Diabetology",
  "Internal Medicine": "General Medicine & Diabetology",
  "ENT & Head and Neck Surgery": "ENT",
  "General & Laparoscopic Surgery": "General Surgery",
  Gastroenterology: "Medical Gastroenterology",
  ICU: "Intensive Care Unit",
  Neonatology: "Paediatrics & Neonatology",
  "Neonatology & Paediatrics": "Paediatrics & Neonatology",
  Paediatrics: "Paediatrics & Neonatology",
  "Paediatric Surgery": "Paediatrics & Neonatal Surgery",
  Rehabilitation: "Physical Medicine & Rehabilitation",
  "Medical Oncology": "Oncology",
  "Surgical Oncology": "Oncology",
};

/**
 * Resolves router navigation state into prefilled appointment form fields.
 */
export function resolveAppointmentPrefill(state) {
  const doctor = state?.doctorName || state?.doctor || "";
  const rawDepartment = state?.speciality || state?.department || "";
  const department = DEPARTMENT_ALIASES[rawDepartment] || rawDepartment;
  return { doctor, department };
}

/**
 * Ensures any prefilled department remains selectable in the dropdown.
 */
export function getDepartmentOptions(selectedDepartment) {
  if (!selectedDepartment || APPOINTMENT_DEPARTMENTS.includes(selectedDepartment)) {
    return APPOINTMENT_DEPARTMENTS;
  }
  return [selectedDepartment, ...APPOINTMENT_DEPARTMENTS];
}
