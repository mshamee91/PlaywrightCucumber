import { CustomWorld } from "../support/world";
import { Given, When, Then } from "@cucumber/cucumber";
// Given I am on contact us page
// When I enter Name "<Name>", Email "<Email>", Subject "<Subject>" and Message "<Message>"
// And I upload a file
// And I click on Submit button
// And I click ok in popup alert
// Then Success message is displayed

Given("I am on contact us page", async function (this: CustomWorld) {
    await this.pages.contactUsPage.navigateToContactUsPage();

});

When("I enter Name {string}, Email {string}, Subject {string} and Message {string}", async function (this: CustomWorld, name: string, email: string, subject: string, message: string) {
    await this.pages.contactUsPage.enterContactDetails(name, email, subject, message);

});

When("I upload a file", async function (this: CustomWorld) {
    await this.pages.contactUsPage.uploadFile();

});

When("I click ok in popup alert", async function (this: CustomWorld) {
    this.pages.contactUsPage.acceptAlert();

});

When("I click on Submit button", async function (this: CustomWorld) {
    await this.pages.contactUsPage.clickSubmitButton();

});

Then("Success message is displayed", async function (this: CustomWorld) {
    await this.pages.contactUsPage.verifySuccessMessage();

});



