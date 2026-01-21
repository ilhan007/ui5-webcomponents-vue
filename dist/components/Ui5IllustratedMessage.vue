<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/IllustratedMessage.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5IllustratedMessageProps {
  name?: string;
  design?: "Auto" | "Base" | "Dot" | "Spot" | "Dialog" | "Scene" | "ExtraSmall" | "Small" | "Medium" | "Large";
  subtitleText?: string | undefined;
  titleText?: string | undefined;
  accessibleNameRef?: string | undefined;
  decorative?: boolean;


}

const props = defineProps<Ui5IllustratedMessageProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const nameVal = props.name;
  const designVal = props.design;
  const subtitleTextVal = props.subtitleText;
  const titleTextVal = props.titleText;
  const accessibleNameRefVal = props.accessibleNameRef;
  const decorativeVal = props.decorative;

  if (elementRef.value) {
    if (nameVal !== undefined) {
      (elementRef.value as any)['name'] = nameVal;
    }
    if (designVal !== undefined) {
      (elementRef.value as any)['design'] = designVal;
    }
    if (subtitleTextVal !== undefined) {
      (elementRef.value as any)['subtitleText'] = subtitleTextVal;
    }
    if (titleTextVal !== undefined) {
      (elementRef.value as any)['titleText'] = titleTextVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (decorativeVal !== undefined) {
      (elementRef.value as any)['decorative'] = decorativeVal;
    }
  }
});
</script>

<template>
  <ui5-illustrated-message
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.title">
      <div slot="title" style="display: contents;">
        <slot name="title" />
      </div>
    </template>
    <template v-if="$slots.subtitle">
      <div slot="subtitle" style="display: contents;">
        <slot name="subtitle" />
      </div>
    </template>
    <slot />
  </ui5-illustrated-message>
</template>
