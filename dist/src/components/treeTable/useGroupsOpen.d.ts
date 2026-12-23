import { TreeTableContext } from './context';
import { TreeTableId } from './types';
export declare function useGroupsOpen(ctx: TreeTableContext, queueUpdate: (fn: () => Promise<void>) => Promise<unknown>): {
    setGroupsOpen: (open: boolean, ids?: TreeTableId[]) => Promise<unknown>;
    expandAllGroups: () => Promise<unknown>;
    collapseAllGroups: () => Promise<unknown>;
};
