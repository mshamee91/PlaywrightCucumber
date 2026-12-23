import {World, IWorldOptions, setWorldConstructor} from "@cucumber/cucumber";
import { APIRequestContext, APIResponse, Browser, BrowserContext, Page } from "playwright";
import { RegistrationPage } from '../pages/RegistrationPage';
import { ContactUsPage } from '../pages/ContactUsPage';
import { CreateUser } from '../apis/CreateAccount';
import { PageObjectManager } from "../pages/PageObjectManager";
import { Db } from "mongodb";


export class CustomWorld extends World {
    browser!: Browser;
    context!: BrowserContext; 
    page!: Page;
    productsPage!: Page;
    pages!:PageObjectManager;
    database!:Db;
    apiContext!:APIRequestContext;
    createUser!:CreateUser;
    apiResponse?:APIResponse;
    responseBody?:any;
    
  constructor(options: IWorldOptions) {
    super(options);
  }
}
  
  setWorldConstructor(CustomWorld);