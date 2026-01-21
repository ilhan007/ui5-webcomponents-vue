<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/ExpandableText.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ExpandableTextProps {
  text?: string | undefined;
  maxCharacters?: number;
  overflowMode?: "InPlace" | "Popover";
  emptyIndicatorMode?: "On" | "Off";


}

const props = defineProps<Ui5ExpandableTextProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const maxCharactersVal = props.maxCharacters;
  const overflowModeVal = props.overflowMode;
  const emptyIndicatorModeVal = props.emptyIndicatorMode;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (maxCharactersVal !== undefined) {
      (elementRef.value as any)['maxCharacters'] = maxCharactersVal;
    }
    if (overflowModeVal !== undefined) {
      (elementRef.value as any)['overflowMode'] = overflowModeVal;
    }
    if (emptyIndicatorModeVal !== undefined) {
      (elementRef.value as any)['emptyIndicatorMode'] = emptyIndicatorModeVal;
    }
  }
});
</script>

<template>
  <ui5-expandable-text
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-expandable-text>
</template>
