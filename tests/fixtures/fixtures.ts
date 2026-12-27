import { faker } from "@faker-js/faker";
import { test as base } from "@playwright/test";
import { AdminPage } from "../pages/PageObjects/AdminPage";
import { CourseStatusPage } from "../pages/PageObjects/CourseStatusPage";
import { DashboardPage } from "../pages/PageObjects/DashboardPage";
import { LoginPage } from "../pages/PageObjects/LoginPage";
import { RegistrationPage } from "../pages/PageObjects/RegistrationPage";
import { SearchPage } from "../pages/PageObjects/SearchPage";
import { StudentPage } from "../pages/PageObjects/StudentPage";
import {
  adminPassword,
  adminUsername,
  courseCategory,
  CourseData,
  courseText,
  courseTitle,
  studentPassword,
  studentUsername,
} from "../pages/test-data/test-data";
import { apiLogin, createCourse, origin } from "../support/helpers";

type AdminSession = {
  loginPage: LoginPage;
  adminPage: AdminPage;
};

type StudentSession = {
  loginPage: LoginPage;
  studentPage: StudentPage;
  courseStatusPage: CourseStatusPage;
};

type MyFixtures = {
  registrationPage: RegistrationPage;
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  adminPage: AdminPage;
  studentPage: StudentPage;
  adminSession: AdminSession;
  studentSession: StudentSession;
  courseData: CourseData;
  loginAsAdmin: LoginPage;
  loginAsStudent: LoginPage;
  searchPage: SearchPage;
  courseApiCreate: { id: string; title: string; category: string };
};

export const test = base.extend<MyFixtures>({
  registrationPage: async ({ page }, use) => {
    const registrationPage = new RegistrationPage(page);

    await use(registrationPage);
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await use(loginPage);
  },
  dashboardPage: async ({ page }, use) => {
    const openDashboard = new DashboardPage(page);

    await use(openDashboard);
  },
  adminPage: async ({ page }, use) => {
    const adminPage = new AdminPage(page);

    await use(adminPage);
  },
  studentPage: async ({ page }, use) => {
    const studentPage = new StudentPage(page);

    await use(studentPage);
  },
  adminSession: async ({ browser }, use) => {
    const adminContext = await browser.newContext();
    const adminSession = await adminContext.newPage();
    await use({
      loginPage: new LoginPage(adminSession),
      adminPage: new AdminPage(adminSession),
    });
    await adminContext.close();
  },
  loginAsAdmin: async ({ loginPage }, use) => {
    await loginPage.open();
    await loginPage.login(adminUsername, adminPassword);
    await loginPage.studentLoginSuccessfulCheck();
    await use(loginPage);
  },
  studentSession: async ({ browser }, use) => {
    const studentContext = await browser.newContext();
    const studentSession = await studentContext.newPage();
    await use({
      loginPage: new LoginPage(studentSession),
      studentPage: new StudentPage(studentSession),
      courseStatusPage: new CourseStatusPage(studentSession),
    });
    await studentContext.close();
  },
  loginAsStudent: async ({ loginPage }, use) => {
    await loginPage.open();
    await loginPage.login(studentUsername, studentPassword);
    await loginPage.studentLoginSuccessfulCheck();
    await use(loginPage);
  },
  courseData: async ({}, use) => {
    const courseData = {
      title: courseTitle(),
      text: courseText,
      category: courseCategory,
    };

    await use(courseData);
  },
  searchPage: async ({ page }, use) => {
    const searchPage = new SearchPage(page);

    await use(searchPage);
  },
  courseApiCreate: async ({ request }, use) => {
    const courseApiTitle = "Курс " + faker.word.words(3);
    await apiLogin(request, "admin");
    const category = "Кат " + faker.lorem.words(3);
    const courseId = await createCourse(request, {
      title: courseApiTitle,
      category: category,
    });
    await use({ id: courseId, title: courseApiTitle, category: category });

    await request.delete("/api/courses/" + courseId, {
      headers: { Origin: origin },
      data: {},
    });
  },
});
