<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import '@ui5/webcomponents-fiori/dist/UploadCollectionItem.js';

defineOptions({
  inheritAttrs: false
});

interface Ui5UploadCollectionItemProps {
  file?: File | null;
  fileName?: string;
  fileNameClickable?: boolean;
  disableDeleteButton?: boolean;
  hideDeleteButton?: boolean;
  hideRetryButton?: boolean;
  hideTerminateButton?: boolean;
  progress?: number;
  uploadState?: "Complete" | "Error" | "Ready" | "Uploading";

  'onFile-name-click'?: (event: CustomEvent) => void;
  'onRename'?: (event: CustomEvent) => void;
  'onTerminate'?: (event: CustomEvent) => void;
  'onRetry'?: (event: CustomEvent) => void;
}

const props = defineProps<Ui5UploadCollectionItemProps>();
const elementRef = ref<HTMLElement>();

const emit = defineEmits<{
  'file-name-click': [event: CustomEvent];
  'rename': [event: CustomEvent];
  'terminate': [event: CustomEvent];
  'retry': [event: CustomEvent];
}>();

// Sync all props to the element reactively
watchEffect(() => {
  const fileVal = props.file;
  const fileNameVal = props.fileName;
  const fileNameClickableVal = props.fileNameClickable;
  const disableDeleteButtonVal = props.disableDeleteButton;
  const hideDeleteButtonVal = props.hideDeleteButton;
  const hideRetryButtonVal = props.hideRetryButton;
  const hideTerminateButtonVal = props.hideTerminateButton;
  const progressVal = props.progress;
  const uploadStateVal = props.uploadState;

  if (elementRef.value) {
    if (fileVal !== undefined) {
      (elementRef.value as any)['file'] = fileVal;
    }
    if (fileNameVal !== undefined) {
      (elementRef.value as any)['fileName'] = fileNameVal;
    }
    if (fileNameClickableVal !== undefined) {
      (elementRef.value as any)['fileNameClickable'] = fileNameClickableVal;
    }
    if (disableDeleteButtonVal !== undefined) {
      (elementRef.value as any)['disableDeleteButton'] = disableDeleteButtonVal;
    }
    if (hideDeleteButtonVal !== undefined) {
      (elementRef.value as any)['hideDeleteButton'] = hideDeleteButtonVal;
    }
    if (hideRetryButtonVal !== undefined) {
      (elementRef.value as any)['hideRetryButton'] = hideRetryButtonVal;
    }
    if (hideTerminateButtonVal !== undefined) {
      (elementRef.value as any)['hideTerminateButton'] = hideTerminateButtonVal;
    }
    if (progressVal !== undefined) {
      (elementRef.value as any)['progress'] = progressVal;
    }
    if (uploadStateVal !== undefined) {
      (elementRef.value as any)['uploadState'] = uploadStateVal;
    }
  }
});
</script>

<template>
  <ui5-upload-collection-item
    ref="elementRef"
    v-on="$attrs"
    @file-name-click="(event: CustomEvent) => emit('file-name-click', event)"
    @rename="(event: CustomEvent) => emit('rename', event)"
    @terminate="(event: CustomEvent) => emit('terminate', event)"
    @retry="(event: CustomEvent) => emit('retry', event)"
  >
    <template v-if="$slots.thumbnail">
      <div slot="thumbnail" style="display: contents;">
        <slot name="thumbnail" />
      </div>
    </template>
    <slot />
  </ui5-upload-collection-item>
</template>
