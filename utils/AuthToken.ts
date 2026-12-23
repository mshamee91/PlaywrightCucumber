import { APIRequestContext } from "playwright"

export async function getToken(apiContext: APIRequestContext, authEndpoint: string, username: string, password: string): Promise<string> {
    const authResponse = await apiContext.post(authEndpoint, {
        data: {
            "username": username,
            "password": password,
            "expiresInMins": 30
        }
    });
    const token = await authResponse.json();
    return token.accessToken;
} 