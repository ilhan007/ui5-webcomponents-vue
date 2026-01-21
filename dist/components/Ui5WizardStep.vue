<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/WizardStep.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5WizardStepProps {
  titleText?: string | undefined;
  subtitleText?: string | undefined;
  icon?: string | undefined;
  disabled?: boolean;
  selected?: boolean;
  branching?: boolean;


}

const props = defineProps<Ui5WizardStepProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const titleTextVal = props.titleText;
  const subtitleTextVal = props.subtitleText;
  const iconVal = props.icon;
  const disabledVal = props.disabled;
  const selectedVal = props.selected;
  const branchingVal = props.branching;

  if (elementRef.value) {
    if (titleTextVal !== undefined) {
      (elementRef.value as any)['titleText'] = titleTextVal;
    }
    if (subtitleTextVal !== undefined) {
      (elementRef.value as any)['subtitleText'] = subtitleTextVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (branchingVal !== undefined) {
      (elementRef.value as any)['branching'] = branchingVal;
    }
  }
});
</script>

<template>
  <ui5-wizard-step
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-wizard-step>
</template>
