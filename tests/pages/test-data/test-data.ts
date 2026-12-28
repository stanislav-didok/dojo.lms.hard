import { faker } from "@faker-js/faker";

export const courseText = faker.lorem.paragraph(1);
export const courseCategory = faker.lorem.word();
export const studentUsername = "student@dojo.test";
export const studentPassword = "Student-demo-2026!";
export const wrongPassword = "123123123";
export const adminUsername = "admin@dojo.test";
export const adminPassword = "Admin-demo-2026!";
export const registrationEmail = () => faker.internet.email();
export const registrationPassword = faker.internet.password();
export const courseTitle = () => `Курс: ${faker.string.uuid()}`;
export const defaultCourseTitle = "Перші кроки в автоматизації";

export type CourseData = {
  title: string;
  text: string;
  category: string;
};

export type RegistrationData = {
  title: string;
  name: string;
  email: string;
  password: string;
  error?: string;
};

export type LoginData = {
  email: string;
  password: string;
  role: "student" | "admin";
};

export type SearchData = {
  title: string;
  query: string;
  category: string;
  found: boolean;
};

export const invalidValues = [
  {
    title: "invalid name",
    name: "  ",
    email: "yxc@gm.com",
    password: registrationPassword,
    error: "Вкажіть ім’я",
  },
  {
    title: "invalid email",
    name: "stanislav-tester",
    email: "yxc@yxc",
    password: registrationPassword,
    error: "Вкажіть коректний email",
  },
  {
    title: "invalid password",
    name: "stanislav-tester",
    email: "yxc@yxc",
    password: "",
  },
];

export const loginData: LoginData[] = [
  {
    role: "student",
    email: studentUsername,
    password: studentPassword,
  },
  {
    role: "admin",
    email: adminUsername,
    password: adminPassword,
  },
];

export const searchData: SearchData[] = [
  {
    title: "random query and automatisation category",
    query: "123",
    category: "Автоматизація",
    found: false,
  },
  {
    title: "blank query and all categories",
    query: "",
    category: "",
    found: true,
  },
  {
    title: "blank query with automatisation category",
    query: "",
    category: "Автоматизація",
    found: true,
  },
];
