const { test, expect } = require('@playwright/test');
const { SweetPage } = require('../pages/SweetPage');

test.describe('Sweet Shop Automation', () => {

  // TC_01
  test('Verify successful login', async ({ page }) => {
    const sweetPage = new SweetPage(page);
    await sweetPage.goToLogin();
    await sweetPage.login('test@student.com', 'password123');
    
    await expect(page).toHaveURL('https://sweetshop.netlify.app/');
  });

  // TC_02
  test('Should show error for wrong credentials', async ({ page }) => {
    const sweetPage = new SweetPage(page);
    await sweetPage.goToLogin();
    await sweetPage.login('wrong@user.com', '1234');
    
    const errorMsg = page.locator('.alert-danger');
    await expect(errorMsg).toBeVisible();
  });

  // TC_03
  test('Add an item to the basket', async ({ page }) => {
    const sweetPage = new SweetPage(page);
    await page.goto('https://sweetshop.netlify.app/');
    await sweetPage.basketBtn.click();
    
    await expect(sweetPage.basketCount).toHaveText('1');
  });

  // TC_04
  test('Verify checkout form fields are required', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/basket');
    const checkoutBtn = page.locator('button:has-text("Checkout")');
    await checkoutBtn.click();
    
    const firstName = page.locator('#name');
    const isValid = await firstName.evaluate(node => node.checkValidity());
    expect(isValid).toBe(false);
  });

  //TC_6
  test('Verify navigation to Sweets page', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/');
    await page.click('text=Sweets');
    await expect(page).toHaveURL(/.*sweets/);
  });
});