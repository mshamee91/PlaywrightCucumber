import { expect } from "@playwright/test";
import path from "path";
import { Page } from "playwright";

export class ContactUsPage {
    constructor(private page: Page) { }

    async navigateToContactUsPage() {
        await this.page.getByRole("link", { name: "Contact us" }).click();
    }

    async verifyContactUsPage() {
        await expect(this.page.getByText("Get In Touch")).toBeVisible();
    }

    async enterContactDetails(name: string, email: string, subject: string, message: string) {
        await this.page.getByPlaceholder("Name").fill(name);
        await this.page.locator("input[placeholder='Email']").fill(email);
        await this.page.getByPlaceholder("Subject").fill(subject);
        await this.page.getByPlaceholder("Your Message Here").fill(message);
    }

    async uploadFile(){
        const filepath = path.resolve(__dirname,'../testdata/testing.txt')
        await this.page.locator("input[name='upload_file']").setInputFiles(filepath);
    }

    async clickSubmitButton(){
        await this.page.getByRole("button", { name: "Submit" }).click();
    }

    acceptAlert(){
        this.page.once("dialog",async (dialog) =>{
            await dialog.accept();
        });
    }

    async verifySuccessMessage(){
        await expect(this.page.getByText("Get In Touch")).toBeVisible();
    }
}

