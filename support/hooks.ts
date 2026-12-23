import { BeforeAll, Before, AfterStep, After, AfterAll, setDefaultTimeout } from '@cucumber/cucumber';
import { CustomWorld } from './world';
import { APIRequestContext, Browser, chromium, request } from 'playwright';
import { RegistrationPage } from '../pages/RegistrationPage';
import { ContactUsPage } from '../pages/ContactUsPage';
import { PageObjectManager } from '../pages/PageObjectManager';
import { Db } from 'mongodb';
import { connectMongoDB, disconnectMongoDB } from '../utils/mongo';
import { CreateUser } from '../apis/CreateAccount';
import { getToken } from '../utils/AuthToken';
import { envConfig } from '../utils/env';

let browser: Browser;
let database: Db;
let apiContext: APIRequestContext;

setDefaultTimeout(30_000);

BeforeAll(async function () {
    //browser = await chromium.launch({ headless: false, slowMo: 1000 });
    browser = await chromium.launch({ headless: true });
    database = await connectMongoDB();    

    const unauthenticatedApiContext = await request.newContext({ 
        baseURL: envConfig.authBaseURL, 
        extraHTTPHeaders: { "Content-Type": "application/json" } 
    });

    const authToken = await getToken(unauthenticatedApiContext, "/auth/login", "emilys", "emilyspass");

    console.log(authToken);

    apiContext = await request.newContext({ 
        baseURL: envConfig.apiBaseURL, 
        extraHTTPHeaders: { "Content-Type": "application/x-www-form-urlencoded", "Authorization": `Bearer ${authToken}` } 
    });

})

Before(async function (this: CustomWorld, { pickle }) {
    this.browser = browser;
    this.database = database;
    const useSavedLogin = pickle.tags.some(tag => tag.name === "@authenticated");
    const contextOptions = useSavedLogin ? { storageState: '../utils/auth.json' } : {};

    this.context = await this.browser.newContext(contextOptions);
    this.page = await this.context.newPage();
    this.pages = new PageObjectManager(this.page);
    this.apiContext = apiContext;
    this.createUser = new CreateUser(this.apiContext);

})

AfterStep(async function (this: CustomWorld, { pickleStep }) {
    if (this.page) {
        const screenshot = await this.page.screenshot({ fullPage: true });
        const fileName = `${pickleStep.text.replace(/[<>:"/\\|?*]/g, '_')}.png`;
        this.attach(screenshot, { mediaType: 'image/png', fileName });
    }
})

After(async function (this: CustomWorld) {
    await this.page?.close();
    await this.context?.close();
})

AfterAll(async function () {
    await browser?.close();
    await disconnectMongoDB();
})
