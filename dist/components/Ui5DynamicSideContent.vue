<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/DynamicSideContent.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5DynamicSideContentProps {
  hideMainContent?: boolean;
  hideSideContent?: boolean;
  sideContentPosition?: "End" | "Start";
  sideContentVisibility?: "AlwaysShow" | "ShowAboveL" | "ShowAboveM" | "ShowAboveS" | "NeverShow";
  sideContentFallDown?: "BelowXL" | "BelowL" | "BelowM" | "OnMinimumWidth";
  equalSplit?: boolean;
  accessibilityAttributes?: any;

  'onLayout-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5DynamicSideContentProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'layout-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const hideMainContentVal = props.hideMainContent;
  const hideSideContentVal = props.hideSideContent;
  const sideContentPositionVal = props.sideContentPosition;
  const sideContentVisibilityVal = props.sideContentVisibility;
  const sideContentFallDownVal = props.sideContentFallDown;
  const equalSplitVal = props.equalSplit;
  const accessibilityAttributesVal = props.accessibilityAttributes;

  if (elementRef.value) {
    if (hideMainContentVal !== undefined) {
      (elementRef.value as any)['hideMainContent'] = hideMainContentVal;
    }
    if (hideSideContentVal !== undefined) {
      (elementRef.value as any)['hideSideContent'] = hideSideContentVal;
    }
    if (sideContentPositionVal !== undefined) {
      (elementRef.value as any)['sideContentPosition'] = sideContentPositionVal;
    }
    if (sideContentVisibilityVal !== undefined) {
      (elementRef.value as any)['sideContentVisibility'] = sideContentVisibilityVal;
    }
    if (sideContentFallDownVal !== undefined) {
      (elementRef.value as any)['sideContentFallDown'] = sideContentFallDownVal;
    }
    if (equalSplitVal !== undefined) {
      (elementRef.value as any)['equalSplit'] = equalSplitVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
  }
});
</script>

<template>
  <ui5-dynamic-side-content
    ref="elementRef"
    v-on="$attrs"
    @layout-change="(event: CustomEvent) => emit('layout-change', event)"
  >
    <template v-if="$slots.sideContent">
      <div slot="sideContent" style="display: contents;">
        <slot name="sideContent" />
      </div>
    </template>
    <slot />
  </ui5-dynamic-side-content>
</template>
