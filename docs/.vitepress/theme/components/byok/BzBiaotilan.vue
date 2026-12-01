<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useData } from "vitepress";
import BzCodicon from "./BzCodicon.vue";
import { shiyongwenben } from "./shuju";
// Breezell 1.4.6 的窗口（Windows，全新帳號）：標題列 + Agents 頁。
// 版面是在真實視窗 880×340 量出來的（titlebarPart.ts、titlebarpart.css、AgentsPage.tsx、ChatComposerChrome.tsx），
// 按 880 原生尺寸排版，再整體縮放到頁面欄寬，所以比例和真實截圖一致。
// 標題列：應用圖示、☰（窄視窗時選單列收成一個按鈕）、Box | Agents | IDE、上一頁 / 下一頁、命令中心（Search + 通知）、
// 面板、帳號、主題、齒輪、Image Studio、視窗按鈕。齒輪選單是 MenuId.GlobalActivity，第一項 Breezell Settings；
// 這個選單來自 Code – OSS，跟著編輯器的顯示語言，不跟 Breezell 介面語言，所以這裡照實際顯示英文。
withDefaults(defineProps<{ gaoliang?: "box" | "chilun" | ""; caidan?: boolean }>(), {
  gaoliang: "",
  caidan: false,
});
const { t } = shiyongwenben();
const { isDark } = useData();
const W = 880;
const H = 340;
const wai = ref<HTMLElement>();
const bili = ref(1);
let guancha: ResizeObserver | undefined;
onMounted(() => {
  const gengxin = () => {
    if (wai.value) bili.value = Math.min(1, wai.value.clientWidth / W);
  };
  gengxin();
  guancha = new ResizeObserver(gengxin);
  if (wai.value) guancha.observe(wai.value);
});
onBeforeUnmount(() => guancha?.disconnect());
const caidanxiang: (string | [string, string?, boolean?])[] = [
  ["Breezell Settings"],
  "-",
  ["Command Palette...", "Ctrl+Shift+P"],
  "-",
  ["Profiles"],
  ["Settings", "Ctrl+,"],
  ["Extensions", "Ctrl+Shift+X"],
  ["Keyboard Shortcuts", "Ctrl+K Ctrl+S"],
  ["Snippets"],
  ["Tasks"],
  ["Themes", "", true],
  "-",
  ["Check for Updates..."],
];
// 淺色 Breezell 主題的視窗顆粒（breezellGrainOverlay.ts）
const keli =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const keliYangshi = computed(() => (isDark.value ? {} : { backgroundImage: keli }));
</script>
<template>
  <div class="bz">
    <div ref="wai" class="bz-chuangkou bz-btl-wai" :style="{ height: `${H * bili}px` }">
      <div class="bz-w" :style="{ width: `${W}px`, height: `${H}px`, transform: `scale(${bili})` }">
        <!-- 標題列 -->
        <div class="bz-tb">
          <span class="bz-tb-tubiao" />
          <span class="bz-tb-anniu bz-tb-caidan"><BzCodicon ming="menu" :daxiao="16" /></span>
          <div class="bz-moshi" :class="{ 'bz-gl': gaoliang === 'box' }">
            <span class="bz-moshi-tab">Box</span>
            <span class="bz-moshi-tab bz-xuan">Agents</span>
            <span class="bz-moshi-tab">IDE</span>
            <span v-if="gaoliang === 'box'" class="bz-biaoji" style="top: -12px; left: -10px">1</span>
          </div>
          <div class="bz-cc">
            <span class="bz-cc-dao">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m13 15-3-3 3-3" /><path d="M21 12a9 9 0 1 0-18 0 9 9 0 0 0 18 0" /></g></svg>
            </span>
            <span class="bz-cc-dao">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.675 12 9.6 15.075 11 16.5l4.5-4.5L11 7.5 9.6 8.925zM12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9 2 12t.788-3.9 2.137-3.175T8.1 2.788 12 2t3.9.788 3.175 2.137T21.213 8.1 22 12t-.788 3.9-2.137 3.175-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4 6.325 6.325 4 12t2.325 5.675T12 20m0-8" /></svg>
            </span>
            <span class="bz-cc-sou"><BzCodicon ming="search" :daxiao="14" class="bz-cc-sou-tu" />Search</span>
            <span class="bz-cc-tz">
              <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11.8 4.002a7.97 7.97 0 0 0-5.594 2.482A7.97 7.97 0 0 0 4.002 12.2a8 8 0 0 0 9.56 7.648a1 1 0 1 1 .389 1.962a10 10 0 0 1-2.2.187a9.960 9.960 0 0 1-7.16-3.280A9.960 9.960 0 0 1 2 12a9.970 9.970 0 0 1 3.016-7.157A9.970 9.970 0 0 1 12 2q1.002.001 1.95.19a1 1 0 1 1-.388 1.962a8 8 0 0 0-1.762-.15m5.757-.317a1 1 0 0 0-1.113 1.662a8 8 0 0 1 2.210 2.209a1 1 0 0 0 1.661-1.113a10 10 0 0 0-2.758-2.758m4.253 6.365a1 1 0 0 0-1.962.388a8 8 0 0 1 0 3.124a1 1 0 1 0 1.962.389a10 10 0 0 0 0-3.902m-1.495 7.507a1 1 0 0 0-1.662-1.113a8 8 0 0 1-2.209 2.210a1 1 0 0 0 1.113 1.661a10.1 10.1 0 0 0 2.758-2.758" /></svg>
            </span>
          </div>
          <div class="bz-tb-you">
            <span class="bz-tb-anniu"><BzCodicon ming="layout-panel-off" :daxiao="16" /></span>
            <span class="bz-tb-anniu"><BzCodicon ming="account" :daxiao="16" /></span>
            <span class="bz-tb-anniu"><BzCodicon ming="paintcan" :daxiao="16" /></span>
            <span class="bz-tb-anniu" :class="{ 'bz-gl': gaoliang === 'chilun', 'bz-dakai': caidan }">
              <BzCodicon ming="settings-gear" :daxiao="16" />
              <span v-if="gaoliang === 'chilun'" class="bz-biaoji" style="top: -10px; right: -14px">1</span>
            </span>
            <span class="bz-tb-is">
              Image Studio
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.5 2.750a.750.750 0 0 0-1.500 0v18.500a.750.750 0 0 0 1.500 0zM5.250 4.500A1.750 1.750 0 0 0 3.500 6.250v.500a.750.750 0 0 1-1.500 0v-.500A3.250 3.250 0 0 1 5.250 3h.500a.750.750 0 0 1 0 1.500zm0 15a1.750 1.750 0 0 1-1.750-1.750v-.500a.750.750 0 0 0-1.500 0v.500A3.250 3.250 0 0 0 5.250 21h.500a.750.750 0 0 0 0-1.500zM7.500 3.750A.750.750 0 0 1 8.250 3h1a.750.750 0 0 1 0 1.500h-1a.750.750 0 0 1-.750-.750m.750 15.750a.750.750 0 0 0 0 1.500h1a.750.750 0 0 0 0-1.500zm-5.500-11a.750.750 0 0 1 .750.750v5.500a.750.750 0 0 1-1.500 0v-5.500a.750.750 0 0 1 .750-.750M13.500 21h5.250c.625 0 1.208-.176 1.703-.481l-6.928-6.801l-.025-.021zm0-8.940c.340.076.666.233.948.470l.128.118l6.939 6.811A3.240 3.240 0 0 0 22 17.750V6.250A3.250 3.250 0 0 0 18.750 3H13.500zm6.250-3.310a2 2 0 1 1-4 0a2 2 0 0 1 4 0" /></svg>
            </span>
            <span class="bz-chuang"><BzCodicon ming="chrome-minimize" :daxiao="16" /></span>
            <span class="bz-chuang"><BzCodicon ming="chrome-maximize" :daxiao="16" /></span>
            <span class="bz-chuang"><BzCodicon ming="chrome-close" :daxiao="16" /></span>
          </div>
        </div>
        <!-- Agents 頁 -->
        <div class="bz-ye">
          <div class="bz-ce">
            <div class="bz-ce-ding">
              <span class="bz-an26"><BzCodicon ming="layout-sidebar-left" /></span>
              <span class="bz-an26"><BzCodicon ming="search" /></span>
            </div>
            <div class="bz-hang bz-hang-xuan"><BzCodicon ming="edit" /><span>{{ t("agentsPage.newChat") }}</span></div>
            <div class="bz-hang"><BzCodicon ming="source-control" /><span>Git</span></div>
            <div class="bz-hang"><BzCodicon ming="tools" /><span>{{ t("agentsPage.customize") }}</span></div>
            <div class="bz-fenzu">
              <span>{{ t("agentsPage.agents") }}</span>
              <span class="bz-an26"><BzCodicon ming="new-folder" /></span>
              <span class="bz-an26"><BzCodicon ming="list-filter" /></span>
            </div>
            <div class="bz-hang bz-hang-xm">
              <BzCodicon ming="folder-opened" /><span>{{ t("agentsPage.noProject") }}</span>
              <span class="bz-an26"><BzCodicon ming="add" /></span>
            </div>
            <div class="bz-kong">{{ t("agentsPage.noAgentsYet") }}</div>
            <div class="bz-zh">
              <div class="bz-zh-an">
                <span class="bz-zh-tou">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></svg>
                </span>
                <span class="bz-zh-wen">
                  <b>{{ t("box.account.signIn") }}</b>
                  <span>{{ t("box.account.signInHint") }}</span>
                </span>
              </div>
              <span class="bz-an26"><BzCodicon ming="settings-gear" /></span>
              <span class="bz-an26"><BzCodicon ming="ellipsis" /></span>
            </div>
            <div class="bz-ce-feng" />
            <div class="bz-ce-dian"><i /></div>
          </div>
          <div class="bz-zhuqu">
            <div class="bz-zhuqu-ding">
              <span class="bz-an26"><BzCodicon ming="layout-sidebar-right-off" /></span>
              <span class="bz-an26"><BzCodicon ming="ellipsis" /></span>
            </div>
            <div class="bz-weizhi">
              <span class="bz-weizhi-an"><BzCodicon ming="folder-opened" :daxiao="13" />{{ t("agentsPage.noProject") }}<BzCodicon ming="chevron-down" :daxiao="12" /></span>
              <span class="bz-weizhi-an"><BzCodicon ming="device-desktop" :daxiao="13" />{{ t("agentsPage.env.local") }}<BzCodicon ming="chevron-down" :daxiao="12" /></span>
            </div>
            <div class="bz-sr">
              <div class="bz-sr-ka">
                <div class="bz-sr-wen">
                  <span>{{ t("chat.input.placeholder") }}</span>
                  <span>{{ t("chat.input.newlineHint") }}</span>
                </div>
                <div class="bz-sr-di">
                  <span class="bz-ms">
                    <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M6.398 14.775q.723-.26 1.337-.683q.615-.422 1.16-.982t1.118-1.159q.519.6 1.092 1.159q.573.56 1.214.982q.642.423 1.379.683q.735.26 1.582.259q1.091 0 1.977-.396a4.2 4.2 0 0 0 1.487-1.092a5 5 0 0 0 .928-1.623A5.9 5.9 0 0 0 20 9.932q0-1.065-.328-1.964a4.7 4.7 0 0 0-.928-1.569a4.2 4.2 0 0 0-1.473-1.050q-.874-.384-1.966-.383q-.872 0-1.623.273q-.750.273-1.391.723q-.642.450-1.201 1.051q-.559.600-1.078 1.228a26 26 0 0 0-1.104-1.242a8 8 0 0 0-1.201-1.037a6 6 0 0 0-1.391-.723a4.8 4.8 0 0 0-1.650-.273q-1.093 0-1.965.396a4.4 4.4 0 0 0-1.474 1.064a4.5 4.5 0 0 0-.914 1.583A6 6 0 0 0 0 9.985q0 1.065.326 1.992q.328.927.955 1.597q.629.670 1.500 1.064q.874.396 1.993.396q.900 0 1.624-.259M3.164 11.650q-.574-.627-.573-1.609q0-.900.561-1.624q.557-.721 1.515-.723q.517 0 1.035.232q.519.231.997.587q.476.356.912.777q.436.424.765.778q-.328.384-.737.776a6 6 0 0 1-.872.710q-.465.314-.983.519a2.8 2.8 0 0 1-1.036.205q-1.012 0-1.584-.628m11.092.438a4.7 4.7 0 0 1-.968-.505a6 6 0 0 1-.874-.709a12 12 0 0 1-.764-.806q.327-.354.736-.778q.410-.422.859-.776q.450-.356.955-.587a2.5 2.5 0 0 1 1.051-.232q1.009 0 1.596.683q.587.681.587 1.638q0 .955-.546 1.608q-.546.656-1.555.655a3 3 0 0 1-1.077-.191" /></svg>
                    Agent
                  </span>
                  <span class="bz-mx">
                    <b>Claude Fable 5.2</b><span>200K High</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
                  </span>
                  <span class="bz-sr-you">
                    <svg class="bz-huan" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" stroke-width="2" opacity="0.15" /></svg>
                    <span class="bz-at">@</span>
                    <span class="bz-fa">
                      <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path fill="black" fill-rule="evenodd" clip-rule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" /></svg>
                    </span>
                  </span>
                </div>
              </div>
              <div class="bz-gj">
                <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg></span>
                <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" /></svg></span>
                <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.622 17.897-10.68-2.913" /><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" /><path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" /></svg></span>
                <span><BzCodicon ming="chat-sparkle" :daxiao="14" /></span>
                <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" /><path d="m14 7 3 3" /><path d="M5 6v4" /><path d="M19 14v4" /><path d="M10 2v2" /><path d="M7 8H3" /><path d="M21 16h-4" /><path d="M11 3H9" /></svg></span>
                <span class="bz-gj-dian"><BzCodicon ming="mcp" :daxiao="14" /><i class="bz-gj-lv" /></span>
                <span class="bz-gj-dian"><BzCodicon ming="layers" :daxiao="14" /><i class="bz-gj-lv" /></span>
              </div>
            </div>
            <div class="bz-jy">
              <span><BzCodicon ming="lightbulb" :daxiao="13" />{{ t("agentsPage.chip.plan") }}</span>
              <span><BzCodicon ming="organization" :daxiao="13" />{{ t("agentsPage.chip.teams") }}</span>
            </div>
          </div>
        </div>
        <!-- 齒輪選單 -->
        <div v-if="caidan" class="bz-cd">
          <template v-for="(xiang, xuhao) in caidanxiang" :key="xuhao">
            <div v-if="xiang === '-'" class="bz-cd-fen" />
            <div v-else class="bz-cd-xiang" :class="{ 'bz-gl': xuhao === 0 && gaoliang === 'chilun' }">
              <span class="bz-cd-ming">{{ xiang[0] }}</span>
              <span v-if="xiang[1]" class="bz-cd-jian">{{ xiang[1] }}</span>
              <BzCodicon v-if="xiang[2]" ming="chevron-right" :daxiao="16" class="bz-cd-zi" />
              <span v-if="xuhao === 0 && gaoliang === 'chilun'" class="bz-biaoji" style="top: 3px; right: -10px">2</span>
            </div>
          </template>
        </div>
        <div class="bz-keli" :style="keliYangshi" />
      </div>
    </div>
  </div>
</template>
<style scoped>
/* 顏色：breezell-light.json / breezell-dark.json，和真實視窗裡讀到的計算值 */
.bz-btl-wai {
  --tb-bg: #ffffff;
  --tb-fg: #4e4f47;
  --tb-border: #f7f7f7;
  --cc-bg: rgba(0, 0, 0, 0.08);
  --dis: rgba(97, 97, 97, 0.5);
  --fg: #393a34;
  --ed-fg: #393a34;
  --muted: rgba(57, 58, 52, 0.56);
  --deemph: #8e8e90;
  --icon: #424242;
  --side: #ffffff;
  --page: #ffffff;
  --card: #ffffff;
  --card-border: rgba(106, 115, 125, 0.25);
  --send: rgba(97, 97, 97, 0.5);
  --dot: rgb(56, 138, 52);
  --menu-bg: #ffffff;
  --menu-fg: #393a34;
  --menu-border: #f0f0f0;
  --menu-shadow: rgba(0, 0, 0, 0.16);
  position: relative;
  overflow: hidden;
  background: var(--page);
}
.dark .bz-btl-wai {
  --tb-bg: #141414;
  --tb-fg: #bfbaaa;
  --tb-border: #e4e4e412;
  --cc-bg: rgba(255, 255, 255, 0.08);
  --dis: rgba(204, 204, 204, 0.5);
  --fg: #e4e4e4;
  --ed-fg: #cccccc;
  --muted: rgba(222, 220, 213, 0.56);
  --deemph: #8c8c8c;
  --icon: #c5c5c5;
  --side: #141414;
  --page: #181818;
  --card: #1b1b1b;
  --card-border: rgba(149, 157, 165, 0.25);
  --send: rgba(204, 204, 204, 0.5);
  --dot: rgb(137, 209, 133);
  --menu-bg: #1e1e1e;
  --menu-fg: #e4e4e4;
  --menu-border: #2e2e2e;
  --menu-shadow: rgba(0, 0, 0, 0.36);
}
.bz-w {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
  font-family: "Segoe WPC", "Segoe UI", -apple-system, BlinkMacSystemFont, system-ui, "Ubuntu", "Droid Sans", sans-serif;
  color: var(--fg);
  background: var(--page);
  font-size: 13px;
  line-height: 1.4;
  white-space: nowrap;
}
.bz-keli {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-repeat: repeat;
  background-size: 180px 180px;
  opacity: 0.35;
  z-index: 10;
}
.bz-w :deep(.bz-ci) {
  color: var(--icon);
}
/* ---------- 標題列 ---------- */
.bz-tb {
  position: absolute;
  inset: 0 0 auto 0;
  height: 35px;
  background: var(--tb-bg);
  border-bottom: 1px solid var(--tb-border);
  color: var(--tb-fg);
  font-size: 13px;
}
.bz-tb > * {
  position: absolute;
}
.bz-tb :deep(.bz-ci) {
  color: var(--tb-fg);
}
.bz-tb-tubiao {
  left: 0;
  top: 0;
  width: 35px;
  height: 34px;
  background: url("/breezell-app-icon.png") center / 20px auto no-repeat;
}
.bz-tb-anniu {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 5px;
}
.bz-tb-caidan {
  left: 35px;
  top: 6px;
  width: 38px;
}
.bz-tb-anniu.bz-dakai {
  background: color-mix(in srgb, var(--tb-fg) 12%, transparent);
}
/* titlebarpart.css .breezell-mode-switch */
.bz-moshi {
  left: 79px;
  top: 5px;
  display: flex;
  gap: 2px;
  height: 24px;
  padding: 2px;
  border-radius: 7px;
  background: color-mix(in srgb, var(--tb-fg) 5%, transparent);
  border: 1px solid color-mix(in srgb, var(--tb-fg) 8%, transparent);
}
.bz-moshi-tab {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 10px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.11px;
  color: color-mix(in srgb, var(--tb-fg) 62%, transparent);
}
.bz-moshi-tab.bz-xuan {
  background: color-mix(in srgb, var(--tb-fg) 16%, transparent);
  color: var(--tb-fg);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.22), inset 0 1px 0 color-mix(in srgb, var(--tb-fg) 10%, transparent);
}
.bz-cc {
  left: 237px;
  top: 6px;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 22px;
}
.bz-cc-dao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  color: var(--dis);
}
.bz-cc-sou {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 150px;
  height: 22px;
  margin-left: 6px;
  border-radius: 11px 0 0 11px;
  background: var(--cc-bg);
  font-size: 12px;
}
.bz-cc-sou :deep(.bz-cc-sou-tu) {
  opacity: 0.8;
}
.bz-cc-tz {
  display: inline-flex;
  align-items: center;
  height: 22px;
  margin-left: -4px;
  padding: 0 12px 0 0;
  border-radius: 0 11px 11px 0;
  background: var(--cc-bg);
}
.bz-cc-tz::before {
  content: "";
  width: 1px;
  height: 12px;
  margin: 0 14px 0 2px;
  background: var(--tb-fg);
  opacity: 0.2;
}
.bz-tb-you {
  right: 0;
  top: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 34px;
}
.bz-tb-is {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  margin-right: 4px;
  padding: 0 12px;
  border-radius: 11px;
  background: var(--cc-bg);
  font-size: 12px;
  font-weight: 500;
}
.bz-chuang {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 34px;
  margin-left: -4px;
}
/* ---------- Agents 頁 ---------- */
.bz-ye {
  position: absolute;
  left: 0;
  right: 0;
  top: 35px;
  bottom: 0;
}
.bz-ce {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 260px;
  background: var(--side);
  font-size: 12px;
}
.bz-ce-ding {
  display: flex;
  gap: 2px;
  height: 40px;
  padding: 0 10px;
  align-items: center;
}
.bz-an26 {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
}
.bz-hang {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 238px;
  height: 30px;
  margin: 0 0 1px 8px;
  padding: 0 10px;
  border-radius: 6px;
  line-height: 16px;
  color: color-mix(in srgb, var(--fg) 74%, transparent);
}
.bz-hang > span:not(.bz-an26) {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.bz-hang-xuan {
  color: var(--fg);
  background: color-mix(in srgb, var(--fg) 10%, transparent);
}
.bz-hang-xm {
  width: 230px;
  margin-top: 3px;
  padding-right: 4px;
}
.bz-fenzu {
  display: flex;
  align-items: center;
  gap: 2px;
  width: 238px;
  height: 28px;
  margin: 13px 0 0 8px;
  padding: 0 4px 0 10px;
  color: var(--muted);
}
.bz-fenzu > span:first-child {
  flex: 1;
}
.bz-kong {
  padding: 4px 18px 6px 56px;
  line-height: 18.2px;
  color: var(--muted);
}
.bz-zh {
  position: absolute;
  left: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 2px;
  width: 254px;
  height: 58px;
  padding: 6px 8px;
  border-top: 1px solid color-mix(in srgb, var(--fg) 9%, transparent);
}
.bz-zh-an {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 182px;
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 13px;
}
.bz-zh-tou {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  color: var(--muted);
  background: color-mix(in srgb, var(--fg) 4%, transparent);
  border: 1px dashed color-mix(in srgb, var(--fg) 30%, transparent);
}
.bz-zh-wen {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}
.bz-zh-wen > * {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.bz-zh-wen b {
  font-weight: 600;
  line-height: 17px;
}
.bz-zh-wen span {
  font-size: 11.5px;
  line-height: 15px;
  color: var(--muted);
}
.bz-ce-feng {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 254px;
  width: 6px;
  border-right: 1px solid color-mix(in srgb, var(--fg) 10%, transparent);
}
.bz-ce-dian i {
  position: absolute;
  left: 256px;
  top: 151.5px;
  width: 2px;
  height: 2px;
  border-radius: 50%;
  opacity: 0.75;
  background: color-mix(in srgb, var(--fg) 30%, transparent);
  box-shadow: 0 -5px 0 color-mix(in srgb, var(--fg) 30%, transparent), 0 5px 0 color-mix(in srgb, var(--fg) 30%, transparent);
}
.bz-zhuqu {
  position: absolute;
  left: 260px;
  right: 0;
  top: 0;
  bottom: 0;
}
.bz-zhuqu-ding {
  display: flex;
  justify-content: flex-end;
  gap: 4px;
  height: 40px;
  padding: 0 10px;
  align-items: center;
}
.bz-weizhi {
  position: absolute;
  left: 26px;
  top: 60.9px;
  display: flex;
  gap: 6px;
}
.bz-weizhi-an {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 6px;
  border-radius: 6px;
  font-size: 12px;
  color: color-mix(in srgb, var(--fg) 72%, transparent);
}
.bz-sr {
  position: absolute;
  left: 8px;
  right: 8px;
  top: 92.9px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 3px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--fg) 3.5%, transparent);
  border: 1px dashed color-mix(in srgb, var(--fg) 16%, transparent);
}
.bz-sr-ka {
  margin: -1px -1px 0;
  padding: 8px 10px;
  border-radius: 14px;
  background: var(--card);
  border: 1px solid var(--card-border);
}
.bz-sr-wen {
  display: flex;
  justify-content: space-between;
  height: 40px;
  padding: 2px 10px 2px 2px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20.8px;
  color: var(--deemph);
}
.bz-sr-di {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 22.2px;
  font-size: 13px;
}
.bz-ms {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px;
  border-radius: 9999px;
  line-height: 18.2px;
  background: color-mix(in srgb, var(--fg) 8%, transparent);
}
.bz-mx {
  display: inline-flex;
  align-items: center;
  padding: 2px 6px;
  color: var(--muted);
}
.bz-mx b {
  margin-right: 4px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--ed-fg);
}
.bz-mx span {
  margin-left: 4px;
  font-weight: 500;
  color: var(--deemph);
}
.bz-sr-you {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
}
.bz-huan {
  margin-right: 6px;
  color: var(--muted);
}
.bz-at {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  font-size: 14px;
  font-weight: 700;
}
.bz-fa {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--send);
}
.bz-gj {
  display: flex;
  gap: 1px;
  height: 26px;
  padding: 0 4px;
}
.bz-gj > span {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
}
.bz-gj :deep(.bz-ci) {
  color: var(--fg);
}
.bz-gj-lv {
  position: absolute;
  left: 19px;
  top: 3px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--dot);
}
.bz-jy {
  position: absolute;
  left: 8px;
  top: 224.1px;
  display: flex;
  gap: 8px;
}
.bz-jy > span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 11px;
  border-radius: 14px;
  font-size: 12px;
  color: color-mix(in srgb, var(--fg) 78%, transparent);
  border: 1px solid color-mix(in srgb, var(--fg) 14%, transparent);
}
/* ---------- 齒輪選單（monaco-menu） ---------- */
.bz-cd {
  position: absolute;
  right: 262.2px;
  top: 28px;
  z-index: 5;
  min-width: 300.2px;
  padding: 4px 0;
  border-radius: 5px;
  background: var(--menu-bg);
  color: var(--menu-fg);
  border: 1px solid var(--menu-border);
  box-shadow: 0 2px 8px var(--menu-shadow);
  font-size: 13px;
}
.bz-cd-xiang {
  position: relative;
  display: flex;
  align-items: center;
  height: 26px;
  margin: 0 4px;
  border-radius: 4px;
}
.bz-cd-ming {
  flex: 1;
  padding: 0 26px;
}
.bz-cd-jian {
  padding: 0 26px;
}
.bz-cd .bz-cd-zi {
  margin-right: 10px;
  color: var(--menu-fg);
}
.bz-cd-fen {
  height: 11px;
  padding: 5px 0;
}
.bz-cd-fen::before {
  content: "";
  display: block;
  border-bottom: 1px solid var(--menu-border);
}
</style>
