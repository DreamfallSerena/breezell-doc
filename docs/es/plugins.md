---
title: Complementos
description: Instala complementos del mercado de Breezell o crea uno con la API de Breezell.
---

# Complementos

Un complemento de Breezell es una extensión de VS Code que además trae `vscode.breezell`, de modo que puede trabajar con el propio Breezell: el chat, el Agent, el selector de modelos y las pantallas del editor. Los complementos solo se ejecutan mientras has iniciado sesión en Breezell; al cerrar sesión se desactivan.

## Instalar y gestionar

Abre **Box ▸ Complementos**. El mercado lista todos los complementos publicados: búscalos, fíltralos por categoría, alterna entre código abierto y cerrado y pasa las páginas. Cada tarjeta tiene Instalar, Abrir, un interruptor de activación y Desinstalar.

- **Instalados** muestra una fila por complemento, con su estado, versión, origen, licencia, id y tarjetas para sus ventanas, lo que añade y sus permisos.
- **Desarrollar** crea un complemento a partir de una plantilla y enumera los pasos del código al mercado.
- **Instalar .vsix local** instala un paquete que hayas creado tú; un paquete cuya suma de comprobación no coincida con la publicada no se instala.
- **Actualizar**: en **Instalados** se actualiza a una versión nueva. Un complemento puede indicar qué versión de Breezell necesita; si necesita una más reciente no se descarga ni se instala, y el aviso de actualización te pide que actualices primero Breezell.
- **Iconos**: la página de complementos muestra el icono propio de cada complemento instalado.

Un complemento que añade un panel o una ventana también aparece bajo Complementos en la barra lateral de Box.

## Breezell Office {#office}

Breezell Office es un complemento del mercado que permite abrir y editar archivos de oficina dentro de Breezell. Requiere Breezell 1.4.775 o posterior.

1. Abre **Box ▸ Plugins** y busca **Breezell Office** en el mercado.
2. Pulsa «Instalar».
3. Abre un archivo en Breezell para verlo y editarlo directamente.

| Tipo | Archivos |
|---|---|
| Hojas de cálculo | xlsx, xlsm, xltx, xltm, csv, tsv, además de xls, xlsb, ods, et |
| Documentos | docx, docm, dotx, dotm, además de doc, rtf, odt, wps |
| Presentaciones | pptx, pptm, ppsx, potx, además de ppt, pps, dps |
| PDF | pdf (leer, buscar, anotar, firmar, rellenar formularios, modificar texto e imágenes, etc.) |
| Imágenes | png, jpg, gif, webp, bmp, avif, ico, tif, svg |

Los archivos en formatos antiguos o en otros formatos se guardan aparte como un xlsx, docx, pptx o png nuevo, y el original no cambia. Para crear un archivo nuevo, ejecuta **Libro nuevo**, **Documento de Word nuevo** o **Nueva presentación** en la paleta de comandos.

### Preguntar y pedir cambios al Agent

- Selecciona algo y pulsa **Preguntar en el chat** (`Ctrl+L`, `Cmd+L` en Mac): el archivo o la parte seleccionada se colocan en el cuadro de mensaje.
- El Agent puede leer, crear y modificar estos archivos. Los que están abiertos muestran al momento los cambios, marcados, y se pueden deshacer en un solo paso. La primera vez que el Agent usa estas herramientas te lo pregunta.

### Abrir directamente desde el equipo

1. Primero abre en Breezell un archivo de ese tipo.
2. Abre su menú (el icono de tres líneas), elige **Abrir estos archivos desde el sistema…** y marca los tipos de archivo.
3. A partir de entonces, al hacer doble clic en un archivo de esos tipos se abre en una ventana pequeña propia, sin necesidad de abrir antes Breezell.

Puedes anularlo cuando quieras en el mismo sitio. Para algunos tipos (por ejemplo las fotos) Windows vuelve a preguntar: elige Breezell Office y pulsa **Siempre**.

### A tener en cuenta

- Al guardar solo se modifica lo que has editado; las macros se conservan en el archivo, pero no se ejecutan. Si hay contenido que no se puede conservar, el archivo no se guarda y se te explica el motivo.
- Las tablas dinámicas se conservan, pero no se actualizan; el SmartArt de las presentaciones se puede ver, pero no modificar; en los PDF, el texto modificado no pasa solo a la línea siguiente, y el contenido escaneado no se puede modificar ni buscar.
- No se admiten imágenes HEIC ni archivos RAW de cámara.

## Agent Bridge {#agent-bridge}

Agent Bridge es un complemento del mercado que permite usar en Breezell programas agente de otras empresas, como Claude Code o Antigravity CLI.

- Una vez instalado y conectado, sus modelos aparecen en los menús de modelos.
- Pueden usar las herramientas de Breezell (por ejemplo, ejecutar scripts o el navegador integrado), y sus cambios pasan a revisión igual que las ediciones del propio Breezell.
- Pueden iniciar directamente subagentes de Breezell, y tú decides qué modelo usan (requiere Agent Bridge 1.2.14 o posterior).
- En las páginas de Claude Code y Antigravity CLI puedes activar **Keep running between messages** (mantenerse en ejecución entre mensajes): la respuesta siguiente empieza antes, pero ocupa más memoria. Está desactivado de forma predeterminada.

## Tipos de complementos

| Tipo | Qué es | Ejemplo |
|---|---|---|
| Pack | Sin código: skills, reglas para la IA, servidores MCP y temas declarados en `package.json` | Starter Pack |
| Panel | Un panel dentro de Breezell con su propia página, siguiendo la conversación | Focus Player |
| AI | Comandos que usan tu modelo de chat | Doc Writer |
| Window | Una ventana propia, que también puede abrirse sin el editor | Focus Timer |
| Conversation | Lee conversaciones, envía mensajes, aprueba llamadas a herramientas, e inicia, escribe y cierra subagentes | Chat Mirror |
| Screens | Botones, páginas, partes reemplazadas, bloques de código y modos en las propias pantallas de Breezell | Desk Pet |
| Companion | Una mascota sobre el cuadro de entrada que sigue lo que hace la IA | Desk Pet |
| Long-running | Mantiene una conversación hasta terminar algo, con límites y su propia página | Persistent (antes «Goal») |

Los tipos se combinan: un complemento puede traer skills, un panel, comandos de IA y una ventana. Para un complemento grande con su propia página de ajustes, datos descargados de una release de GitHub y una parte instalada en el sistema, mira Breezell IME.

## Crear un complemento

En Breezell, abre **Box ▸ Complementos ▸ Desarrollar**, escribe un id y un nombre, elige una plantilla (Pack, Panel, AI command, Window o Minimal) y si es de código abierto o cerrado, luego escoge una carpeta y ábrela en una ventana nueva. Pulsa **F5** para ejecutarlo.

Desde la línea de comandos (Node.js 18 o posterior):

```bash
curl -O https://raw.githubusercontent.com/BreezellCode/BreezellCode/main/plugins/devkit/breezell-plugin.mjs
node breezell-plugin.mjs init my-plugin --id my-name.my-plugin --display-name "My Plugin" --template webview
cd my-plugin
npm install
```

| Comando | Qué hace |
|---|---|
| `npm run build` / `npm run watch` | Empaqueta `src/extension.ts` en `dist/extension.js` con esbuild |
| `npm run typecheck` | Comprobación de tipos de TypeScript |
| `npm run validate` | Comprueba `package.json` |
| `npm run package:open` | Empaqueta como código abierto: el código fuente y los source maps van en el paquete |
| `npm run package:closed` | Empaqueta como código cerrado: solo código minificado, sin código fuente ni source maps |
| `npm run submit -- --market` | Añade el paquete al mercado |

## Qué puede hacer un complemento

Un complemento declara en `package.json` los permisos que necesita; lo que no declara se rechaza. Los permisos habituales, como saber cuándo empieza o termina un turno, se conceden de forma predeterminada. Los más delicados, como usar tu modelo de chat, leer conversaciones, enviar mensajes, aprobar llamadas a herramientas, leer tu código o el cuadro de entrada, cambiar un mensaje antes de enviarlo o leer tus claves de API personalizadas, se preguntan la primera vez que el complemento los usa y la respuesta se recuerda.

Los complementos no pueden llegar a tu cuenta, plan, cuota, facturación, ajustes de API personalizadas, diálogos de permisos, aprobaciones de herramientas ni a las pantallas de gestión de complementos. Lo que necesite tu intervención se muestra por encima de la ventana del complemento, y un botón que añada a Breezell se marca como "De complemento: nombre". Un complemento puede mostrar una barra de estado encima del cuadro de mensaje (por ejemplo, el progreso de Persistent), y los mensajes que envía solo indican quién los envió.

### Subagentes

Desde las versiones de Breezell posteriores a 1.4.56, un plugin también puede trabajar con subagentes: conversaciones propias que inicia una conversación en modo Agent o Entanglement, que conservan el modo de esa conversación y le informan al terminar. Con `chat.read`, un plugin lista los subagentes de una conversación y ve qué conversaciones son subagentes y qué hace cada uno; con `chat.send`, inicia uno con una tarea, le envía mensajes y lo cierra. Lo que un plugin envía así se muestra como del plugin, nunca como tuyo ni del agente principal, y el agente principal recibe aviso cuando un plugin inicia o cierra uno de sus subagentes. Consulta [Subagents](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/chat.md#subagents-chatread-chatsend) en la guía para desarrolladores.

## Publicar

Haz un fork del [repositorio BreezellCode](https://github.com/BreezellCode/BreezellCode), empaqueta el complemento (`npm run package:open` o `npm run package:closed`), ejecuta `npm run submit -- --market` y abre una pull request. La comprobación del mercado se ejecuta y un mantenedor lo revisa. Los complementos de código cerrado solo incluyen código minificado.

## Guía completa para desarrolladores

La guía completa —`package.json`, cada permiso, cada llamada de la API, errores, límites, el chat, modelos y proveedores, el Agent, las pantallas de Breezell, ventanas, reinicio, traducciones, seguridad, publicación y recetas— está en el repositorio:

- [Resumen de complementos](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/README.md)
- [Primeros pasos](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/getting-started.md)
- [Referencia de la API](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/api.md)
- [Permisos](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/permissions.md)
- [Chat y subagentes](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/chat.md)
- [Publicación](https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/publishing.md)

Todo complemento creado desde una plantilla incluye además una skill de IA en `.agents/skills/breezell-plugin/`, con esas páginas como referencias, para que un asistente pueda seguir la misma guía.
