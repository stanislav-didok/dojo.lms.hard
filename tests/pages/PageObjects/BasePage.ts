import { Page } from "@playwright/test";

export class BasePage {
  page: Page;
  path = "/";

  constructor(page: Page) {
    this.page = page;
  }

  open = async () => {
    await this.page.goto(this.path);
  };

  logout = async () => {
    await this.page.getByRole("button", { name: "Вийти" }).click();
  };

  reloadPage = async () => {
    await this.page.reload();
  };
}
