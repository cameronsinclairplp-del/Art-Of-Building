// The item window: PoB's own boxes for the item that is open. Items opens it as a page whose id starts with "craft".
import {act} from '../engine';
import {Lead, type Go, type Page, type Place} from '../parts';

const page: Page = {id: 'craft', title: 'Item'};
/** Opens an item of the build in the item window, as a double click in PoB does. */
export const openItem = (go: Go, id: number, title: string) => void act('openItem', id).then(() => go.open({...page, title}), e => go.toast('PoB said: ' + String(e.message).slice(0, 140)));
/** Opens an item of PoB's list of uniques, as a click there does. */
export const openUnique = (go: Go, name: string) => void act('openUnique', name).then(() => go.open({...page, title: name}), e => go.toast('PoB said: ' + String(e.message).slice(0, 140)));
/** Opens an item from its text, as Ctrl+V does. */
export const openText = (go: Go, text: string, title: string) => void act('openText', text).then(() => go.open({...page, title}), e => go.toast('PoB said: ' + String(e.message).slice(0, 140)));
/** "Craft item...": chooses a rarity and a base type first. */
export const newItem = (go: Go) => go.open({...page, id: 'craft:new', title: 'Craft item'});
export const isCraft = (p: Page) => p.id.startsWith('craft');
export function CraftPage(_: {go: Go; page: Page}) { return <Lead>The item window.</Lead>; }
/** The places of the item window. Empty when no item is open in it. */
export const craftPlaces = async (): Promise<Place[]> => [];
