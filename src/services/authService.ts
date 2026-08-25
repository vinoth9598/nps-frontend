import api from "./api";

interface LoginData {
    email:string ;
    password:string ;
}

export const loginUser = async(data:LoginData) => {
    const response = await api.post("/auth/login", data) ;

    return response.data ;
};

export const getProfile = async()=> {
    const response = await api.get("/auth/profile") ;

    return response.data ;
}