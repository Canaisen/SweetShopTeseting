class SweetPage {
  constructor(page) {
    this.page = page;
    // Locators
    this.loginLink = page.locator('text=Login');
    this.emailInput = page.locator('#email');
    this.passInput = page.locator('#password');
    this.loginBtn = page.locator('button[type="submit"]');
    this.basketBtn = page.locator('.card-footer .btn').first();
    this.basketCount = page.locator('.basket-count');
  }

  async goToLogin() {
    await this.page.goto('https://sweetshop.netlify.app/login');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passInput.fill(password);
    await this.loginBtn.click();
  }
}
module.exports = { SweetPage };