import { test } from "../fixtures/fixtures";
import {
  loginData,
  studentUsername,
  wrongPassword,
} from "../pages/test-data/test-data";

test.describe("login - fixture", () => {
  for (const data of loginData) {
    test(`succesfull login as ${data.role}`, async ({ loginPage }) => {
      await loginPage.open();
      await loginPage.login(data.email, data.password);
      await loginPage.loginByRole(data.role);
    });
  }
  test("login with wrong password", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(studentUsername, wrongPassword);
    await loginPage.loginWithWrongDataCheck();
  });

  test("user is still logged in after page reload", async ({
    loginAsStudent,
  }) => {
    await loginAsStudent.reloadPage();
    await loginAsStudent.studentLoginSuccessfulCheck();
  });

  test("logged out user cannot open dashboard", async ({
    loginAsStudent,
    dashboardPage,
  }) => {
    await loginAsStudent.logout();
    await loginAsStudent.userIsLoggedOut();
    await dashboardPage.open();
    await loginAsStudent.userIsLoggedOut();
  });
});
