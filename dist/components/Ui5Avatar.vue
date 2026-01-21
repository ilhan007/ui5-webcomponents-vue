<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Avatar.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5AvatarProps {
  disabled?: boolean;
  interactive?: boolean;
  icon?: string | undefined;
  fallbackIcon?: string;
  initials?: string | undefined;
  shape?: "Circle" | "Square";
  size?: "XS" | "S" | "M" | "L" | "XL";
  colorScheme?: "Auto" | "Accent1" | "Accent2" | "Accent3" | "Accent4" | "Accent5" | "Accent6" | "Accent7" | "Accent8" | "Accent9" | "Accent10" | "Placeholder" | "Transparent";
  accessibleName?: string | undefined;
  accessibilityAttributes?: any;

  'onClick'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5AvatarProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const disabledVal = props.disabled;
  const interactiveVal = props.interactive;
  const iconVal = props.icon;
  const fallbackIconVal = props.fallbackIcon;
  const initialsVal = props.initials;
  const shapeVal = props.shape;
  const sizeVal = props.size;
  const colorSchemeVal = props.colorScheme;
  const accessibleNameVal = props.accessibleName;
  const accessibilityAttributesVal = props.accessibilityAttributes;

  if (elementRef.value) {
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (interactiveVal !== undefined) {
      (elementRef.value as any)['interactive'] = interactiveVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
    if (fallbackIconVal !== undefined) {
      (elementRef.value as any)['fallbackIcon'] = fallbackIconVal;
    }
    if (initialsVal !== undefined) {
      (elementRef.value as any)['initials'] = initialsVal;
    }
    if (shapeVal !== undefined) {
      (elementRef.value as any)['shape'] = shapeVal;
    }
    if (sizeVal !== undefined) {
      (elementRef.value as any)['size'] = sizeVal;
    }
    if (colorSchemeVal !== undefined) {
      (elementRef.value as any)['colorScheme'] = colorSchemeVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibilityAttributesVal !== undefined) {
      (elementRef.value as any)['accessibilityAttributes'] = accessibilityAttributesVal;
    }
  }
});
</script>

<template>
  <ui5-avatar
    ref="elementRef"
    v-on="$attrs"
    @click="(event: CustomEvent) => emit('click', event)"
  >
    <template v-if="$slots.badge">
      <div slot="badge" style="display: contents;">
        <slot name="badge" />
      </div>
    </template>
    <slot />
  </ui5-avatar>
</template>
