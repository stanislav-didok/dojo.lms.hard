import { expect } from "@playwright/test";
import {
  RegistrationData,
  registrationEmail,
  registrationPassword,
} from "../test-data/test-data";
import { BasePage } from "./BasePage";

export class RegistrationPage extends BasePage {
  path = "/sign-up";
  registration = async (name: string, email: string, password: string) => {
    await this.page.getByRole("textbox", { name: "Ім’я" }).fill(name);
    await this.page.getByRole("textbox", { name: "Email" }).fill(email);
    await this.page
      .getByRole("textbox", { name: "Пароль" })
      .fill(password ?? "");
    await this.page.getByRole("button", { name: "Зареєструватися" }).click();
  };
  registrationWithInvalidData = async ({
    name,
    email,
    password,
    error,
  }: RegistrationData) => {
    await this.registration(name, email, password);
    await expect(this.page).toHaveURL("/sign-up");
    if (error) {
      await expect(this.page.getByText(error)).toBeVisible();
    }
  };
  registrationWithValidData = async () => {
    await this.registration(
      "stanislav-tester",
      registrationEmail(),
      registrationPassword,
    );
    await expect(
      this.page.getByRole("heading", { name: "Моє навчання", level: 1 }),
    ).toBeVisible();
  };
}
