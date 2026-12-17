// @ts-nocheck
import { makeHTTPrequest, user, headerPresets, requestPresets } from "pebble-shared";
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

export async function addCapture(captureInput){
    if(captureInput === ""){
        toast.info("Capture cannot be empty")
        return;
    };

    try{
        const data = await makeHTTPrequest({
            method: requestPresets.post, body: {body: captureInput}, 
            headers: headerPresets.contentJSON, url: "captures"
        });

        user.captures.unshift(data);

        toast.success("Created Capture!");
    }catch(error){
        toast.error(`Failed to make Capture: ${error}`);
    };
};

export async function deleteCapture(capture){
    try{
        const data = await makeHTTPrequest({
            method: requestPresets.delete, body: {}, 
            headers: {}, url: `captures/${capture.id}`
        });

        user.captures.splice(user.captures.indexOf(capture), 1);

        toast.info("Deleted Capture!");
    }catch(error){
        toast.error(`Failed to delete Capture: ${error}`);
    };
};