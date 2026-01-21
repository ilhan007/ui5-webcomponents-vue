<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/TimelineItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TimelineItemProps {
  icon?: string | undefined;
  name?: string | undefined;
  nameClickable?: boolean;
  titleText?: string | undefined;
  subtitleText?: string | undefined;
  state?: "None" | "Positive" | "Critical" | "Negative" | "Information";

  'onName-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TimelineItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'name-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const iconVal = props.icon;
  const nameVal = props.name;
  const nameClickableVal = props.nameClickable;
  const titleTextVal = props.titleText;
  const subtitleTextVal = props.subtitleText;
  const stateVal = props.state;

  if (elementRef.value) {
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (nameClickableVal !== undefined) {
      (elementRef.value as any)['nameClickable'] = nameClickableVal;
    }
    if (titleTextVal !== undefined) {
      (elementRef.value as any)['titleText'] = titleTextVal;
    }
    if (subtitleTextVal !== undefined) {
      (elementRef.value as any)['subtitleText'] = subtitleTextVal;
    }
    if (stateVal !== undefined) {
      (elementRef.value as any)['state'] = stateVal;
    }
  }
});
</script>

<template>
  <ui5-timeline-item
    ref="elementRef"
    v-on="$attrs"
    @name-click="(event: CustomEvent) => emit('name-click', event)"
  >
    <slot />
  </ui5-timeline-item>
</template>
