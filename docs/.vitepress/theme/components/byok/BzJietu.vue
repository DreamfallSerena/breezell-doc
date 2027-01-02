<script setup lang="ts">
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import biaoji from "./jietu.json";
// 真實的 Breezell 介面截圖（tools/shots 用 Breezell 原始碼的 React 元件截出）。
// 依頁面語言與網站深淺色選圖；橘色外框與數字標記疊在圖上，位置是截圖時從介面量出來的。
const props = defineProps<{ ming: string; alt?: string }>();
const { localeIndex, isDark } = useData();
const YUYAN: Record<string, string> = { root: "en", "zh-hans": "zh", "zh-hant": "zh-TW", ja: "ja", ko: "ko", es: "es", "pt-br": "pt-BR", ru: "ru" };
type Biao = { w: number; h: number; marks: { x: number; y: number; w: number; h: number; n: number }[] };
const pictures = biaoji as Record<string, Record<string, Record<string, Biao>>>;
// 官網只有英文，它的截圖（web- 開頭，由 tools/shots/capture-site.mjs 截出）各語言共用；這個語言沒有的圖（例如面板沒有這個語言）用英文的
const yuyan = computed(() => {
  const own = YUYAN[localeIndex.value] ?? "en";
  return props.ming.startsWith("web-") ? "site" : pictures[own]?.light?.[props.ming] ? own : "en";
});
const shuju = (zhuti: string) => pictures[yuyan.value]?.[zhuti]?.[props.ming];
const tu = (zhuti: string) => withBase(`/custom-api/shots/${yuyan.value}/${zhuti}/${props.ming}.webp`);
</script>
<template>
  <figure class="bz-jietu">
    <div v-for="zhuti in ['light', 'dark']" :key="zhuti" class="bz-jietu-tu" :class="`bz-jietu-${zhuti}`">
      <template v-if="shuju(zhuti)">
        <img :src="tu(zhuti)" :alt="alt ?? ''" :width="shuju(zhuti)!.w" :height="shuju(zhuti)!.h" loading="lazy" decoding="async" />
        <span
          v-for="(m, i) in shuju(zhuti)!.marks"
          :key="i"
          class="bz-jietu-kuang"
          :style="{ left: `${((m.x - 4) / shuju(zhuti)!.w) * 100}%`, top: `${((m.y - 4) / shuju(zhuti)!.h) * 100}%`, width: `${((m.w + 8) / shuju(zhuti)!.w) * 100}%`, height: `${((m.h + 8) / shuju(zhuti)!.h) * 100}%` }"
        >
          <i v-if="m.n">{{ m.n }}</i>
        </span>
      </template>
    </div>
  </figure>
</template>
<style scoped>
.bz-jietu {
  margin: 20px 0;
}
.bz-jietu-tu {
  position: relative; /* 不裁切：標在圖邊緣的數字要露得出來 */
  border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--vp-c-divider) 80%, transparent);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.02), 0 12px 32px -18px rgba(0, 0, 0, 0.35);
  line-height: 0;
}
.bz-jietu-tu img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 11px;
}
.bz-jietu-dark,
.dark .bz-jietu-light {
  display: none;
}
.dark .bz-jietu-dark {
  display: block;
}
.bz-jietu-kuang {
  position: absolute;
  box-sizing: border-box;
  border-radius: 7px;
  border: 2px solid #ff7340;
  box-shadow: 0 0 0 4px rgba(255, 115, 64, 0.25);
  pointer-events: none;
  animation: bz-jietu-maidong 1.8s ease-in-out infinite;
}
.bz-jietu-kuang i {
  position: absolute;
  left: -11px;
  top: -11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  background: #ff7340;
  color: #fff;
  font: 700 11px/1 var(--vp-font-family-base);
  font-style: normal;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
}
@keyframes bz-jietu-maidong {
  0%, 100% { box-shadow: 0 0 0 3px rgba(255, 115, 64, 0.26); }
  50% { box-shadow: 0 0 0 7px rgba(255, 115, 64, 0.1); }
}
@media (prefers-reduced-motion: reduce) {
  .bz-jietu-kuang { animation: none; }
}
</style>
