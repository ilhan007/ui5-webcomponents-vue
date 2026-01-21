<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/TableRowAction.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TableRowActionProps {
  icon?: string;
  text?: string;
  invisible?: boolean;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TableRowActionProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const iconVal = props.icon;
  const textVal = props.text;
  const invisibleVal = props.invisible;

  if (elementRef.value) {
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (invisibleVal !== undefined) {
      (elementRef.value as any)['invisible'] = invisibleVal;
    }
  }
});
</script>

<template>
  <ui5-table-row-action
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <slot />
  </ui5-table-row-action>
</template>
