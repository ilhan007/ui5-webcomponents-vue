<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/DynamicPage.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5DynamicPageProps {
  hidePinButton?: boolean;
  headerPinned?: boolean;
  showFooter?: boolean;
  headerSnapped?: any;

  'onPin-button-toggle'?: (event: CustomEvent) => void;
  'onTitle-toggle'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5DynamicPageProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'pin-button-toggle': [event: CustomEvent];
  'title-toggle': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const hidePinButtonVal = props.hidePinButton;
  const headerPinnedVal = props.headerPinned;
  const showFooterVal = props.showFooter;
  const headerSnappedVal = props.headerSnapped;

  if (elementRef.value) {
    if (hidePinButtonVal !== undefined) {
      (elementRef.value as any)['hidePinButton'] = hidePinButtonVal;
    }
    if (headerPinnedVal !== undefined) {
      (elementRef.value as any)['headerPinned'] = headerPinnedVal;
    }
    if (showFooterVal !== undefined) {
      (elementRef.value as any)['showFooter'] = showFooterVal;
    }
    if (headerSnappedVal !== undefined) {
      (elementRef.value as any)['headerSnapped'] = headerSnappedVal;
    }
  }
});
</script>

<template>
  <ui5-dynamic-page
    ref="elementRef"
    v-on="$attrs"
    @pin-button-toggle="(event: CustomEvent) => emit('pin-button-toggle', event)"
    @title-toggle="(event: CustomEvent) => emit('title-toggle', event)"
  >
    <template v-if="$slots.titleArea">
      <div slot="titleArea" style="display: contents;">
        <slot name="titleArea" />
      </div>
    </template>
    <template v-if="$slots.headerArea">
      <div slot="headerArea" style="display: contents;">
        <slot name="headerArea" />
      </div>
    </template>
    <template v-if="$slots.footerArea">
      <div slot="footerArea" style="display: contents;">
        <slot name="footerArea" />
      </div>
    </template>
    <slot />
  </ui5-dynamic-page>
</template>
