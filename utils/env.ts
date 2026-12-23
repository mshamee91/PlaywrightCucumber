import dotenv from 'dotenv';
import path from 'path';

dotenv.config({path:path.resolve(__dirname,"../.env")});

const currentEnv = process.env.ENV || "uat";

dotenv.config({path:path.resolve(__dirname,`../.env.${currentEnv}`)})

export const envConfig = {
    envName: currentEnv,
    baseURL: process.env.BASEURL || "Base url is missing",
    apiBaseURL: process.env.API_BASEURL,
    authBaseURL: process.env.AUTH_BASEURL
}