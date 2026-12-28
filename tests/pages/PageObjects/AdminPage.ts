import { expect } from "@playwright/test";
import { CourseData } from "../test-data/test-data";
import { BasePage } from "./BasePage";
import { ConfirmDialogPage } from "./ConfirmDialogPage";

export class AdminPage extends BasePage {
  path = "/admin/courses";
  confirmDialogPage = new ConfirmDialogPage(this.page);

  navHeadingCheck = async () => {
    await expect(
      this.page.getByRole("heading", {
        name: "Керування курсами",
        exact: true,
      }),
    ).toBeVisible();
  };

  navToAdminCourses = async () => {
    await this.page.getByRole("link", { name: "Керування курсами" }).click();
    await this.navHeadingCheck();
  };

  courseCreate = async ({ title, text, category }: CourseData) => {
    await this.navToAdminCourses();
    await this.page.getByRole("textbox", { name: "Назва курсу" }).fill(title);
    await this.page
      .getByRole("textbox", { name: "Опис курсу (Markdown)" })
      .fill(text);
    await this.page.getByRole("textbox", { name: "Категорія" }).fill(category);
    await this.page.getByRole("button", { name: "Створити курс" }).click();
    await expect(
      this.page.getByRole("heading", {
        name: "Налаштування курсу",
        exact: true,
      }),
    ).toBeVisible();
  };
  coursePublish = async () => {
    await this.page.getByRole("checkbox", { name: "Опубліковано" }).check();
    await this.page.getByRole("button", { name: "Зберегти курс" }).click();
    await expect(
      this.page.getByText("Збережено", { exact: true }),
    ).toBeVisible();
  };
  courseDelete = async () => {
    await this.confirmDialogPage.confirmDialog();
    await this.page.getByRole("button", { name: "Видалити курс" }).click();
    await this.navHeadingCheck();
  };
}
