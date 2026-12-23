import { Page } from 'playwright';
import { expect } from "playwright/test";
import { envConfig } from '../utils/env'; 
import path from "path";
import fs from "fs";
import { Db } from 'mongodb';

export class RegistrationPage {

    constructor(private page: Page) {

    }

    async navigate() {
        await this.page.goto(envConfig.baseURL);
    }

    async verifyHomepage() {
        await expect(this.page.locator("img[src='/static/images/home/logo.png']")).toBeVisible();
    }

    async clickSignUpLink() {
        await this.page.getByRole("link", { name: "Signup / Login" }).click();
    }

    async verifySignUpPage() {
        await expect(this.page.getByText("New User Signup!")).toBeVisible();
    }

    async enterUsernameAndEmail(name: string, email: string) {
        await this.page.getByPlaceholder("Name").fill(name);
        const signupEmail = this.page.locator(".signup-form").getByPlaceholder("Email Address");
        await signupEmail.fill(email);
    }

    async clickSignUpButton() {
        await this.page.getByRole("button", { name: "Signup" }).click();
    }

    async verifyAccountInfoPage() {
        await expect(this.page.getByText("Enter Account Information")).toBeVisible();
    }

    async enterAccountInfo(title: string, name: string, email: string, password: string, Day: string, Month: string, Year: string) {
        await this.page.getByRole("radio", { name: title }).check();
        await expect(this.page.getByLabel("Name").nth(0)).toHaveValue(name);
        await expect(this.page.getByLabel("Email")).toHaveValue(email);
        await this.page.getByLabel("Password").fill(password);
        await this.page.locator("#days").selectOption(Day);
        await this.page.locator("#months").selectOption(Month);
        await this.page.locator("#years").selectOption(Year);
    }

    async selectNewsletterCheckbox() {
        await this.page.getByRole("checkbox", { name: "Sign up for our newsletter!" }).check();
    }

    async selectSpecialOffersCheckbox() {
        await this.page.getByRole("checkbox", { name: "Receive special offers from our partners!" }).check();
    }

    async enterAddressInfo(firstName: string, lastName: string, company: string, address: string, address2: string, country: string, state: string, city: string, zipcode: string, mobileNumber: string) {
        await this.page.getByLabel("First name").fill(firstName);
        await this.page.getByLabel("Last name").fill(lastName);
        await this.page.getByRole('textbox', { name: 'Company' }).nth(0).fill(company);
        await this.page.getByLabel("Address").nth(0).fill(address);
        await this.page.getByLabel("Address 2").nth(0).fill(address2);
        await this.page.getByLabel("Country").selectOption(country);
        await this.page.getByLabel("State").nth(0).fill(state);
        await this.page.getByLabel("City").nth(0).fill(city);
        await this.page.locator("input[id='zipcode']").nth(0).fill(zipcode);
        await this.page.getByLabel("Mobile Number").nth(0).fill(mobileNumber);
    }

    async clickCreateAccountButton() {
        await this.page.getByRole("button", { name: "Create Account" }).click();
    }

    async verifyAccountCreatedMessage() {
        await expect(this.page.getByText(" has been successfully created!")).toBeVisible();
    }

    async clickContinueButton() {
        await this.page.getByRole("link", { name: "Continue" }).click();
    }

    async verifyUserLoggedIn() {
        await expect(this.page.getByText("Logged in as")).toBeVisible();
    }

    async clickDeleteAccountButton() {
        await this.page.getByRole("link", { name: " Delete Account" }).click();
    }

    async verifyAccountDeletedMessage() {
        await expect(this.page.getByText("Account Deleted!")).toBeVisible();
    }

    async middleClickProductsLink(): Promise<Page> {
        const newPagePromise = this.page.context().waitForEvent('page');
        await this.page.getByRole("link", { name: " Products" }).click({ button: 'middle' });
        const newPage = await newPagePromise;
        await newPage.waitForLoadState();
        await newPage.bringToFront();
        return newPage;
    }

    async verifyProductsPage(productsPage: Page) {
        await expect(productsPage.getByText("All Products")).toBeVisible();
    }

    async enterEmailAndPasswordInLoginSection(email: string, password: string) {
        await this.page.locator("form[action='/login']").getByPlaceholder("Email Address").fill(email);
        await this.page.locator("form[action='/login']").getByPlaceholder("Password").fill(password);
    }

    async clickLoginButton() {
        await this.page.getByRole("button", { name: "Login" }).click();
    }

    async verifyLoggedInPage() {
        await expect(this.page.getByText("Logged in as")).toBeVisible();
    }

    async addProductToCart() {
        const firstProduct = this.page.locator(".product-image-wrapper").first();
        await firstProduct.hover();
        //await firstProduct.getByRole("link", { name: "Add to cart" }).click();
        const addToCart = firstProduct.locator('.product-overlay a.add-to-cart').first();
        await addToCart.waitFor({ state: 'visible' });
        await addToCart.click();
        await expect(this.page.getByText("Your product has been added to cart.")).toBeVisible();
        await this.page.getByRole("link", { name: "View Cart" }).click();
        await expect(this.page).toHaveURL('https://automationexercise.com/view_cart');

        await this.page.getByText("Proceed To Checkout").click();
        await expect(this.page).toHaveURL('https://automationexercise.com/checkout');

        await this.page.getByRole("link", { name: "Place Order" }).click();
        await expect(this.page).toHaveTitle('Automation Exercise - Payment');
    }

    async placeOrder(cardName: string, cardNumber: string, cvc: string, expirationMonth: string, expirationYear: string) {
        await this.page.locator("input[name='name_on_card']").fill(cardName);
        await this.page.locator("input[name='card_number']").fill(cardNumber);
        await this.page.locator("input[name='cvc']").fill(cvc);
        await this.page.locator("input[name='expiry_month']").fill(expirationMonth);
        await this.page.locator("input[name='expiry_month']").press('Tab');
        await this.page.getByPlaceholder("YYYY").pressSequentially(expirationYear);
        await this.page.getByRole("button", { name: "Pay and Confirm Order" }).click();

        await expect(this.page.getByText("Order Placed!")).toBeVisible();
    }

    async downloadInvoice() {

        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole("link", { name: "Download Invoice" }).click();
        const download = await downloadPromise;
        const downloadPath = path.resolve(__dirname, "../downloads", download.suggestedFilename());
        await download.saveAs(downloadPath);

        const downloadedFile = fs.statSync(downloadPath);
        expect(downloadedFile.size).toBeGreaterThan(0);

        const downloadedFileContent = fs.readFileSync(downloadPath, 'utf-8');
        expect(downloadedFileContent).toContain("Your total purchase amount is");
    }

    async addProductsToCart() {
        const firstProduct = this.page.locator(".product-image-wrapper").first();
        await firstProduct.hover();

        const addToCart_1 = firstProduct.locator('.product-overlay a.add-to-cart').first();
        await addToCart_1.waitFor({ state: 'visible' });
        await addToCart_1.click();

        await this.page.getByRole("button", { name: "Continue Shopping" }).click();

        const secondProduct = this.page.locator(".product-image-wrapper").nth(1);
        await secondProduct.hover();

        const addToCart_2 = secondProduct.locator('.product-overlay a.add-to-cart').first();
        await addToCart_2.waitFor({ state: 'visible' });
        await addToCart_2.click();
        await expect(this.page.getByText("Your product has been added to cart.")).toBeVisible();
        await this.page.getByRole("link", { name: "View Cart" }).click();
        await expect(this.page).toHaveURL('https://automationexercise.com/view_cart');

    }

    async verifyPrices() {
        const cart_rows = this.page.getByRole("row");
        const Bluetop = cart_rows.filter({ hasText: "Blue Top" });
        const Bluetop_price = await Bluetop.getByRole("cell").nth(4).innerText();
        expect(Bluetop_price).toBe("Rs. 500");

        const MenTshirt = cart_rows.filter({ hasText: "Men Tshirt" });
        const MenTshirt_price = await MenTshirt.getByRole("cell").nth(4).innerText();
        expect(MenTshirt_price).toBe("Rs. 400");
    }

    async navigateToDemoqa() {
        await this.page.goto("https://demoqa.com/frames");
    }

    async verifyFrames() {
        const frame = this.page.frameLocator("#frame1");
        await expect(frame.getByText("This is a sample page")).toBeVisible();

    }

    async navigateToDemoqaNestedFramespage() {
        await this.page.goto("https://demoqa.com/nestedframes");
    }

    async verifyNestedFramesPage() {
        const nestedFrame = this.page.frameLocator("#frame1").frameLocator("iframe[srcdoc]");
        await expect(nestedFrame.getByText("Child Iframe")).toBeVisible();
        
    }

    async readValuesFromMongoDB(database:Db) {
        const user = await database.collection('customer').findOne({ email: 'test@test.com' });
        console.log(user);
        expect(user?.name).toBe("tester");

    }

}