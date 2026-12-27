import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SearchPage extends BasePage {
  path = "/courses";

  openCoursesCatalogCheck = async () => {
    await this.open();
    await expect(
      this.page.getByRole("heading", { name: "Курси", exact: true }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("button", { name: "Знайти", exact: true }),
    ).toBeVisible();
  };
  searchPerform = async (query: string, category: string) => {
    await this.page.getByLabel("Пошук", { exact: true }).fill(query);
    if (category) {
      await this.page.getByLabel("Категорія").selectOption(category);
    }
    await this.page
      .getByRole("button", { name: "Знайти", exact: true })
      .click();
  };
  searchResultCheck = async (found: boolean, title: string) => {
    if (found) {
      await expect(
        this.page.getByRole("article").filter({ hasText: title }),
      ).toBeVisible();
    } else {
      await expect(
        this.page.getByText("Курсів не знайдено. Спробуйте інший запит.", {
          exact: true,
        }),
      ).toBeVisible();
    }
  };
}
