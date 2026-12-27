import { test } from "../fixtures/fixtures";
import { apiLogin, studentCreateCourse403 } from "../support/helpers";

test.describe("admin-student-actions", async () => {
  test("403 when student try to create course", async ({ request }) => {
    await test.step("student logged in with api", async () => {
      await apiLogin(request, "student");
    });
    await test.step("student create course with 403", async () => {
      await studentCreateCourse403(request);
    });
  });
});
