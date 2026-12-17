// @ts-nocheck
// @ts-nocheck
import { makeHTTPrequest, user, headerPresets, requestPresets } from "pebble-shared";
import { error } from "@sveltejs/kit";
import { toast } from "pebble-ui";

user.stashes = [];

export async function getStashes(){
    try{
        const data = await makeHTTPrequest({
            method: requestPresets.get, 
            headers: {}, 
            body: {}, 
            url: "stashes/"
        });

        user.stashes = data;

        toast.success("Retrieved captures!");
    }catch(error){
        toast.error(`Fail to retrieve stashes: ${error}`);
    };
};

export async function addStash(title, body, tag, length){
    let requestBody = {
        title: title,
        body: body,
        tag: tag,
        estimated_time: length
    };

    try{
        const data = await makeHTTPrequest({
            method: requestPresets.post, 
            body: requestBody,
            headers: headerPresets.contentJSON, 
            url: "stashes"
        });

        user.stashes.push(data);

        toast.success(`Saved Stash '${title}'!`);
    }catch(error){
        toast.error(`Couldn't save Stash: ${error}`)
    }
};

export async function deleteStash(title, stash_id){
    try{
        const data = await makeHTTPrequest({
            method: requestPresets.delete, body: {},
            headers: {}, url: `stashes/${stash_id}`
        });

        let stash = user.stashes.find((e) => {
            return e.id === stash_id
        });
        user.stashes.splice(user.stashes.indexOf(stash), 1);

        toast.info(`Deleted Stash '${title}'`);
    }catch(error){
        toast.error(`Couldn't delete Stash: ${error}`)
    }
}

export async function pickStash(limit, time, order){
    console.log(time) 
    console.log(limit)
    try{
        const data = await makeHTTPrequest({
            method: requestPresets.get, body: {}, headers: {},
            url: `stashes/pick?limit=${limit}&time=${time}&order=${order}`
        });

        return {data: data, success: true};
    }catch(error){
        toast.error(`Unable to pick any Stashes: ${error}`);

        return {data: {}, success: false};
    }
}