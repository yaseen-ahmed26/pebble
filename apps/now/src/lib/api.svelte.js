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

export async function addSession(title, summary, startedAt, endedAt, pauses){
    let requestBody = {
        title: title,
        body: summary,
        started_at: startedAt,
        ended_at: endedAt,
        pauses: pauses
    };

    try{
        const data = await makeHTTPrequest({
            method: requestPresets.post, 
            body: requestBody,
            headers: headerPresets.contentJSON, 
            url: "sessions"
        });

        user.sessions.push(data);

        toast.success(`Saved Now '${title}'!`);
    }catch(error){
        toast.error(`Couldn't save Now: ${error}`)
    }
};