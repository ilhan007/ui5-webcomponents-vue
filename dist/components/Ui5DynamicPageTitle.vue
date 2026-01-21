<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/DynamicPageTitle.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5DynamicPageTitleProps {



}

const props = defineProps<Ui5DynamicPageTitleProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{

}>();

// Sync all props to the element reactively
watchEffect(() => {


  if (elementRef.value) {

  }
});
</script>

<template>
  <ui5-dynamic-page-title
    ref="elementRef"
    v-on="$attrs"

  >
    <template v-if="$slots.heading">
      <div slot="heading" style="display: contents;">
        <slot name="heading" />
      </div>
    </template>
    <template v-if="$slots.snappedHeading">
      <div slot="snappedHeading" style="display: contents;">
        <slot name="snappedHeading" />
      </div>
    </template>
    <template v-if="$slots.snappedTitleOnMobile">
      <div slot="snappedTitleOnMobile" style="display: contents;">
        <slot name="snappedTitleOnMobile" />
      </div>
    </template>
    <template v-if="$slots.actionsBar">
      <div slot="actionsBar" style="display: contents;">
        <slot name="actionsBar" />
      </div>
    </template>
    <template v-if="$slots.navigationBar">
      <div slot="navigationBar" style="display: contents;">
        <slot name="navigationBar" />
      </div>
    </template>
    <template v-if="$slots.subheading">
      <div slot="subheading" style="display: contents;">
        <slot name="subheading" />
      </div>
    </template>
    <template v-if="$slots.snappedSubheading">
      <div slot="snappedSubheading" style="display: contents;">
        <slot name="snappedSubheading" />
      </div>
    </template>
    <template v-if="$slots.breadcrumbs">
      <div slot="breadcrumbs" style="display: contents;">
        <slot name="breadcrumbs" />
      </div>
    </template>
    <slot />
  </ui5-dynamic-page-title>
</template>
