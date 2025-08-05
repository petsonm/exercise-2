import {test, expect} from '@playwright/test';

// Hook to navigate to the login page before each test
test.beforeEach(async ({page}) => {
    await page.goto(' https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
});

test.describe('Exercise 2: Invalid Login', () => {
  // Invalid Username Scenario
  test('Invalid Username', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('invalid_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
  });
  // Invalid Password Scenario
  test('Invalid Password', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('invalid_password');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
  });
});

test.describe('Exercise 2: Shop', () => {
  // Hook to Login before each test
  test.beforeEach(async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
  });

  //Add Item to Cart and open cart
  test('Add Item to Cart and open cart', async ({ page }) => {
    const inventory_item = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light' });
    inventory_item.filter({ hasText: 'Add to cart' }).getByRole('button', { name: 'Add to cart' }).click();  
    await expect(inventory_item.filter({ hasText: 'Remove' }).getByRole('button', { name: 'Remove' })).toHaveText('Remove');
    await page.locator('#shopping_cart_container .shopping_cart_link').click();
    await expect(page.getByText('Your Cart')).toBeVisible();
    await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();
  });
  // Hook to Logout after the test
  test.afterEach(async ({ page }) => {
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});