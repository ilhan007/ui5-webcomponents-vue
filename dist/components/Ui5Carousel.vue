<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Carousel.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5CarouselProps {
  accessibleName?: string | undefined;
  accessibleNameRef?: string | undefined;
  cyclic?: boolean;
  itemsPerPage?: string;
  hideNavigationArrows?: boolean;
  hidePageIndicator?: boolean;
  pageIndicatorType?: "Default" | "Numeric";
  backgroundDesign?: "Transparent" | "Solid" | "Translucent";
  pageIndicatorBackgroundDesign?: "Transparent" | "Solid" | "Translucent";
  pageIndicatorBorderDesign?: "None" | "Solid";
  arrowsPlacement?: "Content" | "Navigation";
  visibleItemsIndices?: any;

  'onNavigate'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5CarouselProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'navigate': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const accessibleNameVal = props.accessibleName;
  const accessibleNameRefVal = props.accessibleNameRef;
  const cyclicVal = props.cyclic;
  const itemsPerPageVal = props.itemsPerPage;
  const hideNavigationArrowsVal = props.hideNavigationArrows;
  const hidePageIndicatorVal = props.hidePageIndicator;
  const pageIndicatorTypeVal = props.pageIndicatorType;
  const backgroundDesignVal = props.backgroundDesign;
  const pageIndicatorBackgroundDesignVal = props.pageIndicatorBackgroundDesign;
  const pageIndicatorBorderDesignVal = props.pageIndicatorBorderDesign;
  const arrowsPlacementVal = props.arrowsPlacement;
  const visibleItemsIndicesVal = props.visibleItemsIndices;

  if (elementRef.value) {
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
    if (accessibleNameRefVal !== undefined) {
      (elementRef.value as any)['accessibleNameRef'] = accessibleNameRefVal;
    }
    if (cyclicVal !== undefined) {
      (elementRef.value as any)['cyclic'] = cyclicVal;
    }
    if (itemsPerPageVal !== undefined) {
      (elementRef.value as any)['itemsPerPage'] = itemsPerPageVal;
    }
    if (hideNavigationArrowsVal !== undefined) {
      (elementRef.value as any)['hideNavigationArrows'] = hideNavigationArrowsVal;
    }
    if (hidePageIndicatorVal !== undefined) {
      (elementRef.value as any)['hidePageIndicator'] = hidePageIndicatorVal;
    }
    if (pageIndicatorTypeVal !== undefined) {
      (elementRef.value as any)['pageIndicatorType'] = pageIndicatorTypeVal;
    }
    if (backgroundDesignVal !== undefined) {
      (elementRef.value as any)['backgroundDesign'] = backgroundDesignVal;
    }
    if (pageIndicatorBackgroundDesignVal !== undefined) {
      (elementRef.value as any)['pageIndicatorBackgroundDesign'] = pageIndicatorBackgroundDesignVal;
    }
    if (pageIndicatorBorderDesignVal !== undefined) {
      (elementRef.value as any)['pageIndicatorBorderDesign'] = pageIndicatorBorderDesignVal;
    }
    if (arrowsPlacementVal !== undefined) {
      (elementRef.value as any)['arrowsPlacement'] = arrowsPlacementVal;
    }
    if (visibleItemsIndicesVal !== undefined) {
      (elementRef.value as any)['visibleItemsIndices'] = visibleItemsIndicesVal;
    }
  }
});
</script>

<template>
  <ui5-carousel
    ref="elementRef"
    v-on="$attrs"
    @navigate="(event: CustomEvent) => emit('navigate', event)"
  >
    <slot />
  </ui5-carousel>
</template>
