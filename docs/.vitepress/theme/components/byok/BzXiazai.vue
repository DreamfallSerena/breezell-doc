<script setup lang="ts">
// macOS 安裝時會遇到的兩個畫面，照 Mac 上的樣子繪製（下載頁本身用真實截圖）：
// jinggao   「已損毀」提示框
// zhongduan 終端機執行解除隔離指令
withDefaults(defineProps<{ ye?: "jinggao" | "zhongduan" }>(), { ye: "jinggao" });
</script>

<template>
  <div class="bz-xz">
    <div v-if="ye === 'jinggao'" class="bz-xz-mac">
      <div class="bz-xz-alert">
        <div class="bz-xz-alert-tu">
          <span class="bz-xz-app">B</span>
          <span class="bz-xz-jing">!</span>
        </div>
        <div class="bz-xz-alert-biao">“Breezell” is damaged and can’t be opened. You should move it to the Trash.</div>
        <div class="bz-xz-alert-shuo">This file was downloaded on an unknown date.</div>
        <div class="bz-xz-alert-an">
          <span class="bz-xz-alert-zhu">Move to Trash</span>
          <span>Cancel</span>
        </div>
      </div>
    </div>
    <div v-else class="bz-xz-zd">
      <div class="bz-xz-zd-tou"><i /><i /><i /><span>Terminal — zsh</span></div>
      <div class="bz-xz-zd-ti">
        <div><span class="bz-xz-ts">~ %</span> sudo xattr -rd com.apple.quarantine "/Applications/Breezell.app"</div>
        <div>Password:<span class="bz-xz-gb" /></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bz-xz {
  --wz-bg: oklch(1 0 0);
  --wz-fg: oklch(0.2 0.005 55);
  --wz-card: oklch(1 0 0);
  --wz-muted: oklch(0.955 0.005 75);
  --wz-muted-fg: oklch(0.52 0.01 60);
  --wz-border: oklch(0.91 0.006 70);
  --wz-primary: oklch(0.28 0.01 55);
  --wz-primary-fg: oklch(0.98 0.003 75);
  --bz-mark: #ff7340;
  margin: 16px 0;
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  color: var(--wz-fg);
  text-align: left;
}

.dark .bz-xz {
  --wz-bg: oklch(0.13 0.004 55);
  --wz-fg: oklch(0.92 0.005 75);
  --wz-card: oklch(0.17 0.005 55);
  --wz-muted: oklch(0.22 0.006 55);
  --wz-muted-fg: oklch(0.58 0.01 65);
  --wz-border: oklch(1 0.005 65 / 10%);
  --wz-primary: oklch(0.88 0.015 75);
  --wz-primary-fg: oklch(0.15 0.005 55);
}

.bz-xz button {
  font: inherit;
  color: inherit;
  cursor: pointer;
  border: none;
  background: none;
}

.bz-xz p {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--wz-muted-fg);
}

.bz-xz p b {
  font-weight: 400;
  color: var(--wz-fg);
}

.bz-xz code,
.bz-xz kbd {
  padding: 0;
  border-radius: 4px;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: var(--wz-fg);
  background: none;
}

.bz-xz kbd {
  padding: 1px 4px;
  font-size: 10px;
  border: 1px solid var(--wz-border);
}

/* ---------- macOS 提示框 ---------- */
.bz-xz-mac {
  display: flex;
  justify-content: center;
  padding: 36px 16px;
  border-radius: 12px;
  background: linear-gradient(135deg, #5b6ea8, #8a6fb3 55%, #c48aa0);
}

.bz-xz-alert {
  width: 260px;
  padding: 20px 16px 16px;
  border-radius: 14px;
  text-align: center;
  color: #1d1d1f;
  background: rgba(236, 236, 236, 0.92);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35), inset 0 0 0 0.5px rgba(0, 0, 0, 0.12);
  font-family: -apple-system, "SF Pro Text", "Helvetica Neue", sans-serif;
}

.bz-xz-alert-tu {
  position: relative;
  width: 64px;
  height: 64px;
  margin: 0 auto 12px;
}

.bz-xz-app {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 15px;
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(160deg, #3d3d3f, #111);
}

.bz-xz-jing {
  position: absolute;
  right: -4px;
  bottom: -4px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  font-size: 16px;
  font-weight: 800;
  color: #1d1d1f;
  background: #ffcc00;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}

.bz-xz-alert-biao {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.35;
}

.bz-xz-alert-shuo {
  margin-top: 8px;
  font-size: 11px;
  line-height: 1.4;
}

.bz-xz-alert-an {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
}

.bz-xz-alert-an span {
  padding: 6px;
  border-radius: 7px;
  font-size: 13px;
  background: #fff;
  box-shadow: 0 0.5px 1px rgba(0, 0, 0, 0.2);
}

.bz-xz-alert-an .bz-xz-alert-zhu {
  color: #fff;
  background: #0a84ff;
}

/* ---------- 終端機 ---------- */
.bz-xz-zd {
  overflow: hidden;
  border-radius: 10px;
  background: #1e1e1e;
  box-shadow: 0 12px 32px -14px rgba(0, 0, 0, 0.5), inset 0 0 0 0.5px rgba(255, 255, 255, 0.15);
}

.bz-xz-zd-tou {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  font-size: 12px;
  color: #a8a8a8;
  background: #2d2d2d;
}

.bz-xz-zd-tou i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ff5f57;
}

.bz-xz-zd-tou i:nth-child(2) {
  background: #febc2e;
}

.bz-xz-zd-tou i:nth-child(3) {
  background: #28c840;
}

.bz-xz-zd-tou span {
  flex: 1;
  margin-right: 60px;
  text-align: center;
}

.bz-xz-zd-ti {
  min-height: 100px;
  padding: 12px 14px;
  overflow-x: auto;
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 13px;
  line-height: 1.6;
  white-space: pre;
  color: #e6e6e6;
}

.bz-xz-ts {
  color: #7ee787;
}

.bz-xz-gb {
  display: inline-block;
  width: 8px;
  height: 15px;
  margin-left: 4px;
  vertical-align: -3px;
  background: #e6e6e6;
  animation: bz-xz-shan 1s steps(1) infinite;
}

@keyframes bz-xz-shan {
  50% {opacity: 0;}
}
</style>
