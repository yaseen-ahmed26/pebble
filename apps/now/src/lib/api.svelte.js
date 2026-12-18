// @ts-nocheck
// @ts-nocheck
import { makeHTTPrequest, user, headerPresets, requestPresets } from "pebble-shared";
import { error } from "@sveltejs/kit";
import { toast } from "pebble-ui";

user.sessions = [];

export async function getSessions(){
    try{
        const data = await makeHTTPrequest({
            method: requestPresets.get, headers: {}, body: {}, url: "sessions"
        });

        user.sessions = data;

        toast.success("Retrieved Now history!");
    }catch(error){
        toast.error(`Failed to retrieve history: ${error}`);
    };
}