import {
  headmasterImg,
  teacher1,
  teacher2,
  teacher3,
  teacher4,
  teacher5,
  teacher6,
  img,
} from "@/lib/images";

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
  image: headmasterImg,
};

// Teaching staff by grade level
export const grade7Teachers: StaffMember[] = [
  {
    name: "Ms. Ama Mensah",
    role: "Grade 7 Teacher",
    image: teacher1,
  },
  {
    name: "Mr. Kwaku Osei",
    role: "Grade 7 Teacher",
    image: teacher2,
  },
];

export const grade56Teachers: StaffMember[] = [
  {
    name: "Ms. Efua Abrefa",
    role: "Grade 5 Teacher",
    image: teacher3,
  },
  {
    name: "Mr. Kofi Boakye",
    role: "Grade 6 Teacher",
    image: teacher4,
  },
];

export const primaryTeachers: StaffMember[] = [
  {
    name: "Ms. Ama Osei",
    role: "Creche Teacher",
    image: teacher5,
  },
  {
    name: "Ms. Akosua Adjei",
    role: "Kindergarten Teacher",
    image: teacher6,
  },
  {
    name: "Mr. Kweku Asante",
    role: "Grade 1 Teacher",
    image: img.facade,
  },
  {
    name: "Ms. Ama Yeboah",
    role: "Grade 2 Teacher",
    image: img.classroomCollab,
  },
  {
    name: "Mr. Kofi Baiden",
    role: "Grade 3 Teacher",
    image: img.classroomStudy,
  },
];