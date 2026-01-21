<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/ProductSwitchItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5ProductSwitchItemProps {
  titleText?: string | undefined;
  subtitleText?: string | undefined;
  icon?: string | undefined;
  target?: string | undefined;
  targetSrc?: string | undefined;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5ProductSwitchItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const titleTextVal = props.titleText;
  const subtitleTextVal = props.subtitleText;
  const iconVal = props.icon;
  const targetVal = props.target;
  const targetSrcVal = props.targetSrc;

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
    if (targetVal !== undefined) {
      (elementRef.value as any)['target'] = targetVal;
    }
    if (targetSrcVal !== undefined) {
      (elementRef.value as any)['targetSrc'] = targetSrcVal;
    }
  }
});
</script>

<template>
  <ui5-product-switch-item
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <template v-if="$slots.image">
      <div slot="image" style="display: contents;">
        <slot name="image" />
      </div>
    </template>
    <slot />
  </ui5-product-switch-item>
</template>
