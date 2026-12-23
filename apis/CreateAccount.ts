import { APIRequestContext } from "playwright";

export class CreateUser {

    constructor(private apiContext: APIRequestContext) {

    }

    async createUser(createAccountEndpoint: string, name: string, email: string, password: string, title: string, Day: string, Month: string, Year: string, firstName: string, lastName: string, company: string, address1: string, address2: string, country: string, state: string, city: string, zipcode: string, mobileNumber: string) {
        return await this.apiContext.post(createAccountEndpoint, {
            form: {
                name: name,
                email: email,
                password: password,
                title: title,
                birth_date: Day,
                birth_month: Month,
                birth_year: Year,
                firstname: firstName,
                lastname: lastName,
                company: company,
                address1: address1,
                address2: address2,
                country: country,
                zipcode: zipcode,
                state: state,
                city: city,
                mobile_number: mobileNumber
            }
        });
    }

    async getUser(getAccountEndpoint: string, email: string) {
        return await this.apiContext.get(getAccountEndpoint, {
            params: {
                "email": email
            }
        })
    }

}