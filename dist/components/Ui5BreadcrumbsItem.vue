<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/BreadcrumbsItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5BreadcrumbsItemProps {
  href?: string | undefined;
  target?: string | undefined;
  accessibleName?: string | undefined;


}

const props = defineProps<Ui5BreadcrumbsItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const hrefVal = props.href;
  const targetVal = props.target;
  const accessibleNameVal = props.accessibleName;

  if (elementRef.value) {
    if (hrefVal !== undefined) {
      (elementRef.value as any)['href'] = hrefVal;
    }
    if (targetVal !== undefined) {
      (elementRef.value as any)['target'] = targetVal;
    }
    if (accessibleNameVal !== undefined) {
      (elementRef.value as any)['accessibleName'] = accessibleNameVal;
    }
  }
});
</script>

<template>
  <ui5-breadcrumbs-item
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-breadcrumbs-item>
</template>
