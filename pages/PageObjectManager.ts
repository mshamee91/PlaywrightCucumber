import { RegistrationPage } from "./RegistrationPage";
import { ContactUsPage } from "./ContactUsPage";
import { Page } from "playwright";

export class PageObjectManager {

    private _registrationPage?: RegistrationPage;
    private _contactUsPage?: ContactUsPage;

    constructor(private page: Page) { }

    get registrationPage(): RegistrationPage {
        return this._registrationPage ??= new RegistrationPage(this.page);
    }

    get contactUsPage(): ContactUsPage {
        return this._contactUsPage ??= new ContactUsPage(this.page);
    }
}