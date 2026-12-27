import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CourseStatusPage extends BasePage {
  path = "/courses";

  courseIsVisibleCheck = async (title: string) => {
    await expect(
      this.page.getByRole("link", { name: title, exact: true }),
    ).toBeVisible();
  };
  courseIsNotVisibleCheck = async (title: string) => {
    await expect(
      this.page.getByRole("link", { name: title, exact: true }),
    ).not.toBeVisible();
  };
}
