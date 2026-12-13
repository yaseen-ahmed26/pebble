import { appDescriptions } from "./constants.svelte";

// @ts-ignore
export function pickDescription(descriptions = appDescriptions.none){
    return descriptions[Math.floor(Math.random() * descriptions.length)]
};