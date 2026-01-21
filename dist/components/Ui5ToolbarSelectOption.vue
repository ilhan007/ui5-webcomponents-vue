<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ToolbarSelectOption.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ToolbarSelectOptionProps {
  selected?: any;


}

const props = defineProps<Ui5ToolbarSelectOptionProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
  }
});
</script>

<template>
  <ui5-toolbar-select-option
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-toolbar-select-option>
</template>
