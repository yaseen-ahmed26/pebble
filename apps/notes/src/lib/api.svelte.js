// @ts-nocheck
import { makeHTTPrequest, user, requestPresets, headerPresets } from "pebble-shared";
import { toast } from "pebble-ui";
import { goto } from "$app/navigation";

user.notes = [];

export async function getNotes(){
    try{
        const data = await makeHTTPrequest({
            method: "GET", headers: {}, body: {}, url: "notes"
        });

        user.notes = data;
    }catch(error){
        console.log(error.message);
    };
}

export async function addNote(title, body, tags, pinned, locked){
    let requestBody = {
        title: title,
        body: body,
        pinned: pinned,
        tags: tags,
        locked: locked
    };

    try{
        const data = await makeHTTPrequest({
            method: requestPresets.post, body: requestBody,
            headers: headerPresets.contentJSON, url: "notes"
        });

        user.notes.push(data);

        toast.success("Created Note!");
    }catch(error){
        toast.error(`Failed to create Note: ${error}`);
    };
}

export async function updateNote(title, body, tags, pinned, locked, id){
    let requestBody = {
        title: title,
        body: body,
        pinned: pinned,
        tags: tags,
        locked: locked
    };

    try{
        const data = await makeHTTPrequest({
            method: requestPresets.patch, body: requestBody,
            headers: headerPresets.contentJSON, url: `notes/${id}` 
        });

        let index = user.notes.findIndex((e) => {
            return e.id === id;
        });
        
        if(index !== -1){
            user.notes.splice(index, 1, data);
        };

        toast.success("Saved Note!");
    }catch(error){
        toast.error(`Failed to save Note: ${error}`);
    };
}

export async function deleteNote(note){
    if(note === null){
        toast.info("Cannot delete an empty Note.")
        return;
    };

    try{
        const success = await makeHTTPrequest({
            method: requestPresets.delete, body: {},
            headers: {}, url: `notes/${note.id}`
        });

        let index = user.notes.findIndex((e) => {
            return e.id === note.id;
        });

        if(index !== -1){
            user.notes.splice(index, 1);
        };

        toast.success("Successfully deleted Note!");
    }catch(error){
        toast.error(`Failed to delete Note: ${error}`);
    };
};