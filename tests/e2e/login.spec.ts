import { test } from "../fixtures/fixtures";
import {
  loginData,
  studentUsername,
  wrongPassword,
} from "../pages/test-data/test-data";

test.describe("login - fixture", () => {
  for (const data of loginData) {
    test(`succesfull login as ${data.role}`, async ({ loginPage }) => {
      await test.step("open sign-in page", async () => {
        await loginPage.open();
      });
      await test.step("login with selected data", async () => {
        await loginPage.login(data.email, data.password);
      });
      await test.step("successful login check", async () => {
        await loginPage.loginByRole(data.role);
      });
    });
  }
  test("login with wrong password", async ({ loginPage }) => {
    await test.step("open sign-in page", async () => {
      await loginPage.open();
    });
    await test.step("login as student with invalid password", async () => {
      await loginPage.login(studentUsername, wrongPassword);
    });
    await test.step("validation message check", async () => {
      await loginPage.loginWithWrongDataCheck();
    });
  });

  test("user is still logged in after page reload", async ({
    loginAsStudent,
  }) => {
    await test.step("student reloading page", async () => {
      await loginAsStudent.reloadPage();
    });
    await test.step("student is still logged in check", async () => {
      await loginAsStudent.studentLoginSuccessfulCheck();
    });
  });

  test("logged out user cannot open dashboard", async ({
    loginAsStudent,
    dashboardPage,
  }) => {
    await test.step("student is logged out", async () => {
      await loginAsStudent.logout();
    });
    await test.step("student is logged out check", async () => {
      await loginAsStudent.userIsLoggedOut();
    });
    await test.step("student goes to dashboard page", async () => {
      await dashboardPage.open();
    });
    await test.step("dashboard is not available", async () => {
      await loginAsStudent.userIsLoggedOut();
    });
  });
});
