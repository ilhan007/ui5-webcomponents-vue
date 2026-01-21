<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableHeaderCell.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableHeaderCellProps {
  width?: string | undefined;
  minWidth?: string | undefined;
  importance?: number;
  popinText?: string | undefined;
  sortIndicator?: "None" | "Ascending" | "Descending";
  popinHidden?: boolean;
  horizontalAlign?: "Start" | "End" | "Center" | "Left" | "Right" | undefined;


}

const props = defineProps<Ui5TableHeaderCellProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const widthVal = props.width;
  const minWidthVal = props.minWidth;
  const importanceVal = props.importance;
  const popinTextVal = props.popinText;
  const sortIndicatorVal = props.sortIndicator;
  const popinHiddenVal = props.popinHidden;
  const horizontalAlignVal = props.horizontalAlign;

  if (elementRef.value) {
    if (widthVal !== undefined) {
      (elementRef.value as any)['width'] = widthVal;
    }
    if (minWidthVal !== undefined) {
      (elementRef.value as any)['minWidth'] = minWidthVal;
    }
    if (importanceVal !== undefined) {
      (elementRef.value as any)['importance'] = importanceVal;
    }
    if (popinTextVal !== undefined) {
      (elementRef.value as any)['popinText'] = popinTextVal;
    }
    if (sortIndicatorVal !== undefined) {
      (elementRef.value as any)['sortIndicator'] = sortIndicatorVal;
    }
    if (popinHiddenVal !== undefined) {
      (elementRef.value as any)['popinHidden'] = popinHiddenVal;
    }
    if (horizontalAlignVal !== undefined) {
      (elementRef.value as any)['horizontalAlign'] = horizontalAlignVal;
    }
  }
});
</script>

<template>
  <ui5-table-header-cell
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.action">
      <div slot="action" style="display: contents;">
        <slot name="action" />
      </div>
    </template>
    <slot />
  </ui5-table-header-cell>
</template>
