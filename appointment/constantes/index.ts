
export const GenderOptions = ['male', 'female']


export const PatientFormDefaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  birthDate: new Date(Date.now()),
  gender: "male" as Gender,
  address: "",
  occupation: "",
  emergencyContactName: "",
  emergencyContactNumber: "",
  primaryPhysician: "",
  insuranceProvider: "",
  insurancePolicyNumber: "",
  allergies: "",
  currentMedication: "",
  familyMedicalHistory: "",
  pastMedicalHistory: "",
  identificationType: "birth certificate",
  identificationNumber: "",
  identificationDocument: [],
  treatmentConsent: false,
  disclosureConsent: false,
  privacyConsent: false,
};

export const IdentificationTypes = [
  "Birth Certificate",
  "Driver's License",
  "Medical Insurance Card/Policy",
  "Military ID Card",
  "National Identity Card",
  "Passport",
  'Resident Permit',
  "Social Security Card",
  "State ID Card",
  "Student ID Card",
  "Voter ID Card",
];

export const Doctors = [
  {
    image: "/assets/images/issa.jpg",
    name: "Seydou Haidara",
    profession: "Dentist",
    contact: "+224 622123456",
    experience: "+5 years",
    rating: "⭐⭐⭐⭐⭐",

  },
  {
    image: "/assets/images/seny.jpg",
    name: "Seny Kolie",
    profession: "Gynecologic",
    contact: "+224 622123456",
    experience: "+5 years",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    image: "/assets/images/mamadou.jpg",
    name: "Mamadou Haidara",
    profession: "Pediatrician",
    contact: "+224 622123456",
    experience: "+5 years",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    image: "/assets/images/issa.jpg",
    name: "Ibrahim Haidara",
    profession: "Chiropractor",
    contact: "+224 622123456",
    experience: "+5 years",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    image: "/assets/images/seny.jpg",
    name: "Tina Doumbouya",
    profession: "Onchologist",
    contact: "+224 622123456",
    experience: "+5 years",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    image: "/assets/images/issa.jpg",
    name: "Ousmane Souare",
    profession: "Pathologist",
    contact: "+224 622123456",
    experience: "+5 years",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    image: "/assets/images/seny.jpg",
    name: "Fanta Kouyate",
    profession: "Radiologist",
    contact: "+224 622123456",
    experience: "+5 years",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    image: "/assets/images/mariam.png",
    name: "Mariam Camara",
    profession: "Rheumatologist",
    contact: "+224 622123456",
    experience: "+5 years",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    image: "/assets/images/soumaila.jpg",
    name: "Soumaila Haidara",
    profession: "Psychiatrist",
    contact: "+224 622123456",
    experience: "+5 years",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    image: "/assets/images/issa.jpg",
    name: "Mandjou Doumbouya",
    profession: "Cardiologist",
    contact: "+224 622123456",
    experience: "+5 years",
    rating: "⭐⭐⭐⭐⭐",
  },
];

export const StatusIcon = {
  scheduled: "/assets/icons/check.svg",
  pending: "/assets/icons/pending.svg",
  cancelled: "/assets/icons/cancelled.svg",
};