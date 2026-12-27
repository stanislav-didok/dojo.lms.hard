import { test } from "../fixtures/fixtures";
import { invalidValues } from "../pages/test-data/test-data";

test.describe("registration - fixture", () => {
  test("registration", async ({ registrationPage }) => {
    await test.step("student: succseed registration", async () => {
      await registrationPage.open();
      await registrationPage.registrationWithValidData();
    });
  });
  for (const data of invalidValues) {
    test(`student: registration with ${data.title}`, async ({
      registrationPage,
    }) => {
      await test.step("open sign-up form", async () => {
        await registrationPage.open();
      });
      await test.step("submit invalid data and stay on sign-up", async () => {
        await registrationPage.registrationWithInvalidData(data);
      });
    });
  }
});
