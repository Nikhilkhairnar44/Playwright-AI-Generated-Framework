import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  heading = this.page.getByRole('heading', { name: 'Login Page' });
  username = this.page.getByRole('textbox', { name: /username/i });
  password = this.page.getByRole('textbox', { name: /password/i });
  loginButton = this.page.getByRole('button', { name: /login/i });

  async navigate() {
    await this.page.goto('/login');
  }

  async validateLoginPage() {
    await expect(this.heading).toBeVisible();
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }
}
