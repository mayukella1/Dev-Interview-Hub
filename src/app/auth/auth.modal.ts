export interface LoginRequest {
    email: string,
    password: string
}

export interface LoginResponse {
    success: boolean,
    message: string,
    token: string,
    data: LoginResponseData
}

export interface LoginResponseData {
    id: number,
    name: string,
    email: string,
    role: string
}

export interface CreateAccountRequest {
    firstName:string,
    lastName:string,
    email:string,
    password:string
}