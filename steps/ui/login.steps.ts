import { Given, Then } from '@cucumber/cucumber';
import { LoginPage } from '../../pages/LoginPage';
import { CustomWorld } from '../../utils/world';

let loginPage: LoginPage;

Given('user opens the login page', async function (this: CustomWorld) {
  loginPage = new LoginPage(this.page);
  await loginPage.navigate();
});

Then('login page should be displayed correctly', async function () {
  await loginPage.validateLoginPage();
});
