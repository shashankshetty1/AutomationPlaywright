export class LoginPage {


 // Instead of writing all login-related actions directly inside your test case,
 // you create a separate class called LoginPage that contains everything 
 // related to the login page.   

    constructor(page) {
        this.page = page;

        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('.oxd-alert-content-text');
        this.errorSymbol = page.locator('.oxd-alert-content-icon');
    }

    async open() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

    }



async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

    // await this.page.waitForLoadState('networkidle');
    // await this.page.screenshot({ path: 'screenshot.png' });
}
}











