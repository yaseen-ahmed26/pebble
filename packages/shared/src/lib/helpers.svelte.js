// @ts-nocheck
import { appDescriptions } from "./constants.svelte";

let toastytoast = null;

export function setToasty(toast){
    toastytoast = toast;
};

// @ts-ignore
export function pickDescription(descriptions = appDescriptions.none){
    return descriptions[Math.floor(Math.random() * descriptions.length)]
};

export async function copyTextToClipboard(text){
    try{
        if(text === ""){
            toastytoast.info("Nothing to copy.");
            return;
        };

        await navigator.clipboard.writeText(text);
        toastytoast?.success("Copied to clipboard!");
    }catch(error){
        toastytoast?.error(`Failed to copy text (${error})`);
    };
}