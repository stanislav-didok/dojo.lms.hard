import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  path = "/sign-in";
  login = async (username: string, password: string) => {
    await this.page.getByRole("textbox", { name: "Email" }).fill(username);
    await this.page.getByRole("textbox", { name: "Пароль" }).fill(password);
    await this.page.getByRole("button", { name: "Увійти" }).click();
  };

  adminLoginSuccessfulCheck = async () => {
    await expect(
      this.page.getByRole("link", { name: "Керування курсами" }),
    ).toHaveAttribute("href", "/admin/courses");
  };
  studentLoginSuccessfulCheck = async () => {
    await expect(
      this.page.getByRole("heading", { name: "Моє навчання" }),
    ).toBeVisible();
  };

  loginWithWrongDataCheck = async () => {
    await expect(
      this.page.getByText("Неправильний email або пароль", { exact: true }),
    ).toBeVisible();
  };

  loginByRole = async (role: "student" | "admin") => {
    if (role === "student") {
      await this.studentLoginSuccessfulCheck();
    } else {
      await this.adminLoginSuccessfulCheck();
    }
  };

  userIsLoggedOut = async () => {
    await expect(this.page).toHaveURL("/sign-in");
  };
}
