import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test.describe('Sauce Demo Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Valid login with standard user', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    expect(page.url()).toContain('/inventory.html');
  });
    
  test('Valid login with problem user', async ({ page }) => {
    await loginPage.login('problem_user', 'secret_sauce');
    expect(page.url()).toContain('/inventory.html');
  });

  test('Valid login with performance glitch user', async ({ page }) => {
    await loginPage.login('performance_glitch_user', 'secret_sauce');
    expect(page.url()).toContain('/inventory.html');
  });

  test('Login with invalid username shows error', async () => {
    await loginPage.login('invalid_user', 'secret_sauce');
    await loginPage.expectErrorMessage('Epic sadface: Username and password do not match any user in this service');
  });

  test('Login with invalid password shows error', async () => {
    await loginPage.login('standard_user', 'wrong_password');
    await loginPage.expectErrorMessage('Epic sadface: Username and password do not match any user in this service');
  });

  test('Login with empty username shows error', async () => {
    await loginPage.login('', 'secret_sauce');
    await loginPage.expectErrorMessage('Epic sadface: Username is required');
  });

  test('Login with empty password shows error', async () => {
    await loginPage.login('standard_user', '');
    await loginPage.expectErrorMessage('Epic sadface: Password is required');
  });

  test('Login page elements are visible on load', async ({ page }) => {
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('Login button is enabled', async () => {
    await expect(loginPage.loginButton).toBeEnabled();
  });

  test('Username and password fields accept input', async () => {
    await loginPage.usernameInput.fill('standard_user');
    await loginPage.passwordInput.fill('secret_sauce');
    
    const username = await loginPage.usernameInput.inputValue();
    const password = await loginPage.passwordInput.inputValue();
    
    expect(username).toBe('standard_user');
    expect(password).toBe('secret_sauce');
  });

  test('User can clear login inputs', async () => {
    await loginPage.usernameInput.fill('standard_user');
    await loginPage.passwordInput.fill('secret_sauce');
    
    await loginPage.clearInputs();
    
    const username = await loginPage.usernameInput.inputValue();
    const password = await loginPage.passwordInput.inputValue();
    
    expect(username).toBe('');
    expect(password).toBe('');
  });

});
