<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/SegmentedButtonItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5SegmentedButtonItemProps {
  disabled?: boolean;
  selected?: boolean;
  tooltip?: string | undefined;
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  accessibleDescription?: string | undefined;
  accessibleDescriptionRef?: string | undefined;
  icon?: string | undefined;


}

const props = defineProps<Ui5SegmentedButtonItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const disabledVal = props.disabled;
  const selectedVal = props.selected;
  const tooltipVal = props.tooltip;
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const accessibleDescriptionVal = props.accessibleDescription;
  const accessibleDescriptionRefVal = props.accessibleDescriptionRef;
  const iconVal = props.icon;

  if (elementRef.value) {
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (tooltipVal !== undefined) {
      (elementRef.value as any)['tooltip'] = tooltipVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (accessibleDescriptionVal !== undefined) {
      (elementRef.value as any)['accessibleDescription'] = accessibleDescriptionVal;
    }
    if (accessibleDescriptionRefVal !== undefined) {
      (elementRef.value as any)['accessibleDescriptionRef'] = accessibleDescriptionRefVal;
    }
    if (iconVal !== undefined) {
      (elementRef.value as any)['icon'] = iconVal;
    }
  }
});
</script>

<template>
  <ui5-segmented-button-item
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-segmented-button-item>
</template>
