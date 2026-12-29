<script setup lang="ts">
import tubiao from "./moshitubiao.json";
// 一個對話模式的圖示加名稱。圖示取自真實的模式選單（ChatModeMenu.tsx），名稱在每種語言裡都是英文。
const props = withDefaults(defineProps<{ moshi?: keyof typeof tubiao }>(), { moshi: "agent" });
</script>

<template>
  <span class="bz-ms-mo"><span class="bz-ms-tu" aria-hidden="true" v-html="tubiao[props.moshi].svg" />{{ tubiao[props.moshi].ming }}</span>
</template>

<style scoped>
.bz-ms-mo {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--vp-c-text-1);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  vertical-align: middle;
}
.bz-ms-tu {
  display: inline-flex;
  font-size: 15px;
}
</style>
