import { CustomWorld } from "../support/world";
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from '@playwright/test';

When('I create an account with endpoint {string} by passing Name {string}, Email {string}, Password {string}, Title {string}, Date of birth {string} {string} {string}, First name {string}, Last name {string}, Company {string}, Address1 {string}, Address2 {string}, Country {string}, State {string}, City {string}, Zipcode {string} and Mobile Number {string}', async function (this: CustomWorld,
    createAccountEndpoint: string, name: string, email: string, password: string, title: string, Day: string, Month: string, Year: string, firstName: string, lastName: string, company: string, address1: string, address2: string, country: string, state: string, city: string, zipcode: string, mobileNumber: string) {

    this.apiResponse = await this.createUser.createUser(createAccountEndpoint, name, email, password, title, Day, Month, Year, firstName, lastName, company, address1, address2, country, state, city, zipcode, mobileNumber);
});

Then('I get response status code as {int}', async function (this: CustomWorld, status: number) {
    expect(this.apiResponse?.status()).toBe(status);
});

Then('I get the responseCode as {int} and message as {string} in response', async function (this: CustomWorld, status: number, message: string) {
    this.responseBody = await this.apiResponse?.json();
    expect(this.responseBody.responseCode).toBe(status);
    expect(this.responseBody.message).toBe(message);
});

When('I get the created customer details with endpoint {string} and email {string}', async function (this: CustomWorld, getAccountEndpoint: string, email: string) {
    this.apiResponse = await this.createUser.getUser(getAccountEndpoint, email)
});

Then('I get the user name in response as {string}', async function (this: CustomWorld, name: string) {
    this.responseBody = await this.apiResponse?.json();
    expect(this.responseBody.user.name).toBe(name);
});