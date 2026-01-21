<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/Page.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5PageProps {
  backgroundDesign?: "List" | "Solid" | "Transparent";
  noScrolling?: boolean;
  fixedFooter?: boolean;
  hideFooter?: boolean;


}

const props = defineProps<Ui5PageProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const backgroundDesignVal = props.backgroundDesign;
  const noScrollingVal = props.noScrolling;
  const fixedFooterVal = props.fixedFooter;
  const hideFooterVal = props.hideFooter;

  if (elementRef.value) {
    if (backgroundDesignVal !== undefined) {
      (elementRef.value as any)['backgroundDesign'] = backgroundDesignVal;
    }
    if (noScrollingVal !== undefined) {
      (elementRef.value as any)['noScrolling'] = noScrollingVal;
    }
    if (fixedFooterVal !== undefined) {
      (elementRef.value as any)['fixedFooter'] = fixedFooterVal;
    }
    if (hideFooterVal !== undefined) {
      (elementRef.value as any)['hideFooter'] = hideFooterVal;
    }
  }
});
</script>

<template>
  <ui5-page
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.header">
      <div slot="header" style="display: contents;">
        <slot name="header" />
      </div>
    </template>
    <template v-if="$slots.footer">
      <div slot="footer" style="display: contents;">
        <slot name="footer" />
      </div>
    </template>
    <slot />
  </ui5-page>
</template>
