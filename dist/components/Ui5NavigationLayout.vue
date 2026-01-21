<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/NavigationLayout.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5NavigationLayoutProps {
  mode?: "Auto" | "Collapsed" | "Expanded";


}

const props = defineProps<Ui5NavigationLayoutProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const modeVal = props.mode;

  if (elementRef.value) {
    if (modeVal !== undefined) {
      (elementRef.value as any)['mode'] = modeVal;
    }
  }
});
</script>

<template>
  <ui5-navigation-layout
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <template v-if="$slots.sideContent">
      <div slot="sideContent" style="display: contents;">
        <slot name="sideContent" />
      </div>
    </template>
    <slot />
  </ui5-navigation-layout>
</template>
