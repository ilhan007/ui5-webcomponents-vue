<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/Wizard.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5WizardProps {
  contentLayout?: "MultipleSteps" | "SingleStep";

  'onStep-change'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5WizardProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'step-change': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const contentLayoutVal = props.contentLayout;

  if (elementRef.value) {
    if (contentLayoutVal !== undefined) {
      (elementRef.value as any)['contentLayout'] = contentLayoutVal;
    }
  }
});
</script>

<template>
  <ui5-wizard
    ref="elementRef"
    v-on="$attrs"
    @step-change="(event: CustomEvent) => emit('step-change', event)"
  >
    <slot />
  </ui5-wizard>
</template>
