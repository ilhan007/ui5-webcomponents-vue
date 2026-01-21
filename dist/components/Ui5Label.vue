<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Label.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5LabelProps {
  for?: string | undefined;
  showColon?: boolean;
  required?: boolean;
  wrappingType?: "None" | "Normal";


}

const props = defineProps<Ui5LabelProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const forVal = props.for;
  const showColonVal = props.showColon;
  const requiredVal = props.required;
  const wrappingTypeVal = props.wrappingType;

  if (elementRef.value) {
    if (forVal !== undefined) {
      (elementRef.value as any)['for'] = forVal;
    }
    if (showColonVal !== undefined) {
      (elementRef.value as any)['showColon'] = showColonVal;
    }
    if (requiredVal !== undefined) {
      (elementRef.value as any)['required'] = requiredVal;
    }
    if (wrappingTypeVal !== undefined) {
      (elementRef.value as any)['wrappingType'] = wrappingTypeVal;
    }
  }
});
</script>

<template>
  <ui5-label
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-label>
</template>
