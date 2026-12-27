import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  path = "/dashboard";

  adminCoursesLinkNotAvailable = async () => {
    await expect(
      this.page.getByRole("link", { name: "Керування курсами" }),
    ).toHaveCount(0);
  };

  userIsOnDashboardPage = async () => {
    await expect(this.page).toHaveURL("/dashboard");
  };
}
