<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/TimelineGroupItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TimelineGroupItemProps {
  groupName?: string | undefined;
  collapsed?: boolean;

  'onToggle'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5TimelineGroupItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'toggle': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const groupNameVal = props.groupName;
  const collapsedVal = props.collapsed;

  if (elementRef.value) {
    if (groupNameVal !== undefined) {
      (elementRef.value as any)['groupName'] = groupNameVal;
    }
    if (collapsedVal !== undefined) {
      (elementRef.value as any)['collapsed'] = collapsedVal;
    }
  }
});
</script>

<template>
  <ui5-timeline-group-item
    ref="elementRef"
    v-on="$attrs"
    @toggle="(event: CustomEvent) => emit('toggle', event)"
  >
    <slot />
  </ui5-timeline-group-item>
</template>
