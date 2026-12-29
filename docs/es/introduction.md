---
title: Introducción
description: Conoce Breezell, un editor de código con IA basado en Code – OSS, y pasa de la instalación a tu primer cambio asistido por IA.
---

# Introducción

Breezell es un editor de código con IA basado en VS Code (Code – OSS). El editor, tus extensiones y tus atajos de teclado funcionan como ya los conoces, y junto a ellos hay una IA que puede leer tu proyecto, editar archivos, ejecutar comandos y usar herramientas por su cuenta.

## La ventana de Breezell

<BzJietu ming="ui-window" />

| | Parte | Qué es |
| --- | --- | --- |
| 1 | **Box \| Agents \| IDE** | Cambia toda la ventana entre **Box** (ajustes y datos), **Agents** (tus conversaciones y la IA) e **IDE** (el editor completo). |
| 2 | Conversaciones | Tus conversaciones, agrupadas por proyecto. |
| 3 | Chat | Donde hablas con la IA. Un chat también puede abrirse como pestaña del editor junto a tu código. |
| 4 | Modo | Cuánto puede hacer la IA en esta conversación, desde el chat simple hasta los agentes autónomos. Consulta [Modos](#modes). |
| 5 | Modelo | Qué modelo responde, con sus opciones de contexto, razonamiento y velocidad. |
| 6 | Editor | Los archivos en los que trabajáis la IA y tú, con un terminal debajo. La página **IDE** añade el explorador de archivos, la búsqueda, Git y las extensiones. |

### Agents, IDE y Box

**Agents** e **IDE** son donde trabajas. Agents pone primero tus conversaciones y puede mostrar el editor al lado; IDE es el editor completo, con el chat junto a tu código.

**Box** es la página de administración. Su barra lateral reúne los <BzWenben jian="box.title" /> (opciones de funciones, ajustes generales y de idioma, MCP y Skills, privacidad, funciones experimentales) y los datos relacionados con tu trabajo: <BzWenben jian="box.review.group" />, <BzWenben jian="box.memory.group" />, <BzWenben jian="box.storage.group" />, <BzWenben jian="box.perf.group" />, <BzWenben jian="box.database.group" /> y <BzWenben jian="box.vault.group" />. El chat sigue abierto mientras estás en Box. Los modelos y proveedores tienen su propia pestaña en la parte superior: <BzWenben jian="tab.models" />.

<BzJietu ming="ui-box" />

## Modos {#modes}

El selector de modo, abajo a la izquierda del cuadro de entrada del chat, decide qué puede hacer la IA. Cada modo tiene su propio icono:

| Modo | En palabras de Breezell |
| --- | --- |
| <BzMoshi moshi="normal" /> | <BzWenben jian="chatMode.normalDetail" /> — <BzWenben jian="chatMode.normalExplain" /> |
| <BzMoshi moshi="plan" /> | <BzWenben jian="chatMode.planDetail" /> — <BzWenben jian="chatMode.planExplain" /> |
| <BzMoshi moshi="analyze" /> | <BzWenben jian="chatMode.analyzeDetail" /> — <BzWenben jian="chatMode.analyzeExplain" /> |
| <BzMoshi moshi="entanglement" /> | <BzWenben jian="chatMode.entanglementDetail" /> — <BzWenben jian="chatMode.entanglementExplain" /> |
| <BzMoshi moshi="agent" /> | <BzWenben jian="chatMode.agentDetail" /> — <BzWenben jian="chatMode.agentExplain" /> |
| <BzMoshi moshi="myth" /> | <BzWenben jian="chatMode.mythDetail" />; consulta [Modo Mito](./myth-mode) |
| <BzMoshi moshi="agent_teams" /> | <BzWenben jian="chatMode.agentTeamsDetail" /> |
| <BzMoshi moshi="dark_selene" /> | <BzWenben jian="chatMode.darkSeleneDetail" /> |

Entanglement y Teams se desbloquean cuando cinco amigos te ayudan o con cualquier plan de pago. Myth suele requerir un plan de pago; durante un tiempo está abierto a todos, y lo que vale es lo que muestre la aplicación. Teams y DarkSelene consumen muchos más tokens que los demás modos. [Selección de modo](./mode-selection) explica cuándo conviene usar cada uno.

## Modelos

Breezell agrupa los modelos en cuatro tipos de proveedores:

- **Breezell**: los modelos oficiales de Breezell, con cargo a tu cuota de Breezell.
- **Iniciar sesión**: cuentas que ya tienes, como ChatGPT (Codex), GitHub Copilot, Kimi Code, Grok, DeepSeek, MiniMax, Muse Code (Meta) u OpenRouter. Consulta [Cuentas y uso](./accounts-and-usage).
- **Proveedores API**: APIs oficiales de los fabricantes con tu propia clave, como Anthropic, OpenAI, Gemini o DeepSeek.
- **Compatible con OpenAI**: hasta 50 ranuras para relays, pasarelas y proxies autoalojados.

Todo, salvo los modelos de Breezell, funciona con tu propia clave o cuenta. [API personalizada (BYOK)](./custom-api) lo explica paso a paso con modelos Claude.

## Qué más incluye Breezell

- **Super Memory**: memoria a largo plazo entre conversaciones, con una biblioteca de memoria que puedes explorar y editar. Consulta [Super Memory](./super-memory).
- **Breezell Mind**: mantiene las conversaciones largas dentro del presupuesto condensando el historial más antiguo en notas de trabajo, mientras el registro original se conserva en el disco.
- **Revisión de código**: una página para revisar los cambios de la IA, con diferencias por archivo y reversión con un clic.
- **Breezell Browser**: un navegador integrado que la IA puede abrir, leer y manejar.
- **MCP y Skills**: conecta herramientas externas mediante el Model Context Protocol y reutiliza skills en distintos proyectos. Consulta [Configuración de instrucciones y habilidades](./prompt-settings).
- **Base de datos**: conéctate a SQLite, MySQL, PostgreSQL, SQL Server, Oracle, MariaDB, MongoDB y Redis desde el propio editor.
- **Bóveda**: guarda las direcciones de los relays y las claves en el llavero del sistema y las rellena donde las necesitas.
- **Image Studio**: genera imágenes y vídeos. Consulta [Image Studio](./image-studio).
- **Control de pantalla**: deja que la IA maneje las aplicaciones de tu ordenador. Consulta [Control de pantalla y voz](./computer-control).
- **Teléfono**: conéctate al ordenador desde el teléfono, o programa en un espacio de trabajo en el propio teléfono. Consulta la [guía del móvil](./phone-guide).
- **Actualizaciones en caliente**: las nuevas versiones se descargan dentro del editor y se aplican tras reiniciar, sin necesidad de reinstalar.

## Primeros pasos

1. Descarga Breezell para tu plataforma e instálalo.
2. Inicia sesión en tu cuenta de Breezell.
3. Elige el idioma de la interfaz. Consulta [Configuración de idioma](./settings-page-language-settings).
4. Elige tus modelos: usa los modelos de Breezell de inmediato o trae tu propia clave con [API personalizada (BYOK)](./custom-api).
5. Abre una carpeta de proyecto, elige un modo y un modelo debajo del cuadro de entrada del chat, describe lo que quieres y envíalo.

> Breezell está basado en Code – OSS (licencia MIT). VS Code y Visual Studio Code son marcas comerciales de Microsoft Corporation. Breezell no está afiliado a Microsoft ni cuenta con su respaldo.
