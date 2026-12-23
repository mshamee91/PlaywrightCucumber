import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from '../support/world';


Given("user navigates to AutomationExercise website", async function (this: CustomWorld) {
    await this.pages.registrationPage.navigate();
})

Given("verify home page is displayed", async function (this: CustomWorld) {
    await this.pages.registrationPage.verifyHomepage();

})

When(`user clicks on "Signup_Login" button`, async function (this: CustomWorld) {
    await this.pages.registrationPage.clickSignUpLink();
})


Then(`Verify "New User Signup!" is visible`, async function (this: CustomWorld) {
    await this.pages.registrationPage.verifySignUpPage();
})


When("user enters name {string} and email address {string}", async function (this: CustomWorld, name: string, email: string) {
    await this.pages.registrationPage.enterUsernameAndEmail(name, email);
})

When("user clicks on Signup button", async function (this: CustomWorld) {
    await this.pages.registrationPage.clickSignUpButton();
})

Then(`"ENTER ACCOUNT INFORMATION" is visible`, async function (this: CustomWorld) {
    await this.pages.registrationPage.verifyAccountInfoPage();
})

When("user fills Title {string}, Name {string}, Email {string}, Password {string} and Date of birth {string} {string} {string}", async function (this: CustomWorld, title: string, name: string, email: string, password: string, Day: string, Month: string, Year: string) {
    await this.pages.registrationPage.enterAccountInfo(title, name, email, password, Day, Month, Year);
})

When(`user select the checkbox "Sign up for our newsletter!"`, async function (this: CustomWorld) {
    await this.pages.registrationPage.selectNewsletterCheckbox();
})

When(`user select the checkbox "Receive special offers from our partners!"`, async function (this: CustomWorld) {
    await this.pages.registrationPage.selectSpecialOffersCheckbox();
})

When("user fill First name {string}, Last name {string}, Company {string}, Address {string}, Address2 {string}, Country {string}, State {string}, City {string}, Zipcode {string} and Mobile Number {string}", async function (this: CustomWorld, firstName: string, lastName: string, company: string, address: string, address2: string, country: string, state: string, city: string, zipcode: string, mobileNumber: string) {
    await this.pages.registrationPage.enterAddressInfo(firstName, lastName, company, address, address2, country, state, city, zipcode, mobileNumber);
})

When(`user click on "Create Account" button`, async function (this: CustomWorld) {
    await this.pages.registrationPage.clickCreateAccountButton();
})

Then(`verify that "ACCOUNT CREATED!" is visible`, async function (this: CustomWorld) {
    await this.pages.registrationPage.verifyAccountCreatedMessage();
})

When(`user clicks on "Continue" button`, async function (this: CustomWorld) {
    await this.pages.registrationPage.clickContinueButton();
})

Then(`verify that "Logged in as username" is visible`, async function (this: CustomWorld) {
    await this.pages.registrationPage.verifyUserLoggedIn();
})

When(`user clicks on "Delete Account" button`, async function (this: CustomWorld) {
    await this.pages.registrationPage.clickDeleteAccountButton();
})

Then(`verify that "ACCOUNT DELETED!" is visible`, async function (this: CustomWorld) {
    await this.pages.registrationPage.verifyAccountDeletedMessage();
})

When("middle click on Products link", async function (this: CustomWorld) {
    this.productsPage = await this.pages.registrationPage.middleClickProductsLink();
})

Then("verify products page is displayed in new tab", async function (this: CustomWorld) {
    if (!this.productsPage) {
        throw new Error("Products page was not opened");
    }

    await this.pages.registrationPage.verifyProductsPage(this.productsPage);
})


When("user enters email address {string} and password {string} in Login section", async function (this: CustomWorld, email: string, password: string) {
    await this.pages.registrationPage.enterEmailAndPasswordInLoginSection(email, password);
})

When(`user clicks on "Login" button`, async function (this: CustomWorld) {
    await this.pages.registrationPage.clickLoginButton();
})

Then("verify loggedin page is displayed", async function (this: CustomWorld) {
    await this.pages.registrationPage.verifyLoggedInPage();
})


Then("save the loggedin user session", async function (this: CustomWorld) {
    await this.context.storageState({ path: 'utils/auth.json' });
})

When("I add product to cart", async function (this: CustomWorld) {
    await this.pages.registrationPage.addProductToCart();
})

When("I place the order {string} {string} {string} {string} {string}", async function (this: CustomWorld, cardName: string, cardNumber: string, cvc: string, expirationMonth: string, expirationYear: string) {
    await this.pages.registrationPage.placeOrder(cardName, cardNumber, cvc, expirationMonth, expirationYear);
})

When("I download the invoice", async function (this: CustomWorld) {
    await this.pages.registrationPage.downloadInvoice();
})

When("I add products to cart", async function (this: CustomWorld) {
    await this.pages.registrationPage.addProductsToCart();
})

Then("verify the prices", async function (this: CustomWorld) {
    await this.pages.registrationPage.verifyPrices();
})

Given("user navigates to demoqa website", async function (this: CustomWorld) {
    await this.pages.registrationPage.navigateToDemoqa();
})

Then("verify frames in Frames page", async function (this: CustomWorld) {
    await this.pages.registrationPage.verifyFrames();
})

Given("user navigates to demoqa website nested frames page", async function (this: CustomWorld) {
    await this.pages.registrationPage.navigateToDemoqaNestedFramespage();
})

Then("verify text in nested frames page", async function (this: CustomWorld) {
    await this.pages.registrationPage.verifyNestedFramesPage();
})

Given("read values from mongodb", async function (this: CustomWorld) {
    await this.pages.registrationPage.readValuesFromMongoDB(this.database);
})