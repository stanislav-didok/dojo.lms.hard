import { test } from "../fixtures/fixtures";
import {
  adminPassword,
  adminUsername,
  studentPassword,
  studentUsername,
} from "../pages/test-data/test-data";

test.describe("Admin publish and student checks course", () => {
  test("Admin publish a course with/without publish check; student checks the course visibility", async ({
    adminSession,
    studentSession,
    courseData,
  }) => {
    await test.step("Admin is logging in", async () => {
      await adminSession.loginPage.open();
      await adminSession.loginPage.login(adminUsername, adminPassword);
      await adminSession.loginPage.adminLoginSuccessfulCheck();
    });
    await test.step("Admin is create course draft", async () => {
      await adminSession.adminPage.navToAdminCourses();
      await adminSession.adminPage.courseCreate(courseData);
    });
    await test.step("Student is logging in", async () => {
      await studentSession.loginPage.open();
      await studentSession.loginPage.login(studentUsername, studentPassword);
      await studentSession.loginPage.studentLoginSuccessfulCheck();
    });
    await test.step("Student check that course is not available", async () => {
      await studentSession.courseStatusPage.open();
      await studentSession.courseStatusPage.courseIsNotVisibleCheck(
        courseData.title,
      );
    });
    await test.step("Admin publish the course", async () => {
      await adminSession.adminPage.coursePublish();
    });
    await test.step("Student checks that the course is available after page reload", async () => {
      await studentSession.courseStatusPage.reloadPage();
      await studentSession.courseStatusPage.courseIsVisibleCheck(
        courseData.title,
      );
    });
    await test.step("Admin deleting the course", async () => {
      await adminSession.adminPage.courseDelete();
    });
  });
});
