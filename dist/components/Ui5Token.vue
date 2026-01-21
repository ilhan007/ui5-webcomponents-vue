<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Token.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TokenProps {
  text?: string | undefined;
  selected?: boolean;


}

const props = defineProps<Ui5TokenProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const selectedVal = props.selected;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
  }
});
</script>

<template>
  <ui5-token
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.closeIcon">
      <div slot="closeIcon" style="display: contents;">
        <slot name="closeIcon" />
      </div>
    </template>
    <slot />
  </ui5-token>
</template>
