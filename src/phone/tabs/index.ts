// The tabs of the panel, in the order of the screen. A new tab goes in this list, and its JSON file in find.ts.
import {side} from './side';
import {calcs} from './calcs';
import {config} from './config';
import {skills} from './skills';
import {items} from './items';
import {imports} from './import';
export const TABS = {side, calcs, config, skills, items, import: imports};
export type TabId = keyof typeof TABS;
