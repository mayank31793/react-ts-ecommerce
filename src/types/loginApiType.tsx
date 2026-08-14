export interface loginUserRequest{
    username:string,
    password:string,
    expiresInMins?:number
}

export interface loginUserResponse{
    username:string,
    email:string,
    firstName:string,
    lastName:string,
    accessToken:string,
    refreshToken:string
}