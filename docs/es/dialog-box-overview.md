---
title: Resumen del cuadro de diálogo
description: Un recorrido completo por el panel de chat de Breezell, con la escritura y el envío de mensajes, los modos, los modelos, los menús @ y /, los botones de la bandeja, el uso y la compresión del contexto, los mensajes en cola y la reversión.
---

# Resumen del cuadro de diálogo

El panel de chat de Breezell, en las páginas **Agents** e **IDE**, es donde hablas con la IA: escribes la solicitud, eliges cómo trabaja la IA y qué modelo usa, adjuntas contexto y sigues su progreso. Esta página recorre cada una de sus partes.

::: tip Sobre las pantallas de esta página
Las imágenes de Breezell que verás a continuación son capturas de la interfaz real (versión 1.4.777). Siguen el idioma de esta página y el aspecto claro u oscuro de este sitio.
:::

## Las partes del panel de chat

<BzJietu ming="ui-chat-parts" />

| | Parte | Qué hace |
| --- | --- | --- |
| 1 | Botones del encabezado | **New Chat** (+), **Rules & Skills & Memory** (cuaderno) y **Chat History** (reloj). Rules & Skills & Memory abre el panel [Rules, Memories & Skills](./prompt-settings). |
| 2 | Campo de entrada | Donde escribes. Muestra <BzWenben jian="chat.input.placeholder" /> mientras está vacío. |
| 3 | Modo | Cómo trabaja la IA en este mensaje: solo chat, plan, análisis de solo lectura, edición de archivos y más. Consulta [Elegir un modo](#mode). |
| 4 | Modelo | El modelo que responde, seguido de su ventana de contexto y su esfuerzo de razonamiento; por ejemplo, `200K Medium`. Consulta [Elegir un modelo](#model). |
| 5 | Anillo de contexto | Cuánto se ha llenado la ventana de contexto. Haz clic en él para ver los detalles y para la compresión manual. Consulta [Uso del contexto](#context). |
| 6 | **@** | Añade al mensaje archivos, carpetas o chats anteriores. Consulta [Añadir contexto con @](#mention). |
| 7 | Enviar | Envía el mensaje. Mientras la IA responde, se convierte en un botón de detener. |
| 8 | Bandeja | La fila de botones bajo el campo de entrada: Breezell Browser, adjuntar, modo de imagen, Frases rápidas, Optimizar el prompt, MCP y Skills. Consulta [La bandeja](#tray). |

## Escribir y enviar un mensaje {#send}

1. Haz clic en el campo de entrada y escribe tu solicitud. Di qué quieres y dónde; por ejemplo, el archivo o la página.
2. Pulsa `Enter` para enviar. `Shift+Enter`, en cambio, empieza una línea nueva.

En cuanto hay texto, el botón de enviar pasa de gris a blanco:

<BzJietu ming="ui-chat-typed" />

Para añadir una imagen, pégala en el campo de entrada o arrástrala hasta él. Para añadir otros archivos, usa el clip de la bandeja. En el editor, selecciona código y pulsa `Ctrl+L` (`Cmd+L` en macOS) para añadir la selección al chat. Las mismas teclas en una pestaña de imagen o de PDF añaden ese archivo al cuadro de mensaje.

Para dictar en lugar de escribir, activa primero <BzWenben jian="experimental.voiceInput.title" /> en Box ▸ <BzWenben jian="experimental.title" /> y pulsa el micrófono del cuadro de mensaje; consulta [Voz](./computer-control#voice).

### Mientras la IA responde

El botón de enviar se convierte en un botón blanco de detener con un cuadrado. Haz clic en él para detener la respuesta.

Mientras tanto, puedes seguir escribiendo. Los mensajes que envías mientras se genera una respuesta no se pierden: esperan encima del campo de entrada, bajo <BzWenben jian="chat.queue.queued" canshu="2" />, y se envían uno tras otro cuando la IA queda libre.

<BzJietu ming="ui-chat-queue" />

Cada mensaje en cola tiene estos botones: <BzWenben jian="chat.queue.moveUp" /> y <BzWenben jian="chat.queue.moveDown" /> (cuando hay más de uno), <BzWenben jian="common.edit" /> (lo devuelve al campo de entrada), <BzWenben jian="chat.queue.sendNow" /> (detiene la respuesta actual y envía este) y <BzWenben jian="common.delete" />. También puedes arrastrarlos para cambiar el orden. Si un mensaje en cola no se puede enviar, el motivo aparece debajo; por ejemplo, <BzWenben jian="chat.queue.notSent.turnError" />

## Elegir un modo {#mode}

Haz clic en la cápsula del modo, abajo a la izquierda del campo de entrada. Pasa el puntero sobre un modo para leer lo que hace:

<BzJietu ming="ui-mode-menu" />

| Modo | En resumen |
| --- | --- |
| [Chat](./mode-selection#chat) | <BzWenben jian="chatMode.normalDetail" />: <BzWenben jian="chatMode.normalExplain" /> |
| [Plan](./mode-selection#plan) | <BzWenben jian="chatMode.planDetail" /> |
| [Analyze](./mode-selection#analyze) | <BzWenben jian="chatMode.analyzeDetail" /> |
| [Entanglement](./mode-selection#entanglement) | <BzWenben jian="chatMode.entanglementDetail" /> |
| [Agent](./mode-selection#agent) | <BzWenben jian="chatMode.agentDetail" /> |
| [Myth](./mode-selection#myth) | <BzWenben jian="chatMode.mythDetail" /> |
| [Teams](./mode-selection#teams) | <BzWenben jian="chatMode.agentTeamsDetail" /> |
| DarkSelene | <BzWenben jian="chatMode.darkSeleneDetail" /> |

Agent es el modo predeterminado y sirve para la mayoría de las tareas. El modo que elijas se aplica a partir de tu siguiente mensaje; cuando envías un mensaje en otro modo, una línea <BzWenben jian="chatMode.switchedTo" canshujian="chatMode.planLabel" /> marca el cambio en la conversación.

Entanglement y Teams están bloqueados hasta que cinco amigos te ayuden a desbloquearlos o hasta que compres cualquier plan. Un modo bloqueado muestra un candado en el menú, y su descripción indica tu progreso:

<BzJietu ming="ui-mode-locked" />

## Elegir un modelo {#model}

Haz clic en el nombre del modelo, junto al modo. El selector de modelos tiene un cuadro de búsqueda, los orígenes de los modelos y la configuración de cada modelo (ventana de contexto, esfuerzo de razonamiento, Fast). Se describe paso a paso en [API personalizada (BYOK)](./custom-api#use-claude-in-chat).

<BzJietu ming="chat-picker-api" />

El texto que sigue al nombre del modelo es un breve resumen de esa configuración: `200K Medium` significa una ventana de contexto de 200K y un esfuerzo de razonamiento medio; `1M High Fast` significa la ventana de 1M, esfuerzo alto y Fast. Consulta [Context, Reasoning y Fast](./custom-api#context-reasoning-and-fast).

## Añadir contexto con @ {#mention}

Escribe `@` en el campo de entrada o haz clic en el botón **@**. El menú se abre justo encima del campo de entrada:

<BzJietu ming="ui-at" />

| Opción | Añade |
| --- | --- |
| apps | Una aplicación que conectaste a Breezell. |
| files | Un archivo del espacio de trabajo. |
| folders | Una carpeta completa. |
| chats | Una conversación anterior. La IA recibe una referencia a su transcripción y la lee cuando la necesita, así que puedes incluir varios chats sin llenar el contexto. |

No hace falta abrir antes una categoría: escribe justo después de `@` y Breezell busca en archivos y carpetas a la vez. Los archivos abiertos aparecen primero, marcados como `Recent`. Usa las teclas de flecha y `Enter`, o haz clic.

<BzJietu ming="ui-at-search" />

Dentro de files y folders, un chip en el encabezado del menú alterna entre <BzWenben jian="inputToolbar.filterOn" /> y <BzWenben jian="inputToolbar.filterOff" />: <BzWenben jian="inputToolbar.toggleWorkspaceNoiseFilter" />. Si no hay coincidencias, Breezell ofrece los archivos con cambios sin confirmar, marcados como `Changed`.

Cada elemento que eliges se convierte en una etiqueta dentro de tu mensaje, así la IA sabe exactamente a qué archivo, carpeta o chat te refieres.

## Skills y frases rápidas con / {#slash}

Escribe `/` al principio del campo de entrada para ver tus [frases rápidas](#quick-phrases) y tus skills en una sola lista:

<BzJietu ming="ui-slash" />

- Al elegir una frase rápida, se hace lo que esa frase tenga configurado: insertar su texto, enviarlo o ejecutarlo en el terminal.
- Al elegir una skill, se añade al mensaje, así que la IA usa esa skill para esta solicitud.
- Las skills desactivadas aparecen atenuadas, con un interruptor en la fila; activa una aquí mismo para usarla.

## La bandeja bajo el campo de entrada {#tray}

La bandeja de borde discontinuo que hay bajo el campo de entrada contiene siete botones. Pasa el puntero sobre un botón para ver su nombre.

| Botón | Qué hace |
| --- | --- |
| Breezell Browser (globo terráqueo) | Abre el panel del navegador integrado de Breezell. |
| <BzWenben jian="inputToolbar.attach" /> (clip) | Adjunta al mensaje archivos de tu equipo. |
| Modo de imagen (icono del pincel) | Envía el mensaje directamente a un modelo de imágenes. Consulta [Image Studio](./image-studio). |
| <BzWenben jian="inputToolbar.quickPhrases" /> | Tus frases y comandos guardados. |
| <BzWenben jian="inputToolbar.optimizePrompt" /> (varita) | Reescribe lo que has escrito como un prompt más claro. |
| MCP | Activa o desactiva servidores MCP. |
| <BzWenben jian="inputToolbar.skills" /> (capas) | Activa o desactiva skills. |

Un pequeño punto verde en MCP o en Skills indica que hay al menos uno activado. Cuando el panel de chat es estrecho, Breezell Browser pasa a un menú **⋯** (<BzWenben jian="inputToolbar.more" />). Cuando has referenciado una conversación desde Chat History, aparece en la bandeja un botón azul <BzWenben jian="inputToolbar.referenced" />; haz clic en él para quitar la referencia.

### Breezell Browser {#browser}

Breezell Browser es el navegador integrado en Breezell. Las páginas se abren en pestañas del editor, justo al lado de tu código.

<BzJietu ming="ui-browser" />

- Escribe una URL, un `:puerto` o la ruta de un archivo HTML local en el campo de arriba y pulsa `Enter` o <BzWenben jian="browserPanel.open" />. Las palabras corrientes se buscan directamente en la web. También puedes pulsar el botón de la carpeta (<BzWenben jian="browserPanel.pickLocalHtml" />) o arrastrar un archivo al panel.
- <BzWenben jian="browserPanel.openBlank" /> abre una pestaña vacía. Los archivos HTML y los servidores locales que se pueden previsualizar aparecen en <BzWenben jian="browserPanel.quickSection" />, y las páginas visitadas hace poco, en <BzWenben jian="browserPanel.recentSection" />.
- Cuando hay páginas abiertas, el panel las muestra como pestañas: haz clic en una para cambiar a ella y usa los botones de su fila para silenciarla o cerrarla. El botón del encabezado silencia todas las pestañas.

Si quieres ver o no el navegador que usa la propia IA se elige en <BzWenben jian="featureOptions.codeBehavior.browserDisplay" />, dentro de [Opciones de funciones](./feature-options-overview):

| Opción | Efecto |
| --- | --- |
| <BzWenben jian="featureOptions.codeBehavior.browserAuto" /> | Muestra una vista previa o te cede el control cuando hace falta. |
| <BzWenben jian="featureOptions.codeBehavior.browserBackground" /> | Se ejecuta en segundo plano; puedes abrir la página desde la conversación. |
| <BzWenben jian="featureOptions.codeBehavior.browserFollow" /> | Muestra automáticamente la pestaña dedicada del Agent. |

### Frases rápidas {#quick-phrases}

Las frases rápidas son textos y comandos que usas a menudo. El botón abre tus favoritas; haz clic en una para usarla.

<BzJietu ming="ui-phrases" />

Haz clic en <BzWenben jian="quickPhrases.manage" /> para abrir el gestor. A la izquierda aparecen todas las frases y a la derecha tus favoritas, que son las que muestra el botón.

<BzJietu ming="ui-phrases-manage" />

- Haz clic en la estrella de una frase, o selecciónala y haz clic en la flecha del centro, para añadirla a <BzWenben jian="quickPhrases.favorites" />. También puedes arrastrarla a la derecha. La **×** de una favorita solo la quita de las favoritas.
- El lápiz de una favorita sirve para editarla; la papelera de la izquierda elimina la frase.
- <BzWenben jian="common.add" />, en la parte superior, abre el editor para crear una frase nueva:

<BzJietu ming="ui-phrase-edit" />

Cada frase tiene un nombre, un contenido y un tipo de acción:

| Tipo | Al elegir la frase |
| --- | --- |
| <BzWenben jian="quickPhrases.insert" /> | El contenido se coloca en el campo de entrada, así que todavía puedes editarlo antes de enviarlo. |
| <BzWenben jian="quickPhrases.send" /> | El contenido se envía como mensaje al instante. |
| <BzWenben jian="quickPhrases.terminal" /> | El contenido se ejecuta como comando en un terminal. Un <BzWenben jian="quickPhrases.workingDirectory" /> opcional indica la carpeta en la que se ejecuta. |

Las frases rápidas también aparecen en el [menú `/`](#slash).

### Optimizar el prompt {#optimize}

Escribe una solicitud aproximada y haz clic en la varita. Breezell la reescribe como un prompt más claro y primero te muestra el resultado; no se envía nada.

<BzJietu ming="ui-optimize" />

- <BzWenben jian="promptOptimize.replace" /> coloca el texto nuevo en el campo de entrada. Mientras no cambies el texto, volver a hacer clic en la varita equivale a <BzWenben jian="promptOptimize.undo" /> y recupera tu texto original.
- <BzWenben jian="promptOptimize.retrySame" /> escribe otra versión; <BzWenben jian="promptOptimize.dismiss" /> cierra el panel.
- Con el campo de entrada vacío, la varita solo muestra <BzWenben jian="inputToolbar.optimizePromptEmpty" />.

La reescritura usa el modelo de Chat, a menos que le asignes uno dedicado en [Opciones de funciones](./feature-options-overview) (<BzWenben jian="models.promptOptimizeModel.title" />).

### MCP {#mcp}

El panel MCP muestra tus servidores MCP con su estado: verde significa conectado; rojo, que hay un error; gris, que está desactivado o no se ha iniciado.

<BzJietu ming="ui-mcp" />

- El interruptor activa o desactiva un servidor para la IA. El encabezado muestra cuántos están activados; por ejemplo, `2/3`.
- La flecha (<BzWenben jian="inputToolbar.referenceMcpServer" />) añade el servidor a tu mensaje, así que la IA usa sus herramientas para esta solicitud.
- **+** (<BzWenben jian="mcp.addServer" />) abre `mcp.json`, donde se añaden los servidores.

### Skills {#skills}

El botón Skills funciona igual para las skills, con las pestañas <BzWenben jian="skills.builtinTab" /> y <BzWenben jian="skills.myTab" />. Consulta [Usar skills en un chat](./prompt-settings#use-skills-in-a-chat).

::: warning Configura los servidores MCP y las skills antes de una conversación larga
<BzWenben jian="inputToolbar.toolsCacheTip" />
:::

## Uso y compresión del contexto {#context}

El anillo junto a **@** se va llenando a medida que la conversación usa la ventana de contexto del modelo. Pasa el puntero sobre él para ver las cifras, por ejemplo `69.3% - 94.2K / 136.0K context used`, y haz clic en él para abrir el panel **Context**:

<BzJietu ming="ui-context" />

La barra y la lista reparten los tokens usados por tipo. Pasa el puntero sobre una fila para resaltar su parte de la barra.

| Categoría | Qué cuenta |
| --- | --- |
| System prompt | Las instrucciones de Breezell para el modo actual |
| Tools | Las descripciones de las herramientas que la IA puede llamar |
| Rules | Tus reglas del espacio de trabajo o globales |
| Memories | Las memorias que se envían con la solicitud |
| Skills | La lista de skills activadas |
| MCP | Las herramientas de los servidores MCP activados |
| Subagents | El trabajo que hacen los subagentes |
| Conversation | Tus mensajes, las respuestas y los resultados de las herramientas |

### Compresión automática y manual

Cuando una conversación llega a cerca del 90 % de la ventana de contexto utilizable, Breezell la comprime automáticamente: los mensajes más antiguos se sustituyen por un resumen y la conversación continúa. No tienes que hacer nada.

Para liberar espacio antes, haz clic en <BzWenben jian="contextUsage.compress" /> en el panel Context (<BzWenben jian="contextUsage.compressTooltip" />). Mientras se ejecuta, el botón muestra <BzWenben jian="contextUsage.compressing" /> y un porcentaje. Después, el panel muestra uno de estos mensajes:

| Mensaje | Significado |
| --- | --- |
| <BzWenben jian="contextUsage.compressed" /> | Listo. |
| <BzWenben jian="contextUsage.nothingToCompress" /> | La conversación es demasiado corta para comprimirla. |
| <BzWenben jian="contextUsage.errorBusy" /> | Detén primero la respuesta y luego comprime. |
| <BzWenben jian="contextUsage.errorNoModel" /> | Elige primero un modelo bajo el campo de entrada. |

Cuando cambias a un modelo con una ventana de contexto más pequeña, el anillo puede mostrar <BzWenben jian="contextUsage.converting" /> mientras Breezell ajusta la conversación a la nueva ventana.

## Editar o revertir un mensaje enviado {#edit}

Pasa el puntero sobre uno de tus mensajes enviados. Aparece un lápiz arriba a la izquierda y una flecha de retorno a la derecha:

<BzJietu ming="ui-message-hover" />

- **Editar**: haz clic en el mensaje o en el lápiz, cambia el texto y vuelve a enviarlo.
- **Revertir** (<BzWenben jian="editor.revertToThisPoint" />): haz clic en la flecha y confirma. Los mensajes posteriores se eliminan y los archivos que cambiaron vuelven al estado que tenían en ese mensaje.

<BzJietu ming="ui-revert" />

Una reversión no se puede deshacer desde el editor, así que revisa el cuadro de diálogo antes de hacer clic en <BzWenben jian="editor.revertConfirmDo" />. Mientras la IA siga respondiendo en esta conversación, la flecha aparece atenuada; detén primero la respuesta.

### Cuando algo falla o se interrumpe {#retry}

Si se corta la conexión o el servicio falla temporalmente, Breezell lo reintenta por su cuenta y muestra el progreso. Si sigue fallando, pulsa <BzWenben jian="errorDisplay.retryButton" />. Si el error llega a mitad de una respuesta, lo que ya se mostraba se conserva, y con <BzWenben jian="errorDisplay.continueReply" /> puede seguir escribiendo desde ahí. Si un mensaje en cola no se envió solo, puedes pulsar <BzWenben jian="chat.queue.sendNow" />.

## Conservar o descartar los cambios de la IA {#changes}

Cuando la IA ha cambiado archivos, puedes decidir de una vez con <BzWenben jian="fileChanges.acceptAll" /> o <BzWenben jian="fileChanges.rejectAll" />, o revisarlos uno a uno en la revisión de código.

- <BzWenben jian="fileChanges.rejectAll" /> solo revierte los cambios que aún no has decidido; lo que conservaste antes no se toca.
- Un archivo que no se puede revertir no impide revertir los demás.

## Revisar cambios {#review}

En el modo [Analyze](./mode-selection#analyze) puedes pedir a la IA que revise directamente tus cambios:

1. Cambia el modo a Analyze.
2. Pulsa <BzWenben jian="review.entry.button" />, junto al menú de modos.
3. Elige el alcance: <BzWenben jian="review.scope.uncommitted" />, <BzWenben jian="review.scope.branch" />, un commit concreto o <BzWenben jian="review.scope.conversation" />.

La IA enumera uno por uno los problemas, con su gravedad y su ubicación, y después los comprueba otra vez. También sirve en conversaciones antiguas.

- **<BzWenben jian="review.deep.label" />**: actívala en el mismo menú; las revisiones siguientes también la usan. <BzWenben jian="review.deep.hint" />
- **Pasar las correcciones a otro modo**: marca los problemas que quieras resolver y, junto a <BzWenben jian="review.report.handTo" />, elige Agent, Entanglement o Myth. Los modos con candado necesitan desbloquearse antes o tener el plan correspondiente (Myth suele requerir un plan de pago; lo que vale es lo que muestre la aplicación).
- **<BzWenben jian="review.report.checkAgain" />**: cada problema se comprueba una segunda vez y la tarjeta muestra cómo avanza. Si falla, se intenta una vez más; si vuelve a fallar, la tarjeta indica el motivo y este botón repite solo la comprobación, no toda la revisión.
- **<BzWenben jian="review.again" />**: tiene en cuenta los problemas ya señalados y los que se entregaron a Agent para corregir. Si no hay problemas graves, el informe te dice que puedes parar después de arreglar estos.
- Los archivos binarios, generados, de bloqueo o demasiado grandes no se leen, y el informe lo indica.

También puedes revisar cambios desde el teléfono; consulta la [guía del móvil](./phone-guide).

## Atajos de teclado {#shortcuts}

| Teclas | Acción |
| --- | --- |
| `Enter` | Enviar el mensaje |
| `Shift+Enter` | Nueva línea |
| `@` | Abrir el menú de menciones |
| `/` al principio | Abrir las skills y las frases rápidas |
| `↑` `↓` y luego `Enter` | Moverse por un menú abierto y elegir |
| `Esc` | Cerrar el panel o el menú abierto |
| `Ctrl+L` / `Cmd+L` | Añadir al chat la selección del editor, o la pestaña de imagen o PDF actual |
| `Ctrl+Shift+L` / `Cmd+Shift+L` | Iniciar un chat nuevo |

## Consejos

- Agent es el modo adecuado para la mayor parte del trabajo. Cambia de modo solo cuando quieras un flujo de trabajo concreto, como un plan primero o un análisis sin ediciones.
- Indica a la IA el lugar correcto con `@`: un archivo o una carpeta funciona mejor que una descripción larga de dónde está algo.
- Mantén en buen estado las conversaciones largas con el anillo de contexto; la compresión es automática, y la compresión manual está ahí para cuando quieras liberar espacio tú mismo.
- Guarda como frases rápidas las solicitudes que escribes una y otra vez, y ejecuta los comandos del proyecto con el tipo Terminal.
- Configura los servidores MCP y las skills antes de una conversación larga, no a mitad de ella.
