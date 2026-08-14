import api from "./axios"

import type { loginUserRequest, loginUserResponse } from "../types/loginApiType";

export const postLoginUser = (userName:string,userPassword:string) => {
    const loginData:loginUserRequest = {
        username:userName,
        password:userPassword,
        expiresInMins: 30,
    }
  return api.post<loginUserResponse>("/user/login",loginData);
};