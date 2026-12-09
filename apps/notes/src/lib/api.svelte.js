// @ts-nocheck
import { makeHTTPrequest, user } from "pebble-shared";
import { error } from "@sveltejs/kit";

user.notes = [];

export async function getNotes(){
    try{
        const data = await makeHTTPrequest({
            method: "GET", headers: {}, body: {}, url: "notes/"
        });

        user.notes = data;

        console.log(data)
    }catch(error){
        console.log(error.message);
    };
}