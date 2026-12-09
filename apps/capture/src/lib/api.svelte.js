// @ts-nocheck
import { makeHTTPrequest, user } from "pebble-shared";
import { error } from "@sveltejs/kit";
import { toast } from "pebble-ui";

user.captures = [];

export async function getCaptures(){
    try{
        const data = await makeHTTPrequest({
            method: "GET", headers: {}, body: {}, url: "captures/"
        });

        user.captures = data;

        toast.success("Retrieved captures!");
    }catch(error){
        toast.error(`Fail to retrieve captures: ${error}`);
    };
}