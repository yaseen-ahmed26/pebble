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