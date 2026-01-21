<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/FormGroup.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5FormGroupProps {
  headerText?: string | undefined;
  headerLevel?: "H1" | "H2" | "H3" | "H4" | "H5" | "H6";
  columnSpan?: number | undefined;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;


}

const props = defineProps<Ui5FormGroupProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const headerTextVal = props.headerText;
  const headerLevelVal = props.headerLevel;
  const columnSpanVal = props.columnSpan;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;

  if (elementRef.value) {
    if (headerTextVal !== undefined) {
      (elementRef.value as any)['headerText'] = headerTextVal;
    }
    if (headerLevelVal !== undefined) {
      (elementRef.value as any)['headerLevel'] = headerLevelVal;
    }
    if (columnSpanVal !== undefined) {
      (elementRef.value as any)['columnSpan'] = columnSpanVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
  }
});
</script>

<template>
  <ui5-form-group
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-form-group>
</template>
