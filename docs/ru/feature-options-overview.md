---
title: Обзор параметров функций
description: "Текущие параметры Breezell и значения по умолчанию: модели субагентов, заголовки, Cross-Check, разрешения, браузер, уведомления, поиск и настройки плагинов."
---

# Обзор параметров функций

**Функции** — это страница в Box, где вы решаете, на какой модели работает каждая вспомогательная функция и насколько самостоятельно может действовать агент. На ней пять групп: <BzWenben jian="featureOptions.group.models" />, <BzWenben jian="featureOptions.group.execution" />, <BzWenben jian="featureOptions.group.editor" />, <BzWenben jian="featureOptions.group.intelligence" /> и <BzWenben jian="featureOptions.group.system" />.

Это пять встроенных групп. Если плагин предоставляет настройки функций, внизу появляется дополнительная группа <BzWenben jian="featureOptions.group.plugins" />.

::: tip Об экранах на этой странице
Примеры ниже отражают текущие настройки и используют язык этой страницы. Начальные значения соответствуют значениям Breezell по умолчанию, кроме примера с отдельной моделью для сообщений коммитов. Переключатели и меню здесь не меняют настройки приложения.
:::

## Как открыть страницу «Функции»

1. Откройте Box (сторона **Box** переключателя в строке заголовка или команда **Breezell: Open Settings** в палитре команд).
2. В группе <BzWenben jian="box.title" /> слева нажмите <BzWenben jian="tab.featureOptions" />.

<BzJietu ming="ui-box-features" />

Большинство встроенных настроек сохраняются сразу и действуют во всех рабочих областях. Список разрешённых команд ведётся отдельно для каждого проекта. Точный режим Windows сохраняется после успешной установки помощника; поля плагинов могут сохраняться при подтверждении, потере фокуса или отпускании ползунка. Найдите часть названия в боковой панели Box, чтобы перейти к настройке.

Автодополнения на этой странице нет. Для его переключателя, модели и протокола есть отдельная страница: <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.fim" />.

## Модели

Teams, коммиты, заголовки, подсказки, Cross-Check, оптимизация промптов и перевод по умолчанию используют модель чата. Их переключатели позволяют выбрать отдельные модели. Для субагентов действует описанный ниже автоматический выбор.

- Переключатель **выключен** (по умолчанию): в строке указано <BzWenben jian="models.scmModel.followChat" />, и функция использует модель, выбранную под полем ввода чата.
- Переключатель **включён**: в строке указано <BzWenben jian="models.scmModel.custom" />, а под ней появляется меню выбора модели. Функция всегда использует выбранную там модель, независимо от того, какая модель стоит в чате.

Если отдельная модель удалена или отключена, Breezell пытается выбрать другую доступную, предпочитая того же провайдера. Проверьте выбор: возврат к модели чата не гарантирован, а переключатель отдельной модели остаётся включённым.

### Отдельные модели

<BzJietu ming="ui-features-commit" />

| Параметр | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="models.analysisModel.title" /> | Вкл.: автоматический выбор | <BzWenben jian="models.analysisModel.desc" /> |
| <BzWenben jian="models.teamDesignModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Участники команды, которые занимаются UI, визуальной частью и доводкой страниц в режиме Teams |
| <BzWenben jian="models.teamBugfixModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Участники команды, которые находят, воспроизводят и исправляют ошибки в режиме Teams |
| <BzWenben jian="models.scmModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Сообщение коммита, которое генерируется в Source Control |

Типичная настройка: общаться в чате с `claude-opus-5`, а вспомогательные задачи отдать модели поменьше. В примере выше строка <BzWenben jian="models.scmModel.title" /> переключена на <BzWenben jian="models.scmModel.custom" /> и работает на `claude-haiku-5-5`, которая пишет сообщения коммитов быстрее и дешевле. Стиль этих сообщений задаётся на странице Commit в [Настройках промптов и навыков](./prompt-settings#commit-message).

### Заголовок чата

<BzWenben jian="featureOptions.chatTitle.desc" />

| Параметр | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.chatTitle.autoUpdate" /> | Вкл. | <BzWenben jian="featureOptions.chatTitle.autoUpdateDesc" /> |
| <BzWenben jian="models.chatTitleModel.title" /> | <BzWenben jian="models.chatTitleModel.followChat" /> | <BzWenben jian="models.chatTitleModel.desc" /> |

### Подсказки для продолжения

<BzWenben jian="featureOptions.followUp.desc" /> По умолчанию эта функция выключена.

| Параметр | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.followUp.enable" /> | Выкл. | <BzWenben jian="featureOptions.followUp.enableDesc" /> |
| <BzWenben jian="featureOptions.followUp.count" /> | 4 | 2, 3 или 4 карточки с подсказками под каждым ответом. |
| <BzWenben jian="featureOptions.followUp.clickAction" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> — подсказка отправляется сразу; <BzWenben jian="featureOptions.followUp.clickInsert" /> — её можно сначала отредактировать. <BzWenben jian="featureOptions.followUp.clickActionDesc" /> |
| <BzWenben jian="models.followUpModel.title" /> | <BzWenben jian="models.followUpModel.followChat" /> | Здесь достаточно небольшой быстрой модели, например `claude-haiku-5-5`. |

### Cross-Check

Перед итоговым ответом Cross-Check сверяет крупные изменения с запросом и планом, а затем возвращает агенту недостающую работу. Небольшие изменения одного файла пропускаются. За ход допускается не более одной проверки и одного раунда исправлений; текущую проверку можно пропустить.

| Параметр | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.crossCheck.enable" /> | Выкл. | <BzWenben jian="featureOptions.crossCheck.enableDesc" /> |
| <BzWenben jian="models.crossCheckModel.title" /> | <BzWenben jian="models.crossCheckModel.followChat" /> | <BzWenben jian="models.crossCheckModel.desc" /> |

### Миф

Для ходов Myth можно настроить этапы проверки повторного использования, проверки изменений и документов повторного использования; модель и параметр «<BzWenben jian="featureOptions.myth.decisionMode" />» тоже находятся на этой карточке. Все пункты описаны на странице [Режим «Миф»](./myth-mode). Режим Myth обычно требует платный тариф; ориентируйтесь на то, что показывает приложение.

### Оптимизация промпта

<BzWenben jian="featureOptions.promptOptimize.desc" /> В этой карточке есть только строка модели: <BzWenben jian="models.promptOptimizeModel.title" />.

### Помощник выделения

Если выделить текст в ответе чата, появляется небольшая панель с кнопками «Цитата» и «Копировать». Помощник выделения добавляет к ним «Перевести» и «Найти».

| Параметр | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.selectionAssist.pill" /> | Вкл. | <BzWenben jian="featureOptions.selectionAssist.pillDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.pillPlacement" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> или <BzWenben jian="featureOptions.selectionAssist.pillAbove" /> от выделения. <BzWenben jian="featureOptions.selectionAssist.pillPlacementDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.translate" /> | Вкл. | <BzWenben jian="featureOptions.selectionAssist.translateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.reasoningTranslate" /> | Вкл. | <BzWenben jian="featureOptions.selectionAssist.reasoningTranslateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.search" /> | Вкл. | <BzWenben jian="featureOptions.selectionAssist.searchDesc" /> |
| <BzWenben jian="models.selectionAssistModel.title" /> | <BzWenben jian="models.selectionAssistModel.followChat" /> | Модель, которая выполняет перевод. |

## Выполнение

<BzWenben jian="featureOptions.toolPermissions.desc" /> Если переключатель выключен, агент останавливается перед действием такого типа и ждёт, пока вы одобрите или отклоните его в чате. Инструменты, которые только читают данные, — например чтение файлов, поиск по коду или веб-поиск, — никогда не ждут одобрения.

<BzJietu ming="ui-features-execution" />

| Переключатель | По умолчанию | Что охватывает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.edits" /> | Вкл. | Редактирование, запись, переименование и удаление файлов и папок, включая пакетные скрипты инструментов, записывающие файлы |
| <BzWenben jian="featureOptions.toolPermissions.terminal" /> | Вкл. | Команды терминала и их временные shell-скрипты; пакетные вызовы инструментов только для чтения не используют это разрешение |
| <BzWenben jian="featureOptions.toolPermissions.database" /> | Вкл. | Выполнение запросов и создание подключений или баз данных с помощью инструментов баз данных Breezell |
| <BzWenben jian="featureOptions.toolPermissions.media" /> | Выкл. | Генерация изображений |
| <BzWenben jian="featureOptions.toolPermissions.desktop" /> | Вкл. | Щелчки, ввод, нажатия клавиш, перетаскивание и запуск приложений через Computer Use; инструменты наблюдения не входят в эту категорию. См. [Управление экраном и голос](./computer-control) |
| <BzWenben jian="featureOptions.toolPermissions.externalBrowser" /> | Вкл. | Ввод, нажатия клавиш, переход на другие сайты и тому подобное во вкладках внешнего браузера, которыми вы поделились с Agent |
| <BzWenben jian="featureOptions.toolPermissions.mcpTools" /> | Вкл. | Инструменты с добавленных вами MCP-серверов |
| <BzWenben jian="featureOptions.toolPermissions.teams" /> | Выкл. | <BzWenben jian="featureOptions.toolPermissions.teamsDesc" /> в режиме Teams |

::: warning Автоодобрение терминала
По умолчанию этот переключатель включён. Если <BzWenben jian="featureOptions.toolPermissions.terminal" /> включено, агент без вопросов выполняет любую команду, которую сочтёт нужной, — например установку пакетов, сборку или удаление файлов. Включайте его только в проектах, где это безопасно, например когда есть чистое состояние Git, к которому можно вернуться.
:::

Даже если <BzWenben jian="featureOptions.toolPermissions.edits" /> включено, правки по-прежнему отображаются как изменения, которые можно проверить, — если только вы не включите ещё и <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> (см. ниже).

### Команды, всегда разрешённые в этом проекте

Изначально список пуст и действует в текущем проекте. При выключенном автоодобрении терминала выберите 「Always allow」 в карточке подтверждения команды. Совпадающие команды будут выполняться без вопросов; команды, способные удалить целую папку, по-прежнему требуют подтверждения. Удалите запись здесь, чтобы отозвать разрешение. Окно без проекта показывает списки всех проектов.

| Параметр | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.allowedCommands" /> | Пустой список | <BzWenben jian="featureOptions.toolPermissions.allowedCommandsDesc" /> |

### Субагенты

<BzWenben jian="featureOptions.subagents.desc" />

| Параметр | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.subagents.stopWithLead" /> | Выкл. | <BzWenben jian="featureOptions.subagents.stopWithLeadDesc" /> |
| <BzWenben jian="featureOptions.subagents.maxRunning" /> | 5 | <BzWenben jian="featureOptions.subagents.maxRunningDesc" /> Выберите 5, 10 или 20 либо введите любое число от 1 до 50. |

## Редактор

<BzJietu ming="ui-features-editor" />

### Поведение кода

| Переключатель | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.autoFixLint" /> | Вкл. | После каждой правки ошибки линтера, которые она внесла, отправляются ИИ вместе с результатом, и он исправляет их в том же ходе. |
| <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> | Выкл. | Правки ИИ принимаются сразу, без шага «принять / отклонить» в редакторе. |
| <BzWenben jian="featureOptions.codeBehavior.autoOpenFile" /> | Выкл. | Открывает каждый файл в редакторе, когда ИИ его редактирует. |
| <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefault" /> | Вкл. | <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefaultDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Как показывается страница, когда Agent просматривает сайты, см. таблицу ниже. |
| <BzWenben jian="featureOptions.codeBehavior.expandEditOnComplete" /> | Выкл. | <BzWenben jian="featureOptions.codeBehavior.expandEditOnCompleteDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPath" /> | Выкл. | <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPathDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.showInlineSuggestions" /> | Вкл. | Когда вы выделяете код в редакторе, рядом с ним появляются небольшие кнопки, чтобы добавить этот код в чат или отредактировать его. |

| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | Что происходит |
| --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Показывает предпросмотр только при необходимости или даёт вам взять управление. |
| <BzWenben jian="featureOptions.codeBehavior.browserBackground" /> | Страница остаётся в фоне, её можно открыть из беседы. |
| <BzWenben jian="featureOptions.codeBehavior.browserFollow" /> | Автоматически показывает отдельную вкладку Agent. |

### Уведомления

| Параметр | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.notifications.systemNotifications" /> | Вкл. | <BzWenben jian="featureOptions.notifications.systemNotificationsDesc" /> |
| <BzWenben jian="featureOptions.notifications.sound" /> | <BzWenben jian="featureOptions.notifications.sound.glass" /> | <BzWenben jian="featureOptions.notifications.soundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundBackground" /> | Выкл. | <BzWenben jian="featureOptions.notifications.soundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundForeground" /> | Выкл. | <BzWenben jian="featureOptions.notifications.soundForegroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSound" /> | <BzWenben jian="featureOptions.notifications.errorSound.disconnect" /> | <BzWenben jian="featureOptions.notifications.errorSoundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundBackground" /> | Выкл. | <BzWenben jian="featureOptions.notifications.errorSoundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundForeground" /> | Выкл. | <BzWenben jian="featureOptions.notifications.errorSoundForegroundDesc" /> |

При выборе звука он проигрывается один раз; то же происходит, когда вы включаете любой из звуковых переключателей. Звуки не воспроизводятся, пока не включён хотя бы один из переключателей для фона или текущего чата.

## Интеллект

<BzJietu ming="ui-features-intelligence" />

### Управление контекстом

| Параметр | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.contextManagement.autoPlanExecution" /> | Выкл. | <BzWenben jian="featureOptions.contextManagement.autoPlanExecutionDesc" /> |
| <BzWenben jian="featureOptions.contextManagement.planSwitchPref" /> | <BzWenben jian="planSwitch.alwaysAsk" /> | <BzWenben jian="featureOptions.contextManagement.planSwitchPrefDesc" /> |
| <BzWenben jian="featureOptions.nativeWebSearch.title" /> | <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | Позволяет модели использовать встроенный веб-поиск своего провайдера. Подробнее см. ниже. |

Для поддерживаемых текстовых моделей эта настройка определяет, добавляет ли Breezell встроенный поиск провайдера к запросу. Доступность резервного режима проверяется до отправки; ошибка поиска не запускает автоматически второй поиск через провайдера.

| Вариант | Что происходит |
| --- | --- |
| <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | Добавлять поиск провайдера, только если веб-инструменты Breezell недоступны до отправки запроса, например без входа в аккаунт. |
| <BzWenben jian="featureOptions.nativeWebSearch.always" /> | Добавлять поддерживаемый поиск провайдера к каждому запросу вместе с инструментами Breezell. |
| <BzWenben jian="featureOptions.nativeWebSearch.off" /> | Не добавлять встроенный поиск, управляемый Breezell. Это не отключает собственный поиск Perplexity. |

Поддерживаемые модели есть у Anthropic, OpenAI (включая Codex), Gemini с ключом API, xAI, Perplexity, OpenRouter (включая вход через аккаунт), Qwen и Zhipu. Исключены xAI code-fast, модели Qwen с open в имени и модели генерации медиа. Для Qwen с подключением в формате Anthropic встроенный поиск также не добавляется.

### Панели режимов

| Переключатель | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.entanglement.enable" /> | Вкл. | <BzWenben jian="featureOptions.entanglement.enableDesc" /> См. [Режим Entanglement](./entanglement-mode-overview). |

Переключателей навыков на этой странице нет: включайте и выключайте их по одному на панели Skills в беседе, см. [Использование навыков в чате](./prompt-settings#use-skills-in-a-chat).

## Система

<BzJietu ming="ui-features-system" />

### Доступ к внешним файлам

| Переключатель | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.externalFileAccess.allowRead" /> | Вкл. | Инструменты могут читать файлы за пределами открытой рабочей области, например исходный код библиотеки или файл конфигурации в вашей домашней папке. |
| <BzWenben jian="featureOptions.externalFileAccess.allowWrite" /> | Вкл. | Инструменты могут изменять файлы за пределами открытой рабочей области. Выключите этот параметр, если агент должен работать только с файлами проекта. |

### Скорость сети терминала

| Переключатель | По умолчанию | Что делает |
| --- | --- | --- |
| <BzWenben jian="featureOptions.netActivity.enable" /> | Вкл. | <BzWenben jian="featureOptions.netActivity.enableDesc" /> |
| <BzWenben jian="featureOptions.netActivity.precise" /> | Выкл. | Только в Windows, при включённой скорости сети терминала. <BzWenben jian="featureOptions.netActivity.preciseDesc" /> |

## Плагины

Группа появляется, только когда активный плагин предоставляет настройки функций. Карточки могут содержать переключатели, списки, ползунки, текстовые поля и выбор цвета. Названия, варианты и значения по умолчанию задаёт плагин; общего значения Breezell для них нет.

## Итог

- Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" />: Большинство встроенных настроек сохраняются сразу; исключения указаны выше.
- <BzWenben jian="featureOptions.group.models" />: Вспомогательные функции по умолчанию используют модель чата. У субагентов есть отдельный переключатель автоматического выбора.
- <BzWenben jian="featureOptions.group.execution" />: Какие действия агент выполняет без вопросов. Автоодобрение терминала включено по умолчанию; выключите его для проверки отдельных команд.
- <BzWenben jian="featureOptions.group.editor" />, <BzWenben jian="featureOptions.group.intelligence" />, <BzWenben jian="featureOptions.group.system" />: исправление ошибок линтера, уведомления, карточки плана, веб-поиск и доступ к файлам за пределами рабочей области.
