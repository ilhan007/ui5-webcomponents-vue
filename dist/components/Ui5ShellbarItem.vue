<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/ShellBarItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ShellbarItemProps {
  icon?: string | undefined;
  text?: string | undefined;
  count?: string | undefined;
  accessibilityAttributes?: any;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ShellbarItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const iconVal = props.icon;
  const textVal = props.text;
  const countVal = props.count;
  const accessibilityAttributesVal = props.accessibilityAttributes;

  if (elementRef.value) {
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (countVal !== undefined) {
      (elementRef.value as any)['count'] = countVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
  }
});
</script>

<template>
  <ui5-shellbar-item
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <slot />
  </ui5-shellbar-item>
</template>
