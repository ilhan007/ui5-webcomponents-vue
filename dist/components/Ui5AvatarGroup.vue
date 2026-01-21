<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/AvatarGroup.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5AvatarGroupProps {
  type?: "Group" | "Individual";
  accessibilityAttributes?: any;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  hiddenItems?: any;
  colorScheme?: any;

  'onClick'?: (event: CustomEvent) => void;
  'onOverflow'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5AvatarGroupProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
  'overflow': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const typeVal = props.type;
  const accessibilityAttributesVal = props.accessibilityAttributes;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const hiddenItemsVal = props.hiddenItems;
  const colorSchemeVal = props.colorScheme;

  if (elementRef.value) {
    if (typeVal !== undefined) {
      (elementRef.value as any)['type'] = typeVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (hiddenItemsVal !== undefined) {
      (elementRef.value as any)['hiddenItems'] = hiddenItemsVal;
    }
    if (colorSchemeVal !== undefined) {
      (elementRef.value as any)['colorScheme'] = colorSchemeVal;
    }
  }
});
</script>

<template>
  <ui5-avatar-group
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
    @overflow="(event: CustomEvent) => emit('overflow', event)"
  >
    <template v-if="$slots.overflowButton">
      <div slot="overflowButton" style="display: contents;">
        <slot name="overflowButton" />
      </div>
    </template>
    <slot />
  </ui5-avatar-group>
</template>
