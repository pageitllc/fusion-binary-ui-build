import { Meta, StoryObj } from '@storybook/vue3';
import { default as FuTooltip } from './FuTooltip.vue';
declare const meta: Meta<typeof FuTooltip>;
export default meta;
type Story = StoryObj<typeof FuTooltip>;
/** 1. A badge that explains itself. */
export declare const Basic: Story;
/** 2. Every placement around a box. */
export declare const AllPlacements: Story;
/** 3. Near the edges: it flips and shifts to stay on screen, and the arrow keeps pointing at the element. */
export declare const NearTheEdges: Story;
/** 4. Inside a scrolling box and inside a modal: never clipped. */
export declare const InsideScrollAndModal: Story;
/** 5. A disabled button still says why, on hover and on keyboard focus. */
export declare const DisabledButton: Story;
/** 6. overflow-only: only the name that's cut off shows a tooltip. */
export declare const OverflowOnly: Story;
/** 7. Rich content through the #content slot. */
export declare const RichContent: Story;
/** 8. Long text wraps at max-width. */
export declare const LongText: Story;
/** 9. A toolbar: the first tooltip waits, the next ones open at once. */
export declare const Toolbar: Story;
/** 10. Dark mode: the colours follow the theme. */
export declare const DarkMode: Story;
