<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Tab.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TabProps {
  text?: string | undefined;
  disabled?: boolean;
  additionalText?: string | undefined;
  icon?: string | undefined;
  design?: "Default" | "Positive" | "Negative" | "Critical" | "Neutral";
  selected?: boolean;
  movable?: boolean;


}

const props = defineProps<Ui5TabProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const textVal = props.text;
  const disabledVal = props.disabled;
  const additionalTextVal = props.additionalText;
  const iconVal = props.icon;
  const designVal = props.design;
  const selectedVal = props.selected;
  const movableVal = props.movable;

  if (elementRef.value) {
    if (textVal !== undefined) {
      (elementRef.value as any)['text'] = textVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (additionalTextVal !== undefined) {
      (elementRef.value as any)['additionalText'] = additionalTextVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (movableVal !== undefined) {
      (elementRef.value as any)['movable'] = movableVal;
    }
  }
});
</script>

<template>
  <ui5-tab
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.items">
      <div slot="items" style="display: contents;">
        <slot name="items" />
      </div>
    </template>
    <slot />
  </ui5-tab>
</template>
