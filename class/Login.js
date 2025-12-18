exports.LoginPage = class LoginPage {

    constructor(page) {

        this.page = page

        this.username_texbox = this.page.getByLabel('Username or Email Address')
        this.password_texbox = this.page.getByLabel('Password', { exact: true })
        this.login_button = this.page.getByRole('button', { name: 'Log In' })
    }

    async goToLoginPage() {
        await this.page.goto('http://localhost:8282/wp-login.php');
    }

    async loginToLite(username, password) {

        await this.username_texbox.fill(username)
        await this.password_texbox.fill(password)
        await this.login_button.click()


    }

}