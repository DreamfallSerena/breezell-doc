---
title: Control de pantalla y voz
description: Deja que la IA de Breezell mire la pantalla de este ordenador y maneje programas con el ratón y el teclado, y dicta o escucha con la voz. Incluye cómo activarlo, los permisos del sistema, cómo tomar el control y detenerlo, y las limitaciones.
---

# Control de pantalla y voz

**Computer Use** permite que Agent vea la pantalla de este ordenador y maneje otras aplicaciones con el ratón y el teclado. Es una función experimental que tienes que activar tú. No toca el teléfono; para que la IA maneje la pantalla del teléfono, consulta [Dejar que la IA controle la pantalla del teléfono](./phone-guide#screen-control).

## Activarlo {#enable}

1. Abre Box y entra en <BzWenben jian="experimental.title" />.
2. Activa el interruptor de la tarjeta de Computer Use (su título indica tu sistema).
3. En la conversación, usa el modo Agent, Entanglement o Myth y di directamente lo que quieres hacer.

Opciones de la tarjeta:

| Opción | Qué hace |
| --- | --- |
| <BzWenben jian="experimental.computerUse.frame" /> | Mientras actúa, los bordes de la pantalla se iluminan en naranja. No bloquea los clics y no aparece en las capturas de la IA. |
| <BzWenben jian="experimental.computerUse.yield" /> | Cuánto espera como máximo la IA mientras usas el ratón; consulta [Tomar el control y detener](#take-over). |
| <BzWenben jian="experimental.computerUse.nativeTool" /> | Hace que los modelos Claude usen la herramienta de manejo del ordenador para la que Anthropic los ha entrenado; cada solicitud gasta algunos tokens más. |
| <BzWenben jian="experimental.computerUse.live" /> | Una forma más rápida de controlar; consulta [Control de pantalla en tiempo real](#live). |

## Permisos del sistema {#permissions}

| Sistema | Qué hay que hacer |
| --- | --- |
| Windows | La tarjeta no pide configurar ningún permiso del sistema aparte. |
| macOS | <BzWenben jian="experimental.computerUse.macPermissions" /> |
| Linux | <BzWenben jian="experimental.computerUse.linuxPermissions" /> |

## Confirmación antes de actuar {#approval}

- Las acciones en el escritorio se aprueban automáticamente de forma predeterminada. Si prefieres que te pregunte antes, desactívalo en Box ▸ Opciones de funciones ▸ <BzWenben jian="featureOptions.toolPermissions.title" />.
- Cuando detecta una operación de borrado, te pregunta.
- Las contraseñas escríbelas tú.

::: warning Piénsalo antes de activarlo
La IA maneja tu escritorio y tus programas reales. Guarda antes el trabajo importante y fíjate en lo que hace.
:::

## Control de pantalla en tiempo real {#live}

Con <BzWenben jian="experimental.computerUse.live" /> activado, la IA puede hacer varias acciones de una vez, y también seguir al momento imágenes que no paran, como las de un juego. Solo mira la imagen de la pantalla y solo usa el ratón y el teclado normales, así que sirve para cualquier programa. Al activarlo sustituye al modo paso a paso, y la herramienta de manejo del ordenador de Claude deja de usarse.

Durante el control en tiempo real hay un panel en la pantalla, en el que puedes:

- Ver qué paso está haciendo.
- Escribir indicaciones en <BzWenben jian="desktopPanel.input" /> y pulsar <BzWenben jian="desktopPanel.send" />.
- Pulsar <BzWenben jian="desktopPanel.talk" /> para dar indicaciones hablando; puedes seguir hablando mientras actúa.
- Responder a sus preguntas, o pulsar <BzWenben jian="desktopPanel.open" /> para volver a la conversación.
- <BzWenben jian="desktopPanel.fold" /> o <BzWenben jian="desktopPanel.close" /> el panel.

## Tomar el control y detener {#take-over}

Puedes usar el ratón y el teclado en cualquier momento. La IA te espera primero y, cuando terminas, sigue sola. Si sigues usándolos más tiempo del configurado, el escritorio pasa a ser completamente tuyo y no continúa hasta que se lo devuelvas.

- La espera es de 10 segundos de forma predeterminada; puedes elegir 5, 10 o 30 segundos, y como máximo 120. Con 0, el escritorio es tuyo en cuanto lo tocas.
- Para tomar el control por iniciativa propia, pulsa <BzWenben jian="chat.control.take" /> en la pantalla o en la conversación (en la pantalla dice **Tomar el control**).
- Cuando termines, pulsa <BzWenben jian="chat.control.return" /> (en la pantalla dice **Devolver a Breezell**). Vuelve a comprobar la ventana y conserva tus cambios.
- Para terminar del todo, pulsa <BzWenben jian="chat.control.stop" /> (en la pantalla dice **Detener**).

## Antitrampas de los juegos {#anti-cheat}

En Windows, mientras detecta que se está ejecutando un juego con antitrampas, Breezell no envía ningún clic ni pulsación y explica el motivo en la respuesta. El antitrampas puede descartar las entradas simuladas, y las entradas enviadas por otros programas también pueden afectar a tu cuenta del juego. Cierra el juego y vuelve a intentarlo. Breezell no intenta saltárselo.

## Voz {#voice}

### Dictar mensajes {#dictation}

1. Activa <BzWenben jian="experimental.voiceInput.title" /> en Box ▸ <BzWenben jian="experimental.title" />.
2. Pulsa el micrófono del cuadro de entrada y empieza a hablar; el texto se escribe en el cuadro.
3. Si quieres que se envíe cuando dejas de hablar, activa <BzWenben jian="experimental.voiceInput.autoSend" />. Si has modificado el texto a mano, lo sigues enviando tú.

La voz solo se reconoce en este equipo, salvo que elijas un servicio en línea. La primera vez que hablas se descarga automáticamente el modelo de voz.

| Ajuste | Descripción |
| --- | --- |
| <BzWenben jian="experimental.computerUse.voiceEngine" /> | <BzWenben jian="experimental.computerUse.voiceEngine.fast" /> escribe mientras hablas y admite chino mandarín, cantonés, inglés, japonés y coreano; <BzWenben jian="experimental.computerUse.voiceEngine.wide" /> admite 30 idiomas y es algo más lento; <BzWenben jian="experimental.computerUse.voiceEngine.auto" /> elige según tu idioma. También puedes usar <BzWenben jian="experimental.computerUse.voiceEngine.online" />. |
| <BzWenben jian="experimental.computerUse.voiceLanguage" /> | Si solo hablas un idioma, selecciónalo y el reconocimiento será más preciso. |
| <BzWenben jian="voice.source" /> | Micrófono, audio del sistema o ambos. El audio del sistema de Windows incluye el sonido de todos los programas; con el reconocimiento en línea, el audio se envía a ese servicio. |
| <BzWenben jian="experimental.computerUse.voiceShortcut" /> | De forma predeterminada `Ctrl+Alt+M` (`Control+Option+M` en macOS); se puede cambiar. |

Si Windows indica que falta un componente, instala Microsoft Visual C++ Redistributable (x64) y vuelve a pulsar el micrófono. Si no se puede usar el micrófono, permítelo en la configuración de privacidad del sistema.

### Hablar con la IA y escuchar las respuestas {#replies}

Con el control de pantalla en tiempo real activado, al pulsar el atajo en cualquier programa o juego a pantalla completa hablas directamente con la IA. Si activas <BzWenben jian="experimental.computerUse.voiceReplies" />, cuando hablas con el panel del escritorio una voz del sistema lee lo que escribe la IA; en cuanto empiezas a hablar, se calla.
