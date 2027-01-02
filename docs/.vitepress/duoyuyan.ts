type yuyanwenben = {
  mingcheng: string;
  yuyan: string;
  zhinan: string;
  guanyu: string;
  duibi: string;
  lianxi: string;
  gengxinrizhi: string;
  gonggao: string;
  gonggaobiaoti: string;
  yaoqingjiaocheng: string;
  wentijiejue: string;
  kaishi: string;
  yuyanshezhi: string;
  zidingyiapi: string;
  relayLink: string;
  zidingyishijue: string;
  tishicishezhi: string;
  gongnengxuanxiang: string;
  shoujiduan: string;
  gaojicaozuo: string;
  moshijieshao: string;
  duihuakuang: string;
  chaojijiyi: string;
  jiuchanmoshi: string;
  moshi: string;
  fenzu: string;
  agentsye: string;
  chajian: string;
  zhanghao: string;
  zhanghaochi: string;
  pingmucaokong: string;
  shengtu: string;
  shenhuamoshi: string;
  yemian: string;
  shangyi: string;
  xiayi: string;
  qiehuanyuyan: string;
  fanhuadingbu: string;
};

const yuyanwenben: Record<string, yuyanwenben> = {
  root: {
    mingcheng: "English",
    yuyan: "en-US",
    zhinan: "Guide",
    guanyu: "About",
    duibi: "Breezell vs DSH",
    lianxi: "Contact",
    gengxinrizhi: "Changelog",
    gonggao: "Announcements",
    gonggaobiaoti: "Version 1.2.8 Access Update",
    yaoqingjiaocheng: "How to Invite New Users",
    wentijiejue: "Troubleshooting",
    kaishi: "Get Started",
    yuyanshezhi: "Language Settings",
    zidingyiapi: "Custom API (BYOK)",
    relayLink: "One-Click Setup for Relays",
    zidingyishijue: "Custom Model Vision",
    tishicishezhi: "Prompt & Skill Settings",
    gongnengxuanxiang: "Feature Options Overview",
    shoujiduan: "Phone & Self-Hosted Servers",
    gaojicaozuo: "Advanced Operations",
    moshijieshao: "Mode Guides",
    duihuakuang: "Dialog Box Overview",
    chaojijiyi: "Super Memory",
    jiuchanmoshi: "Entanglement Mode Overview",
    moshi: "Mode Selection",
    fenzu: "Project Group and Shared Memories",
    agentsye: "Agents Page",
    chajian: "Plugins",
    zhanghao: "Accounts and Usage",
    zhanghaochi: "Account Pool",
    pingmucaokong: "Screen Control and Voice",
    shengtu: "Image Studio",
    shenhuamoshi: "Myth Mode",
    yemian: "On this page",
    shangyi: "Previous page",
    xiayi: "Next page",
    qiehuanyuyan: "Change language",
    fanhuadingbu: "Return to top",
  },
  ja: {
    mingcheng: "日本語",
    yuyan: "ja-JP",
    zhinan: "ガイド",
    guanyu: "概要",
    duibi: "Breezell と DSH の違い",
    lianxi: "お問い合わせ",
    gengxinrizhi: "更新履歴",
    gonggao: "お知らせ",
    gonggaobiaoti: "バージョン 1.2.8 の利用方法に関するお知らせ",
    yaoqingjiaocheng: "新規ユーザーを招待する方法",
    wentijiejue: "トラブルシューティング",
    kaishi: "はじめに",
    yuyanshezhi: "言語設定",
    zidingyiapi: "カスタム API（BYOK）",
    relayLink: "中継サーバーのワンクリック設定",
    zidingyishijue: "カスタムモデルの視覚機能",
    tishicishezhi: "プロンプトとスキルの設定",
    gongnengxuanxiang: "機能オプションの概要",
    shoujiduan: "スマートフォンと自前サーバー",
    gaojicaozuo: "高度な操作",
    moshijieshao: "モードガイド",
    duihuakuang: "ダイアログボックスの概要",
    chaojijiyi: "スーパーメモリー",
    jiuchanmoshi: "Entanglement モードの概要",
    moshi: "モードの選択",
    fenzu: "プロジェクトグループとメモリ共有",
    agentsye: "Agents ページ",
    chajian: "プラグイン",
    zhanghao: "アカウントと使用量",
    zhanghaochi: "アカウントプール",
    pingmucaokong: "パソコンの操作と音声",
    shengtu: "Image Studio",
    shenhuamoshi: "神話モード",
    yemian: "このページの内容",
    shangyi: "前のページ",
    xiayi: "次のページ",
    qiehuanyuyan: "言語を変更",
    fanhuadingbu: "ページの先頭へ戻る",
  },
  ko: {
    mingcheng: "한국어",
    yuyan: "ko-KR",
    zhinan: "가이드",
    guanyu: "소개",
    duibi: "Breezell과 DSH의 차이",
    lianxi: "문의",
    gengxinrizhi: "변경 사항",
    gonggao: "공지",
    gonggaobiaoti: "1.2.8 버전 이용 방식 변경 안내",
    yaoqingjiaocheng: "새 사용자 초대 방법",
    wentijiejue: "문제 해결",
    kaishi: "시작하기",
    yuyanshezhi: "언어 설정",
    zidingyiapi: "사용자 지정 API (BYOK)",
    relayLink: "중계 서버 원클릭 연결",
    zidingyishijue: "사용자 지정 모델 비전",
    tishicishezhi: "프롬프트 및 스킬 설정",
    gongnengxuanxiang: "기능 옵션 개요",
    shoujiduan: "모바일 및 자체 서버",
    gaojicaozuo: "고급 작업",
    moshijieshao: "모드 안내",
    duihuakuang: "대화 상자 개요",
    chaojijiyi: "슈퍼 메모리",
    jiuchanmoshi: "Entanglement 모드 개요",
    moshi: "모드 선택",
    fenzu: "프로젝트 그룹과 메모리 공유",
    agentsye: "Agents 페이지",
    chajian: "플러그인",
    zhanghao: "계정과 사용량",
    zhanghaochi: "계정 풀",
    pingmucaokong: "컴퓨터 조작과 음성",
    shengtu: "Image Studio",
    shenhuamoshi: "신화 모드",
    yemian: "이 페이지에서",
    shangyi: "이전 페이지",
    xiayi: "다음 페이지",
    qiehuanyuyan: "언어 변경",
    fanhuadingbu: "맨 위로 돌아가기",
  },
  es: {
    mingcheng: "Español",
    yuyan: "es-ES",
    zhinan: "Guía",
    guanyu: "Acerca de",
    duibi: "Breezell frente a DSH",
    lianxi: "Contacto",
    gengxinrizhi: "Registro de cambios",
    gonggao: "Anuncios",
    gonggaobiaoti: "Actualización de acceso de la versión 1.2.8",
    yaoqingjiaocheng: "Cómo invitar a nuevos usuarios",
    wentijiejue: "Solución de problemas",
    kaishi: "Primeros pasos",
    yuyanshezhi: "Configuración de idioma",
    zidingyiapi: "API personalizada (BYOK)",
    relayLink: "Configuración con un clic para relays",
    zidingyishijue: "Visión para modelos personalizados",
    tishicishezhi: "Configuración de instrucciones y habilidades",
    gongnengxuanxiang: "Resumen de opciones",
    shoujiduan: "Móvil y servidores propios",
    gaojicaozuo: "Operaciones avanzadas",
    moshijieshao: "Guías de modos",
    duihuakuang: "Resumen del cuadro de diálogo",
    chaojijiyi: "Super Memory",
    jiuchanmoshi: "Resumen del modo Entanglement",
    moshi: "Selección de modo",
    fenzu: "Grupo del proyecto y memorias compartidas",
    agentsye: "Página Agents",
    chajian: "Complementos",
    zhanghao: "Cuentas y uso",
    zhanghaochi: "Pool de cuentas",
    pingmucaokong: "Control de pantalla y voz",
    shengtu: "Image Studio",
    shenhuamoshi: "Modo Mito",
    yemian: "En esta página",
    shangyi: "Página anterior",
    xiayi: "Página siguiente",
    qiehuanyuyan: "Cambiar idioma",
    fanhuadingbu: "Volver al inicio",
  },
  "pt-br": {
    mingcheng: "Português (Brasil)",
    yuyan: "pt-BR",
    zhinan: "Guia",
    guanyu: "Sobre",
    duibi: "Breezell e DSH",
    lianxi: "Contato",
    gengxinrizhi: "Registro de alterações",
    gonggao: "Comunicados",
    gonggaobiaoti: "Atualização de acesso da versão 1.2.8",
    yaoqingjiaocheng: "Como convidar novos usuários",
    wentijiejue: "Solução de problemas",
    kaishi: "Primeiros passos",
    yuyanshezhi: "Configurações de idioma",
    zidingyiapi: "API personalizada (BYOK)",
    relayLink: "Configuração com um clique para relays",
    zidingyishijue: "Visão para modelos personalizados",
    tishicishezhi: "Configurações de prompt e habilidades",
    gongnengxuanxiang: "Visão geral das opções",
    shoujiduan: "Celular e servidores próprios",
    gaojicaozuo: "Operações avançadas",
    moshijieshao: "Guias de modos",
    duihuakuang: "Visão geral da caixa de diálogo",
    chaojijiyi: "Super Memory",
    jiuchanmoshi: "Visão geral do modo Entanglement",
    moshi: "Seleção de modo",
    fenzu: "Grupo do projeto e memórias compartilhadas",
    agentsye: "Página Agents",
    chajian: "Plugins",
    zhanghao: "Contas e uso",
    zhanghaochi: "Pool de contas",
    pingmucaokong: "Controle de tela e voz",
    shengtu: "Image Studio",
    shenhuamoshi: "Modo Mito",
    yemian: "Nesta página",
    shangyi: "Página anterior",
    xiayi: "Próxima página",
    qiehuanyuyan: "Alterar idioma",
    fanhuadingbu: "Voltar ao início",
  },
  ru: {
    mingcheng: "Русский",
    yuyan: "ru-RU",
    zhinan: "Руководство",
    guanyu: "О проекте",
    duibi: "Breezell и DSH",
    lianxi: "Контакты",
    gengxinrizhi: "Журнал изменений",
    gonggao: "Объявления",
    gonggaobiaoti: "Обновление доступа в версии 1.2.8",
    yaoqingjiaocheng: "Как пригласить новых пользователей",
    wentijiejue: "Устранение неполадок",
    kaishi: "Начало работы",
    yuyanshezhi: "Настройки языка",
    zidingyiapi: "Пользовательский API (BYOK)",
    relayLink: "Подключение ретранслятора в один клик",
    zidingyishijue: "Зрение для пользовательских моделей",
    tishicishezhi: "Настройки промптов и навыков",
    gongnengxuanxiang: "Обзор параметров",
    shoujiduan: "Телефон и собственные серверы",
    gaojicaozuo: "Расширенные операции",
    moshijieshao: "Руководства по режимам",
    duihuakuang: "Обзор диалогового окна",
    chaojijiyi: "Суперпамять",
    jiuchanmoshi: "Обзор режима Entanglement",
    moshi: "Выбор режима",
    fenzu: "Группа проекта и общая память",
    agentsye: "Страница Agents",
    chajian: "Плагины",
    zhanghao: "Аккаунты и использование",
    zhanghaochi: "Пул аккаунтов",
    pingmucaokong: "Управление экраном и голос",
    shengtu: "Image Studio",
    shenhuamoshi: "Режим «Миф»",
    yemian: "На этой странице",
    shangyi: "Предыдущая страница",
    xiayi: "Следующая страница",
    qiehuanyuyan: "Сменить язык",
    fanhuadingbu: "Вернуться наверх",
  },
  "zh-hans": {
    mingcheng: "简体中文",
    yuyan: "zh-CN",
    zhinan: "指南",
    guanyu: "关于",
    duibi: "Breezell 与 DSH 的区别",
    lianxi: "联系",
    gengxinrizhi: "更新日志",
    gonggao: "公告",
    gonggaobiaoti: "1.2.8 版本调整说明",
    yaoqingjiaocheng: "邀请新用户教程",
    wentijiejue: "问题解决",
    kaishi: "快速开始",
    yuyanshezhi: "语言设置",
    zidingyiapi: "自定义 API（BYOK）",
    relayLink: "中转站一键接入",
    zidingyishijue: "自定义模型视觉",
    tishicishezhi: "提示词和技能设置",
    gongnengxuanxiang: "功能选项概览",
    shoujiduan: "手机端与自建服务器",
    gaojicaozuo: "高级操作",
    moshijieshao: "模式介绍",
    duihuakuang: "对话框概览",
    chaojijiyi: "超级记忆",
    jiuchanmoshi: "Entanglement 模式功能说明",
    moshi: "模式选择",
    fenzu: "项目分组与共享记忆",
    agentsye: "Agents 页面",
    chajian: "插件",
    zhanghao: "账号与用量",
    zhanghaochi: "账号池",
    pingmucaokong: "屏幕操控与语音",
    shengtu: "Image Studio",
    shenhuamoshi: "神话模式",
    yemian: "本页内容",
    shangyi: "上一页",
    xiayi: "下一页",
    qiehuanyuyan: "切换语言",
    fanhuadingbu: "返回顶部",
  },
  "zh-hant": {
    mingcheng: "繁體中文",
    yuyan: "zh-TW",
    zhinan: "指南",
    guanyu: "關於",
    duibi: "Breezell 與 DSH 的差異",
    lianxi: "聯絡我們",
    gengxinrizhi: "更新日誌",
    gonggao: "公告",
    gonggaobiaoti: "1.2.8 版本調整說明",
    yaoqingjiaocheng: "邀請新使用者教學",
    wentijiejue: "問題解決",
    kaishi: "快速開始",
    yuyanshezhi: "語言設定",
    zidingyiapi: "自訂 API（BYOK）",
    relayLink: "中轉站一鍵接入",
    zidingyishijue: "自訂模型視覺",
    tishicishezhi: "提示詞和技能設定",
    gongnengxuanxiang: "功能選項總覽",
    shoujiduan: "手機端與自架伺服器",
    gaojicaozuo: "進階操作",
    moshijieshao: "模式介紹",
    duihuakuang: "對話方塊總覽",
    chaojijiyi: "超級記憶",
    jiuchanmoshi: "Entanglement 模式功能說明",
    moshi: "模式選擇",
    fenzu: "專案分組與共享記憶",
    agentsye: "Agents 頁面",
    chajian: "插件",
    zhanghao: "帳號與用量",
    zhanghaochi: "帳號池",
    pingmucaokong: "螢幕操控與語音",
    shengtu: "Image Studio",
    shenhuamoshi: "神話模式",
    yemian: "本頁內容",
    shangyi: "上一頁",
    xiayi: "下一頁",
    qiehuanyuyan: "切換語言",
    fanhuadingbu: "返回頁首",
  },
};

const jiemianwenben = {
  root: { sousuo: "Search", caidan: "Menu", waiguan: "Appearance", qiehuanliang: "Switch to light theme", qiehuanan: "Switch to dark theme", zhaobudao: "PAGE NOT FOUND", shuoming: "The page you requested could not be found.", shouye: "Take me home" },
  ja: { sousuo: "検索", caidan: "メニュー", waiguan: "外観", qiehuanliang: "ライトテーマに切り替え", qiehuanan: "ダークテーマに切り替え", zhaobudao: "ページが見つかりません", shuoming: "要求されたページは見つかりませんでした。", shouye: "ホームに戻る" },
  ko: { sousuo: "검색", caidan: "메뉴", waiguan: "테마", qiehuanliang: "라이트 테마로 전환", qiehuanan: "다크 테마로 전환", zhaobudao: "페이지를 찾을 수 없습니다", shuoming: "요청한 페이지를 찾을 수 없습니다.", shouye: "홈으로 이동" },
  es: { sousuo: "Buscar", caidan: "Menú", waiguan: "Apariencia", qiehuanliang: "Cambiar al tema claro", qiehuanan: "Cambiar al tema oscuro", zhaobudao: "PÁGINA NO ENCONTRADA", shuoming: "No se encontró la página solicitada.", shouye: "Ir al inicio" },
  "pt-br": { sousuo: "Pesquisar", caidan: "Menu", waiguan: "Aparência", qiehuanliang: "Mudar para o tema claro", qiehuanan: "Mudar para o tema escuro", zhaobudao: "PÁGINA NÃO ENCONTRADA", shuoming: "A página solicitada não foi encontrada.", shouye: "Ir para a página inicial" },
  ru: { sousuo: "Поиск", caidan: "Меню", waiguan: "Оформление", qiehuanliang: "Переключиться на светлую тему", qiehuanan: "Переключиться на тёмную тему", zhaobudao: "СТРАНИЦА НЕ НАЙДЕНА", shuoming: "Запрошенная страница не найдена.", shouye: "На главную" },
  "zh-hans": { sousuo: "搜索", caidan: "菜单", waiguan: "外观", qiehuanliang: "切换到浅色主题", qiehuanan: "切换到深色主题", zhaobudao: "页面未找到", shuoming: "未找到你请求的页面。", shouye: "返回首页" },
  "zh-hant": { sousuo: "搜尋", caidan: "選單", waiguan: "外觀", qiehuanliang: "切換至淺色主題", qiehuanan: "切換至深色主題", zhaobudao: "找不到頁面", shuoming: "找不到你要求的頁面。", shouye: "返回首頁" },
};

function qudelianjie(luyou: string, lujing: string) {
  return luyou === "root" ? lujing : `/${luyou}${lujing}`;
}

function qudebianlan(luyou: string, wenben: yuyanwenben) {
  const lianjie = (lujing: string) => qudelianjie(luyou, lujing);
  const guanyuneirong = [
    { text: wenben.guanyu, link: lianjie("/about") },
    { text: wenben.duibi, link: lianjie("/breezell-vs-dsh") },
  ];
  const zhinan = [
    { text: wenben.kaishi, link: lianjie("/introduction") },
    { text: wenben.yuyanshezhi, link: lianjie("/settings-page-language-settings") },
    { text: wenben.zidingyiapi, link: lianjie("/custom-api") },
    { text: wenben.relayLink, link: lianjie("/relay-link") },
    { text: wenben.zhanghao, link: lianjie("/accounts-and-usage") },
    { text: wenben.zhanghaochi, link: lianjie("/account-pool") },
    { text: wenben.zidingyishijue, link: lianjie("/custom-model-vision") },
    { text: wenben.tishicishezhi, link: lianjie("/prompt-settings") },
    { text: wenben.gongnengxuanxiang, link: lianjie("/feature-options-overview") },
    { text: wenben.shoujiduan, link: lianjie("/phone-guide") },
  ];
  const gaoji = [
    { text: wenben.duihuakuang, link: lianjie("/dialog-box-overview") },
    { text: wenben.pingmucaokong, link: lianjie("/computer-control") },
    { text: wenben.shengtu, link: lianjie("/image-studio") },
    { text: wenben.chaojijiyi, link: lianjie("/super-memory") },
    { text: wenben.moshi, link: lianjie("/mode-selection") },
    { text: wenben.fenzu, link: lianjie("/project-group") },
    { text: wenben.agentsye, link: lianjie("/agents-page") },
    { text: "Git", link: lianjie("/git") },
  ];
  const moshidaoyin = [
    { text: wenben.jiuchanmoshi, link: lianjie("/entanglement-mode-overview") },
    { text: wenben.shenhuamoshi, link: lianjie("/myth-mode") },
  ];
  const chajian = [
    { text: wenben.chajian, link: lianjie("/plugins") },
  ];
  const gonggao = [
    { text: wenben.gonggaobiaoti, link: lianjie("/version-1-2-8-access-update") },
    { text: wenben.yaoqingjiaocheng, link: lianjie("/invite-new-users") },
    { text: wenben.wentijiejue, link: lianjie("/troubleshooting") },
  ];

  return {
    [lianjie("/breezell-vs-dsh")]: [
      { text: wenben.guanyu, items: guanyuneirong },
      { text: wenben.kaishi, items: zhinan },
      { text: wenben.gaojicaozuo, items: gaoji },
      { text: wenben.moshijieshao, items: moshidaoyin },
      { text: wenben.chajian, items: chajian },
      { text: wenben.gonggao, items: gonggao },
    ],
    [lianjie("/about")]: [
      { text: wenben.guanyu, items: guanyuneirong },
      { text: wenben.kaishi, items: zhinan },
      { text: wenben.gaojicaozuo, items: gaoji },
      { text: wenben.moshijieshao, items: moshidaoyin },
      { text: wenben.chajian, items: chajian },
      { text: wenben.gonggao, items: gonggao },
    ],
    [lianjie("/contact")]: [
      { text: wenben.lianxi, items: [{ text: wenben.lianxi, link: lianjie("/contact") }] },
      { text: wenben.kaishi, items: zhinan },
      { text: wenben.gaojicaozuo, items: gaoji },
      { text: wenben.moshijieshao, items: moshidaoyin },
      { text: wenben.chajian, items: chajian },
      { text: wenben.gonggao, items: gonggao },
    ],
    [lianjie("/changelog")]: [
      { text: wenben.gengxinrizhi, items: [{ text: wenben.gengxinrizhi, link: lianjie("/changelog") }] },
      { text: wenben.kaishi, items: zhinan },
      { text: wenben.gaojicaozuo, items: gaoji },
      { text: wenben.moshijieshao, items: moshidaoyin },
      { text: wenben.chajian, items: chajian },
      { text: wenben.gonggao, items: gonggao },
    ],
    [lianjie("/")]: [
      { text: wenben.kaishi, items: zhinan },
      { text: wenben.gaojicaozuo, items: gaoji },
      { text: wenben.moshijieshao, items: moshidaoyin },
      { text: wenben.chajian, items: chajian },
      { text: wenben.gonggao, items: gonggao },
    ],
  };
}

// The side bar of one language, English ("root") too: one list of pages for all of them.
export const sidebarOf = (route: string) => qudebianlan(route, yuyanwenben[route]);

// "Guide" in the top bar is marked on every page the guide's side bar lists.
export function guideMatch(route: string) {
  const pages = sidebarOf(route)[qudelianjie(route, "/")].flatMap((group) => group.items.map((item) => item.link));
  return `^(${pages.join("|")})(/|$)`;
}

export function qudezhutipeizhi(luyou: string) {
  const wenben = yuyanwenben[luyou];
  const jiemian = jiemianwenben[luyou as keyof typeof jiemianwenben];
  const lianjie = (lujing: string) => qudelianjie(luyou, lujing);
  const zhinanzhengze = guideMatch(luyou);

  return {
    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: jiemian.sousuo,
            buttonAriaLabel: jiemian.sousuo,
          },
          modal: {
            displayDetails: jiemian.sousuo,
            resetButtonTitle: jiemian.sousuo,
            backButtonTitle: jiemian.caidan,
            noResultsText: jiemian.zhaobudao,
            footer: {
              selectText: "↵",
              selectKeyAriaLabel: "Enter",
              navigateText: "↑↓",
              navigateUpKeyAriaLabel: "↑",
              navigateDownKeyAriaLabel: "↓",
              closeText: "Esc",
              closeKeyAriaLabel: "Esc",
            },
          },
        },
      },
    },
    sidebarMenuLabel: jiemian.caidan,
    darkModeSwitchLabel: jiemian.waiguan,
    lightModeSwitchTitle: jiemian.qiehuanliang,
    darkModeSwitchTitle: jiemian.qiehuanan,
    notFound: {
      title: jiemian.zhaobudao,
      quote: jiemian.shuoming,
      linkLabel: jiemian.shouye,
      linkText: jiemian.shouye,
    },
    nav: [
      { text: wenben.zhinan, link: lianjie("/introduction"), activeMatch: zhinanzhengze },
      { text: wenben.guanyu, link: lianjie("/about") },
      { text: wenben.lianxi, link: lianjie("/contact") },
      { text: wenben.gengxinrizhi, link: lianjie("/changelog") },
    ],
    sidebar: qudebianlan(luyou, wenben),
    outline: { label: wenben.yemian },
    docFooter: { prev: wenben.shangyi, next: wenben.xiayi },
    langMenuLabel: wenben.qiehuanyuyan,
    returnToTopLabel: wenben.fanhuadingbu,
  };
}

export const duoyuyanpeizhi = Object.fromEntries(
  Object.entries(yuyanwenben)
    .filter(([luyou]) => luyou !== "root")
    .map(([luyou, wenben]) => [
      luyou,
      {
        label: wenben.mingcheng,
        lang: wenben.yuyan,
        link: `/${luyou}/`,
        themeConfig: qudezhutipeizhi(luyou),
      },
    ])
);
