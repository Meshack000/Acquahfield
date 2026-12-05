export type StaffMember = {
  name: string;
  role: string;
  grade?: string;
  image?: string;
};

export type StaffSection = {
  title: string;
  description: string;
  members: StaffMember[];
};

// Headmaster
export const headmaster: StaffMember = {
  name: "Mr. Kwame Osei",
  role: "Headmaster",
  image: "/staff/kwame-osei.jpg",
};

// Teaching staff by grade level
export const grade7Teachers: StaffMember[] = [
  {
    name: "Ms. Ama Mensah",
    role: "Grade 7 Teacher",
    image: "/staff/ama-mensah.jpg",
  },
  {
    name: "Mr. Kwaku Osei",
    role: "Grade 7 Teacher",
    image: "/staff/kwaku-osei.jpg",
  },
];

export const grade56Teachers: StaffMember[] = [
  {
    name: "Ms. Efua Abrefa",
    role: "Grade 5 Teacher",
    image: "/staff/efua-abrefa.jpg",
  },
  {
    name: "Mr. Kofi Boakye",
    role: "Grade 6 Teacher",
    image: "/staff/kofi-boakye.jpg",
  },
];

export const primaryTeachers: StaffMember[] = [
  {
    name: "Ms. Ama Osei",
    role: "Creche Teacher",
    image: "/staff/ama-osei.jpg",
  },
  {
    name: "Ms. Akosua Adjei",
    role: "Kindergarten Teacher",
    image: "/staff/akosua-adjei.jpg",
  },
  {
    name: "Mr. Kweku Asante",
    role: "Grade 1 Teacher",
    image: "/staff/kweku-asante.jpg",
  },
  {
    name: "Ms. Ama Yeboah",
    role: "Grade 2 Teacher",
    image: "/staff/ama-yeboah.jpg",
  },
  {
    name: "Mr. Kofi Baiden",
    role: "Grade 3 Teacher",
    image: "/staff/kofi-baiden.jpg",
  },
];