import { computed, type Ref } from "vue";
import { useData } from "vitepress";
import wenbenbiao from "./wenben.json";

// Breezell 界面的文案與廠商標記。
// wenben.json 從 Breezell 源碼 browser/react/src/util/i18n.*.ts 原樣抽出。

type wenbenjian = keyof (typeof wenbenbiao)["en"];

// fugai：可選的語言覆寫（例如復刻畫面裡的語言下拉選單切換後，畫面自身改用該語言）。
export function shiyongwenben(fugai?: Ref<string | undefined>) {
  const { localeIndex } = useData();
  const yuyan = computed(() => (fugai?.value ?? (localeIndex.value === "root" ? "en" : localeIndex.value)) as keyof typeof wenbenbiao);
  const t = (jian: wenbenjian) => {
    const dangqian = wenbenbiao[yuyan.value] as Record<string, string> | undefined;
    return dangqian?.[jian] ?? (wenbenbiao.en as Record<string, string>)[jian] ?? jian;
  };
  const tihuan = (jian: wenbenjian, ...canshu: (string | number)[]) =>
    canshu.reduce<string>((wenzi, zhi, xuhao) => wenzi.replace(`{${xuhao}}`, String(zhi)), t(jian));
  return { t, tihuan, yuyan };
}
