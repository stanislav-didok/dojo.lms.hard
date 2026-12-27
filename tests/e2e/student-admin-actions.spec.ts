import { test } from "../fixtures/fixtures";
import { studentPassword, studentUsername } from "../pages/test-data/test-data";

test.describe("admin-student-actions", async () => {
  test("student check that admin functional is not available", async ({
    loginPage,
    dashboardPage,
    adminPage,
  }) => {
    await test.step("student succesfully login with provided data", async () => {
      await loginPage.open();
      await loginPage.login(studentUsername, studentPassword);
      await loginPage.studentLoginSuccessfulCheck();
    });
    await test.step("student do not see link from admin interface", async () => {
      await dashboardPage.adminCoursesLinkNotAvailable();
      await adminPage.open();
      await dashboardPage.userIsOnDashboardPage();
      await dashboardPage.adminCoursesLinkNotAvailable();
    });
  });
});
