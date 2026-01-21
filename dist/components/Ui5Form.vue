<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Form.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5FormProps {
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleMode?: "Display" | "Edit";
  layout?: string;
  labelSpan?: string;
  emptySpan?: string;
  headerText?: string | undefined;
  headerLevel?: "H1" | "H2" | "H3" | "H4" | "H5" | "H6";
  itemSpacing?: "Normal" | "Large";


}

const props = defineProps<Ui5FormProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleModeVal = props.accessibleMode;
  const layoutVal = props.layout;
  const labelSpanVal = props.labelSpan;
  const emptySpanVal = props.emptySpan;
  const headerTextVal = props.headerText;
  const headerLevelVal = props.headerLevel;
  const itemSpacingVal = props.itemSpacing;

  if (elementRef.value) {
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (accessibleModeVal !== undefined) {
      (elementRef.value as any)['accessibleMode'] = accessibleModeVal;
    }
    if (layoutVal !== undefined) {
      (elementRef.value as any)['layout'] = layoutVal;
    }
    if (labelSpanVal !== undefined) {
      (elementRef.value as any)['labelSpan'] = labelSpanVal;
    }
    if (emptySpanVal !== undefined) {
      (elementRef.value as any)['emptySpan'] = emptySpanVal;
    }
    if (headerTextVal !== undefined) {
      (elementRef.value as any)['headerText'] = headerTextVal;
    }
    if (headerLevelVal !== undefined) {
      (elementRef.value as any)['headerLevel'] = headerLevelVal;
    }
    if (itemSpacingVal !== undefined) {
      (elementRef.value as any)['itemSpacing'] = itemSpacingVal;
    }
  }
});
</script>

<template>
  <ui5-form
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <slot />
  </ui5-form>
</template>
