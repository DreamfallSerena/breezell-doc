---
title: Resumen de opciones de funciones
description: "Opciones actuales de Breezell y sus valores predeterminados: modelos de subagentes, títulos, Cross-Check, aprobaciones, navegador, notificaciones, búsqueda y ajustes de plugins."
---

# Resumen de opciones de funciones

**Opciones de funciones** es la página de Box en la que decides con qué modelo funciona cada función secundaria y hasta dónde puede actuar el agente por su cuenta. Tiene cinco grupos: <BzWenben jian="featureOptions.group.models" />, <BzWenben jian="featureOptions.group.execution" />, <BzWenben jian="featureOptions.group.editor" />, <BzWenben jian="featureOptions.group.intelligence" /> y <BzWenben jian="featureOptions.group.system" />.

Estos son los cinco grupos integrados. Si un plugin ofrece ajustes de funciones, aparece además un grupo <BzWenben jian="featureOptions.group.plugins" /> al final.

::: tip Sobre las pantallas de esta página
Los ejemplos de abajo reflejan los ajustes actuales y usan el idioma de esta página. Empiezan con los valores predeterminados de Breezell, salvo el ejemplo que muestra un modelo dedicado para los mensajes de commit. Puedes probar los interruptores y menús sin cambiar los ajustes de la aplicación.
:::

## Abrir Opciones de funciones

1. Abre Box (el lado **Box** del conmutador de la barra de título, o **Breezell: Open Settings** desde la paleta de comandos).
2. En el grupo <BzWenben jian="box.title" /> de la izquierda, haz clic en <BzWenben jian="tab.featureOptions" />.

<BzJietu ming="ui-box-features" />

La mayoría de las opciones integradas se guardan al instante y se aplican a todos los espacios de trabajo. La lista de comandos permitidos es independiente para cada proyecto. El modo preciso de Windows se guarda después de instalar correctamente su programa auxiliar; los campos de plugins pueden guardarse al confirmar, perder el foco o soltar un deslizador. Busca parte del nombre en la barra lateral de Box para ir a una opción.

La finalización automática no está en esta página. Su interruptor, su modelo y su protocolo tienen su propia página: <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.fim" />.

## Modelos

Teams, commits, títulos, sugerencias, Cross-Check, optimización de prompts y traducción siguen el modelo del chat de forma predeterminada. Sus interruptores permiten elegir modelos dedicados. Los subagentes usan el comportamiento de selección automática descrito abajo.

- Interruptor **desactivado** (predeterminado): la fila muestra <BzWenben jian="models.scmModel.followChat" />, y la función usa el modelo seleccionado bajo el campo de entrada del chat.
- Interruptor **activado**: la fila muestra <BzWenben jian="models.scmModel.custom" />, y debajo aparece un selector de modelo. La función usa siempre el modelo que elijas ahí, sea cual sea el que use el chat.

Si un modelo dedicado se elimina o desactiva, Breezell intenta elegir otro disponible y da prioridad al mismo proveedor. Revisa la selección: no vuelve necesariamente al modelo del chat y el interruptor de modelo dedicado sigue activado.

### Modelos dedicados

<BzJietu ming="ui-features-commit" />

| Opción | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="models.analysisModel.title" /> | Activado: selección automática | <BzWenben jian="models.analysisModel.desc" /> |
| <BzWenben jian="models.teamDesignModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Los miembros del equipo que se ocupan de la interfaz, del aspecto visual y del pulido de páginas en el modo Teams |
| <BzWenben jian="models.teamBugfixModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | Los miembros del equipo que localizan, reproducen y corrigen errores en el modo Teams |
| <BzWenben jian="models.scmModel.title" /> | <BzWenben jian="models.scmModel.followChat" /> | El mensaje de commit que se genera en Control de código fuente |

Una configuración habitual: chatear con `claude-opus-5` y dar a las tareas secundarias un modelo más pequeño. En el ejemplo de arriba, <BzWenben jian="models.scmModel.title" /> está cambiado a <BzWenben jian="models.scmModel.custom" /> y funciona con `claude-haiku-5-5`, que escribe los mensajes de commit más rápido y con menos coste. El estilo de esos mensajes viene de la página Commit de [Configuración de instrucciones y habilidades](./prompt-settings#commit-message).

### Título de conversación

<BzWenben jian="featureOptions.chatTitle.desc" />

| Opción | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.chatTitle.autoUpdate" /> | Activado | <BzWenben jian="featureOptions.chatTitle.autoUpdateDesc" /> |
| <BzWenben jian="models.chatTitleModel.title" /> | <BzWenben jian="models.chatTitleModel.followChat" /> | <BzWenben jian="models.chatTitleModel.desc" /> |

### Sugerencias de seguimiento

<BzWenben jian="featureOptions.followUp.desc" /> Esta función está desactivada de forma predeterminada.

| Opción | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.followUp.enable" /> | Desactivado | <BzWenben jian="featureOptions.followUp.enableDesc" /> |
| <BzWenben jian="featureOptions.followUp.count" /> | 4 | 2, 3 o 4 tarjetas de sugerencia bajo cada respuesta. |
| <BzWenben jian="featureOptions.followUp.clickAction" /> | <BzWenben jian="featureOptions.followUp.clickSend" /> | Con <BzWenben jian="featureOptions.followUp.clickSend" />, la sugerencia se envía al instante; con <BzWenben jian="featureOptions.followUp.clickInsert" />, puedes editarla antes de enviarla. <BzWenben jian="featureOptions.followUp.clickActionDesc" /> |
| <BzWenben jian="models.followUpModel.title" /> | <BzWenben jian="models.followUpModel.followChat" /> | Aquí basta con un modelo pequeño y rápido, como `claude-haiku-5-5`. |

### Cross-Check

Antes de la respuesta final, Cross-Check compara los cambios grandes con la solicitud y el plan, y devuelve al agente el trabajo pendiente. Omite los cambios pequeños de un solo archivo. Cada turno permite como máximo una revisión y una ronda de corrección; puedes omitir una revisión en curso.

| Opción | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.crossCheck.enable" /> | Desactivado | <BzWenben jian="featureOptions.crossCheck.enableDesc" /> |
| <BzWenben jian="models.crossCheckModel.title" /> | <BzWenben jian="models.crossCheckModel.followChat" /> | <BzWenben jian="models.crossCheckModel.desc" /> |

### Mito

En los turnos de Mito puedes configurar pasos como la comprobación de reutilización, la auditoría y los documentos de reutilización; el modelo y «<BzWenben jian="featureOptions.myth.decisionMode" />» también están en esta tarjeta. Cada ajuste se explica en [Modo Mito](./myth-mode). El modo Mito suele requerir un plan de pago; lo que vale es lo que muestre la aplicación.

### Optimizar prompt

<BzWenben jian="featureOptions.promptOptimize.desc" /> La tarjeta solo tiene la fila del modelo: <BzWenben jian="models.promptOptimizeModel.title" />.

### Asistente de selección

Cuando resaltas texto en una respuesta del chat, aparece una pequeña barra con Citar y Copiar. El asistente de selección le añade Traducir y Buscar.

| Opción | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.selectionAssist.pill" /> | Activado | <BzWenben jian="featureOptions.selectionAssist.pillDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.pillPlacement" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> | <BzWenben jian="featureOptions.selectionAssist.pillBelow" /> o <BzWenben jian="featureOptions.selectionAssist.pillAbove" />, respecto a la selección. <BzWenben jian="featureOptions.selectionAssist.pillPlacementDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.translate" /> | Activado | <BzWenben jian="featureOptions.selectionAssist.translateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.reasoningTranslate" /> | Activado | <BzWenben jian="featureOptions.selectionAssist.reasoningTranslateDesc" /> |
| <BzWenben jian="featureOptions.selectionAssist.search" /> | Activado | <BzWenben jian="featureOptions.selectionAssist.searchDesc" /> |
| <BzWenben jian="models.selectionAssistModel.title" /> | <BzWenben jian="models.selectionAssistModel.followChat" /> | El modelo que traduce. |

## Ejecución

<BzWenben jian="featureOptions.toolPermissions.desc" /> Cuando un interruptor está desactivado, el agente se detiene antes de ese tipo de acción y espera a que la apruebes o la rechaces en el chat. Las herramientas que solo leen, como leer archivos, buscar en el código o la búsqueda web, nunca esperan aprobación.

<BzJietu ming="ui-features-execution" />

| Interruptor | Predeterminado | Abarca |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.edits" /> | Activado | Editar, escribir, renombrar y eliminar archivos y carpetas, incluidos los scripts de herramientas por lotes que escriben archivos |
| <BzWenben jian="featureOptions.toolPermissions.terminal" /> | Activado | Comandos de terminal y sus scripts temporales de shell; los lotes de herramientas de solo lectura no usan esta aprobación |
| <BzWenben jian="featureOptions.toolPermissions.database" /> | Activado | Ejecutar sentencias y crear conexiones o bases de datos con las herramientas de base de datos de Breezell |
| <BzWenben jian="featureOptions.toolPermissions.media" /> | Desactivado | Generar imágenes |
| <BzWenben jian="featureOptions.toolPermissions.desktop" /> | Activado | Clics, escritura, pulsaciones, arrastres y apertura de aplicaciones con Computer Use; las herramientas de observación quedan excluidas. Consulta [Control de pantalla](./computer-control) |
| <BzWenben jian="featureOptions.toolPermissions.externalBrowser" /> | Activado | Escribir, pulsar teclas, cambiar de sitio web, etc. en las pestañas de un navegador externo que hayas compartido con el Agent |
| <BzWenben jian="featureOptions.toolPermissions.mcpTools" /> | Activado | Herramientas de los servidores MCP que añadiste |
| <BzWenben jian="featureOptions.toolPermissions.teams" /> | Desactivado | <BzWenben jian="featureOptions.toolPermissions.teamsDesc" /> en el modo Teams |

::: warning Aprobar terminal automáticamente
Este interruptor está activado de forma predeterminada. Con <BzWenben jian="featureOptions.toolPermissions.terminal" /> activado, el agente ejecuta cualquier comando que decida, como instalaciones, compilaciones o la eliminación de archivos, sin preguntar. Actívalo solo en proyectos donde sea seguro, por ejemplo con un estado de Git limpio al que puedas volver.
:::

Aun con <BzWenben jian="featureOptions.toolPermissions.edits" /> activado, las ediciones siguen apareciendo como cambios que puedes revisar, a menos que también actives <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> más abajo.

### Comandos siempre permitidos en este proyecto

La lista empieza vacía y pertenece al proyecto actual. Con la aprobación automática del terminal desactivada, elige 「Always allow」 en la tarjeta de confirmación para añadir un comando. Los comandos coincidentes se ejecutan sin preguntar; los que pueden borrar una carpeta entera siguen necesitando confirmación. Elimina una entrada aquí para revocar el permiso. En una ventana sin proyecto se muestran las listas de todos los proyectos.

| Opción | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.toolPermissions.allowedCommands" /> | Lista vacía | <BzWenben jian="featureOptions.toolPermissions.allowedCommandsDesc" /> |

### Subagentes

<BzWenben jian="featureOptions.subagents.desc" />

| Opción | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.subagents.stopWithLead" /> | Desactivado | <BzWenben jian="featureOptions.subagents.stopWithLeadDesc" /> |
| <BzWenben jian="featureOptions.subagents.maxRunning" /> | 5 | <BzWenben jian="featureOptions.subagents.maxRunningDesc" /> Elige 5, 10 o 20, o escribe cualquier número del 1 al 50. |

## Editor

<BzJietu ming="ui-features-editor" />

### Comportamiento del código

| Interruptor | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.autoFixLint" /> | Activado | Después de cada edición, los errores de lint que introdujo esa edición se devuelven a la IA junto con el resultado, para que los corrija en el mismo turno. |
| <BzWenben jian="featureOptions.codeBehavior.autoAcceptChanges" /> | Desactivado | Las ediciones de la IA se conservan de inmediato, sin el paso de aceptar / rechazar en el editor. |
| <BzWenben jian="featureOptions.codeBehavior.autoOpenFile" /> | Desactivado | Abre cada archivo en el editor cuando la IA lo edita. |
| <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefault" /> | Activado | <BzWenben jian="featureOptions.codeBehavior.markdownPreviewByDefaultDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Cómo se muestra la página cuando el Agent navega; consulta la tabla de abajo. |
| <BzWenben jian="featureOptions.codeBehavior.expandEditOnComplete" /> | Desactivado | <BzWenben jian="featureOptions.codeBehavior.expandEditOnCompleteDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPath" /> | Desactivado | <BzWenben jian="featureOptions.codeBehavior.pathCardEveryPathDesc" /> |
| <BzWenben jian="featureOptions.codeBehavior.showInlineSuggestions" /> | Activado | Cuando seleccionas código en el editor, aparecen junto a él pequeños botones para añadir ese código al chat o editarlo. |

| <BzWenben jian="featureOptions.codeBehavior.browserDisplay" /> | Efecto |
| --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Muestra una vista previa solo cuando hace falta, o te cede el control. |
| <BzWenben jian="featureOptions.codeBehavior.browserBackground" /> | La página queda en segundo plano; puedes abrirla desde la conversación. |
| <BzWenben jian="featureOptions.codeBehavior.browserFollow" /> | Muestra automáticamente la pestaña dedicada del Agent. |

### Notificaciones

| Opción | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.notifications.systemNotifications" /> | Activado | <BzWenben jian="featureOptions.notifications.systemNotificationsDesc" /> |
| <BzWenben jian="featureOptions.notifications.sound" /> | <BzWenben jian="featureOptions.notifications.sound.glass" /> | <BzWenben jian="featureOptions.notifications.soundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundBackground" /> | Desactivado | <BzWenben jian="featureOptions.notifications.soundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.soundForeground" /> | Desactivado | <BzWenben jian="featureOptions.notifications.soundForegroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSound" /> | <BzWenben jian="featureOptions.notifications.errorSound.disconnect" /> | <BzWenben jian="featureOptions.notifications.errorSoundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundBackground" /> | Desactivado | <BzWenben jian="featureOptions.notifications.errorSoundBackgroundDesc" /> |
| <BzWenben jian="featureOptions.notifications.errorSoundForeground" /> | Desactivado | <BzWenben jian="featureOptions.notifications.errorSoundForegroundDesc" /> |

Al elegir un sonido, este se reproduce una vez, y lo mismo ocurre al activar uno de los interruptores de sonido. Los sonidos permanecen en silencio hasta que activas al menos uno de los interruptores de segundo plano o de chat actual.

## Inteligencia

<BzJietu ming="ui-features-intelligence" />

### Gestión del contexto

| Opción | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.contextManagement.autoPlanExecution" /> | Desactivado | <BzWenben jian="featureOptions.contextManagement.autoPlanExecutionDesc" /> |
| <BzWenben jian="featureOptions.contextManagement.planSwitchPref" /> | <BzWenben jian="planSwitch.alwaysAsk" /> | <BzWenben jian="featureOptions.contextManagement.planSwitchPrefDesc" /> |
| <BzWenben jian="featureOptions.nativeWebSearch.title" /> | <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | Permite que el modelo use la búsqueda web integrada de su proveedor. Consulta más abajo. |

En modelos de texto compatibles, controla si Breezell añade la búsqueda integrada del proveedor a una solicitud. La disponibilidad del modo de respaldo se comprueba antes del envío; un fallo de búsqueda no inicia automáticamente otra búsqueda con el proveedor.

| Opción | Qué ocurre |
| --- | --- |
| <BzWenben jian="featureOptions.nativeWebSearch.auto" /> | Añade la búsqueda del proveedor solo si las herramientas web de Breezell no están disponibles antes del envío, por ejemplo si no has iniciado sesión. |
| <BzWenben jian="featureOptions.nativeWebSearch.always" /> | Añade la búsqueda compatible del proveedor a cada solicitud, junto con las herramientas de Breezell. |
| <BzWenben jian="featureOptions.nativeWebSearch.off" /> | No añade la búsqueda nativa controlada por Breezell. No desactiva la búsqueda propia de Perplexity. |

Hay modelos compatibles de Anthropic, OpenAI (incluido Codex), Gemini con clave de API, xAI, Perplexity, OpenRouter (incluido el inicio de sesión), Qwen y Zhipu. Se excluyen xAI code-fast, los Qwen cuyo nombre contiene open y los modelos de generación multimedia. Las conexiones Qwen en formato Anthropic tampoco reciben búsqueda nativa.

### Panel de modos

| Interruptor | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.entanglement.enable" /> | Activado | <BzWenben jian="featureOptions.entanglement.enableDesc" /> Consulta [Modo Entanglement](./entanglement-mode-overview). |

Las skills no se activan desde esta página: actívalas o desactívalas una a una en el panel Skills de la conversación; consulta [Usar skills en un chat](./prompt-settings#use-skills-in-a-chat).

## Sistema

<BzJietu ming="ui-features-system" />

### Acceso a archivos externos

| Interruptor | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.externalFileAccess.allowRead" /> | Activado | Las herramientas pueden leer archivos fuera del espacio de trabajo abierto, por ejemplo el código fuente de una biblioteca o un archivo de configuración de tu carpeta personal. |
| <BzWenben jian="featureOptions.externalFileAccess.allowWrite" /> | Activado | Las herramientas pueden modificar archivos fuera del espacio de trabajo abierto. Desactívalo si el agente nunca debe tocar nada fuera del proyecto. |

### Velocidad de red del terminal

| Interruptor | Predeterminado | Qué hace |
| --- | --- | --- |
| <BzWenben jian="featureOptions.netActivity.enable" /> | Activado | <BzWenben jian="featureOptions.netActivity.enableDesc" /> |
| <BzWenben jian="featureOptions.netActivity.precise" /> | Desactivado | Solo en Windows, con la velocidad de red del terminal activada. <BzWenben jian="featureOptions.netActivity.preciseDesc" /> |

## Plugins

Solo aparece cuando un plugin activado ofrece ajustes de funciones. Las tarjetas pueden incluir interruptores, opciones, deslizadores, texto o colores. El plugin define los nombres, valores y opciones predeterminadas; no hay un valor común de Breezell.

## Resumen

- Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" />: La mayoría de los ajustes integrados se guardan al instante; las excepciones se indican arriba.
- <BzWenben jian="featureOptions.group.models" />: Las funciones secundarias siguen el modelo del chat de forma predeterminada. Los subagentes tienen su propio interruptor de selección automática.
- <BzWenben jian="featureOptions.group.execution" />: Lo que el agente puede hacer sin preguntar. La aprobación automática del terminal está activada de forma predeterminada; desactívala para revisar cada comando.
- <BzWenben jian="featureOptions.group.editor" />, <BzWenben jian="featureOptions.group.intelligence" />, <BzWenben jian="featureOptions.group.system" />: corrección de errores de lint, notificaciones, tarjetas de plan, búsqueda web y acceso a archivos fuera del espacio de trabajo.
