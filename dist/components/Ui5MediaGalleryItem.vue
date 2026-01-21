<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/MediaGalleryItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5MediaGalleryItemProps {
  selected?: boolean;
  disabled?: boolean;
  layout?: "Square" | "Wide";


}

const props = defineProps<Ui5MediaGalleryItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {
  const selectedVal = props.selected;
  const disabledVal = props.disabled;
  const layoutVal = props.layout;

  if (elementRef.value) {
    if (selectedVal !== undefined) {
      (elementRef.value as any)['selected'] = selectedVal;
    }
    if (disabledVal !== undefined) {
      (elementRef.value as any)['disabled'] = disabledVal;
    }
    if (layoutVal !== undefined) {
      (elementRef.value as any)['layout'] = layoutVal;
    }
  }
});
</script>

<template>
  <ui5-media-gallery-item
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.thumbnail">
      <div slot="thumbnail" style="display: contents;">
        <slot name="thumbnail" />
      </div>
    </template>
    <slot />
  </ui5-media-gallery-item>
</template>
