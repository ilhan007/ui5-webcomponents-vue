<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UserSettingsView.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UserSettingsViewProps {
  text?: string | undefined;
  selected?: boolean;
  secondary?: boolean;


}

const props = defineProps<Ui5UserSettingsViewProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const selectedVal = props.selected;
  const secondaryVal = props.secondary;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (secondaryVal !== undefined) {
      (elementRef.value as any)['secondary'] = secondaryVal;
    }
  }
});
</script>

<template>
  <ui5-user-settings-view
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-user-settings-view>
</template>
