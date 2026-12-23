import { Meta, StoryObj } from '@storybook/vue3';
import { default as FusionAutocomplete } from './FusionAutocomplete.vue';
declare const meta: Meta<typeof FusionAutocomplete>;
export default meta;
type Story = StoryObj<typeof FusionAutocomplete>;
export declare const Default: Story;
export declare const WithAvatars: Story;
export declare const MultipleSelect: Story;
export declare const AsyncSearch: Story;
export declare const WithError: Story;
export declare const WithMeta: Story;
export declare const GroupedOptions: Story;
export declare const GroupedMultipleSelect: Story;
/**
 * Required: a red * after the label (same as FusionTextInput) and aria-required on the trigger.
 * Visual only: validation stays in your form.
 */
export declare const Required: Story;
/**
 * Placeholders look like placeholders: muted (--fu-color-text-secondary), in single and multi-select,
 * and the same grey as FusionDatePicker's ghost "Set date". A chosen value is in the full text colour.
 */
export declare const PlaceholderSingleAndMultiple: Story;
/** `total` is more than the options shown: the line appears after the last one. Scroll down to see it. */
export declare const WithTotal: Story;
/** `moreHint="pinned"`: the line stays in view under the list. */
export declare const WithTotalPinned: Story;
/** `moreHint="none"`: no line, whatever the total. */
export declare const WithTotalHidden: Story;
/** `moreText`: your own words, or a translation. */
export declare const WithTotalCustomText: Story;
/** `no-results` slot: search for "Zebra", then create it from the button. */
export declare const NoResultsWithCreate: Story;
/** `loading` with no options: `loadingText` instead of "No results found". */
export declare const LoadingWithNoOptions: Story;
