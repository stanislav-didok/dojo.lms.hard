import { test as setup } from "@playwright/test";
import { apiLogin, studentStatePath } from "./support/helpers";

setup("authenticate student", async ({ request }) => {
  await apiLogin(request, "student");
  await request.storageState({ path: studentStatePath });
});
