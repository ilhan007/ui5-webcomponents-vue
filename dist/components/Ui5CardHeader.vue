<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/CardHeader.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5CardHeaderProps {
  titleText?: string | undefined;
  subtitleText?: string | undefined;
  additionalText?: string | undefined;
  interactive?: boolean;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5CardHeaderProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const titleTextVal = props.titleText;
  const subtitleTextVal = props.subtitleText;
  const additionalTextVal = props.additionalText;
  const interactiveVal = props.interactive;

  if (elementRef.value) {
    if (titleTextVal !== undefined) {
      (elementRef.value as any)['titleText'] = titleTextVal;
    }
    if (subtitleTextVal !== undefined) {
      (elementRef.value as any)['subtitleText'] = subtitleTextVal;
    }
    if (additionalTextVal !== undefined) {
      (elementRef.value as any)['additionalText'] = additionalTextVal;
    }
    if (interactiveVal !== undefined) {
      (elementRef.value as any)['interactive'] = interactiveVal;
    }
  }
});
</script>

<template>
  <ui5-card-header
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <template v-if="$slots.avatar">
      <div slot="avatar" style="display: contents;">
        <slot name="avatar" />
      </div>
    </template>
    <template v-if="$slots.action">
      <div slot="action" style="display: contents;">
        <slot name="action" />
      </div>
    </template>
    <slot />
  </ui5-card-header>
</template>
