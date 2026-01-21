<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/FilterItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5FilterItemProps {
  text?: string | undefined;
  additionalText?: string | undefined;


}

const props = defineProps<Ui5FilterItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const additionalTextVal = props.additionalText;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (additionalTextVal !== undefined) {
      (elementRef.value as any)['additionalText'] = additionalTextVal;
    }
  }
});
</script>

<template>
  <ui5-filter-item
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.values">
      <div slot="values" style="display: contents;">
        <slot name="values" />
      </div>
    </template>
    <slot />
  </ui5-filter-item>
</template>
