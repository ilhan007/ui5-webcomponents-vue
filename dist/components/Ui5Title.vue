<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents/dist/Title.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5TitleProps {
  wrappingType?: "None" | "Normal";
  level?: "H1" | "H2" | "H3" | "H4" | "H5" | "H6";
  size?: "H1" | "H2" | "H3" | "H4" | "H5" | "H6";


}

const props = defineProps<Ui5TitleProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const wrappingTypeVal = props.wrappingType;
  const levelVal = props.level;
  const sizeVal = props.size;

  if (elementRef.value) {
    if (wrappingTypeVal !== undefined) {
      (elementRef.value as any)['wrappingType'] = wrappingTypeVal;
    }
    if (levelVal !== undefined) {
      (elementRef.value as any)['level'] = levelVal;
    }
    if (sizeVal !== undefined) {
      (elementRef.value as any)['size'] = sizeVal;
    }
  }
});
</script>

<template>
  <ui5-title
    ref="elementRef"
    v-on="$attrs"

  >
    <slot />
  </ui5-title>
</template>
