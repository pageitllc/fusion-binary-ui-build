import { GroupComponent, Tabulator } from 'tabulator-tables';
import { TreeTableId } from './types';
/**
 * Opens or closes groups as `wantOpen(key)` says (undefined: leave it). Returns the groups that changed.
 * Tabulator emits no groupVisibilityChanged for these: the caller decides what to report.
 */
export declare function setGroupStates(table: Tabulator, wantOpen: (key: TreeTableId) => boolean | undefined): GroupComponent[];
