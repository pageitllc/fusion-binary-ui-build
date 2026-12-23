import { Placement } from '@floating-ui/vue';
import { VNode } from 'vue';
/** Another tooltip is open, or one closed a moment ago: the next opens at once (moving along a toolbar). */
export declare function tooltipWarm(): boolean;
/** Records this tooltip as the one open, closing any other. */
export declare function claimTooltip(close: () => void): void;
export declare function releaseTooltip(close: () => void): void;
/**
 * Renders the child as it is, so layouts don't change. Wraps it in a span only for plain text, several
 * children, or a disabled control: disabled elements send no hover or focus events, so the span takes
 * them (and is focusable, so keyboard users get the reason too).
 */
export declare const FuTooltipTrigger: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    active: {
        type: BooleanConstructor;
        default: boolean;
    };
}>, () => VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}> | null, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    active: {
        type: BooleanConstructor;
        default: boolean;
    };
}>> & Readonly<{}>, {
    active: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
declare const _default: __VLS_WithTemplateSlots<import('vue').DefineComponent<{
    /** The tooltip text. Empty with no #content slot means no tooltip. */
    content?: string;
    /** top, bottom, left or right, each with -start or -end. A preference: it flips when there's no room. */
    placement?: Placement;
    /** Gap in px between the element and the tooltip. */
    offset?: number;
    /** ms before it opens on hover. */
    openDelay?: number;
    /** ms before it closes. */
    closeDelay?: number;
    /** Turns the tooltip off without removing it. */
    disabled?: boolean;
    /** Opens only when the child's text is cut off (ellipsis or line clamp). Checks the child, or an element inside it marked `data-fu-truncate`. */
    overflowOnly?: boolean;
    /** Longer text wraps. */
    maxWidth?: string;
    /** Shows the arrow. */
    arrow?: boolean;
}, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    close: () => any;
    open: () => any;
}, string, import('vue').PublicProps, Readonly<{
    /** The tooltip text. Empty with no #content slot means no tooltip. */
    content?: string;
    /** top, bottom, left or right, each with -start or -end. A preference: it flips when there's no room. */
    placement?: Placement;
    /** Gap in px between the element and the tooltip. */
    offset?: number;
    /** ms before it opens on hover. */
    openDelay?: number;
    /** ms before it closes. */
    closeDelay?: number;
    /** Turns the tooltip off without removing it. */
    disabled?: boolean;
    /** Opens only when the child's text is cut off (ellipsis or line clamp). Checks the child, or an element inside it marked `data-fu-truncate`. */
    overflowOnly?: boolean;
    /** Longer text wraps. */
    maxWidth?: string;
    /** Shows the arrow. */
    arrow?: boolean;
}> & Readonly<{
    onClose?: (() => any) | undefined;
    onOpen?: (() => any) | undefined;
}>, {
    disabled: boolean;
    content: string;
    placement: Placement;
    offset: number;
    openDelay: number;
    closeDelay: number;
    overflowOnly: boolean;
    maxWidth: string;
    arrow: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, any, any>, any>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
