import { Locator, Page } from "@playwright/test";

export class LoginPage {

  page: Page;
  usernameInput: Locator;
  passwordInput: Locator;
  loginButton: Locator;
  errorMessage: Locator;


  constructor(page: Page) {
    this.page = page;
    this.usernameInput = this.page.locator("[data-qa='login-email']");
    this.passwordInput = this.page.locator("[data-qa='login-password']");
    this.loginButton = this.page.locator("[data-qa='login-button']");
    this.errorMessage = this.page.locator(".login-form p");
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage(): Promise<string | null> {
    return await this.errorMessage.textContent();
  }


}