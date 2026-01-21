<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/MediaGallery.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5MediaGalleryProps {
  showAllThumbnails?: boolean;
  interactiveDisplayArea?: boolean;
  layout?: "Auto" | "Vertical" | "Horizontal";
  menuHorizontalAlign?: "Left" | "Right";
  menuVerticalAlign?: "Top" | "Bottom";

  'onSelection-change'?: (event: CustomEvent) => void;
  'onOverflow-click'?: (event: CustomEvent) => void;
  'onDisplay-area-click'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5MediaGalleryProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'selection-change': [event: CustomEvent];
  'overflow-click': [event: CustomEvent];
  'display-area-click': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const showAllThumbnailsVal = props.showAllThumbnails;
  const interactiveDisplayAreaVal = props.interactiveDisplayArea;
  const layoutVal = props.layout;
  const menuHorizontalAlignVal = props.menuHorizontalAlign;
  const menuVerticalAlignVal = props.menuVerticalAlign;

  if (elementRef.value) {
    if (showAllThumbnailsVal !== undefined) {
      (elementRef.value as any)['showAllThumbnails'] = showAllThumbnailsVal;
    }
    if (interactiveDisplayAreaVal !== undefined) {
      (elementRef.value as any)['interactiveDisplayArea'] = interactiveDisplayAreaVal;
    }
    if (layoutVal !== undefined) {
      (elementRef.value as any)['layout'] = layoutVal;
    }
    if (menuHorizontalAlignVal !== undefined) {
      (elementRef.value as any)['menuHorizontalAlign'] = menuHorizontalAlignVal;
    }
    if (menuVerticalAlignVal !== undefined) {
      (elementRef.value as any)['menuVerticalAlign'] = menuVerticalAlignVal;
    }
  }
});
</script>

<template>
  <ui5-media-gallery
    ref="elementRef"
    v-on="$attrs"
    @selection-change="(event: CustomEvent) => emit('selection-change', event)"
    @overflow-click="(event: CustomEvent) => emit('overflow-click', event)"
    @display-area-click="(event: CustomEvent) => emit('display-area-click', event)"
  >
    <slot />
  </ui5-media-gallery>
</template>
