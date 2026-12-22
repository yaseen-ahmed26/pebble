// @ts-nocheck
import { makeHTTPrequest, user, requestPresets } from "pebble-shared";
import { toast } from "pebble-ui";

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

        user.notes.splice(user.notes.indexOf(note), 1);

        toast.success("Successfully deleted Note!");
    }catch(error){
        toast.error(`Failed to delete Note: ${error}`);
    };
};