// @ts-nocheck
// @ts-nocheck
import { makeHTTPrequest, user } from "pebble-shared";
import { error } from "@sveltejs/kit";
import { toast } from "pebble-ui";

user.stashes = [];

export async function getStashes(){
    try{
        const data = await makeHTTPrequest({
            method: "GET", headers: {}, body: {}, url: "stashes/"
        });

        user.stashes = data;

        toast.success("Retrieved captures!");
    }catch(error){
        toast.error(`Fail to retrieve stashes: ${error}`);
    };
}