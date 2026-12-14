export interface LoginRequest {
    email: string,
    password: string
}

export interface LoginResponse {
    // success: boolean,
    // message: string,
    // token: string,
    // data: LoginResponseData
    id: number;
    name: string;
    email: string;
    accessToken: string;
    tokenType: string;
    role:string,
    expiresAt: string;
}

export interface LoginResponseData {
    id: number,
    name: string,
    email: string,
    role: string
}

export interface CreateAccountRequest {
    name:string,
    email: string,
    password: string
}
