// @ts-nocheck
import { error } from "@sveltejs/kit";

const baseURL = import.meta.env.VITE_API_URL;

export const user = $state({
    account: {},
    notes: [],
    success: false,
    loading: true
});

export async function makeHTTPrequest(
    {method, body, headers, url},
    retried = false
){
    let options = {
        method,
        headers,
        body,
        credentials: "include"
    };

    if(method === "GET"){
        options.body = undefined;
    };

    if(!url.includes("login") && method !== "GET"){
        options.body = JSON.stringify(body)
    };

    const response = await fetch(`${baseURL}/${url}`, options)
    const text = await response.text();

    let data = text? JSON.parse(text) : null;

    if(!response.ok){
        if(response.status === 401 && !url.includes("login")){
            if(retried){
                logOut();
                throw new Error("session expired");

                return;
            };

            const refreshSuccess = await getNewRefresh();

            if(refreshSuccess){
                return await makeHTTPrequest({
                    method,
                    body,
                    headers,
                    url
                }, true);
            }else{
                logOut();
                throw new Error("refresh failed");

                return;
            };
        };
    };

    if(!response.ok){
        const message = typeof data.detail === 'string'
        ? data.detail
        : JSON.stringify(data.detail || data);

        throw new Error(`(${response.status}) ${message}`);
    };

    return data;
};

async function getNewRefresh(){
    try{
        const response = await fetch(`${baseURL}/auth/refresh`, {
            method: "POST",
            credentials: "include"
        });

        if(response.status === 401){
            throw new Error("Failed to authenticate");
        }else{
            return true;
        }
    }catch(error){
        throw error;
    }
}

export async function getCurrentUser(){
    try{
        const response = await makeHTTPrequest({
            method: "GET", body: {}, headers: {}, url: "users/me"
        });
        
        user.account = response
        user.success = true;
        user.loading = false;
    }catch(error){
        throw error;
    }
};

export async function automaticLogin(){
    try{
        user.loading = true;

        const success = await getNewRefresh();

        if(success){
            await getCurrentUser();
        };
    }catch(error){
        throw error;
    }finally{
        user.loading = false;
    };
};

export async function logOut(){
    try{
        const response = await makeHTTPrequest({
            method: "POST", body: {}, headers: {}, url: "auth/logout"
        });
    }catch(error){
        throw error;
    }finally{
        user.account = {};
        user.success = false;
        user.loading = false;
    };
};