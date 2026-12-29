---
title: Image Studio
description: "Genera y modifica imágenes y vídeos con Breezell: cómo abrirlo, cómo configurar los modelos, cómo retocar imágenes y dónde se guardan las obras."
---

# Image Studio

Image Studio es una ventana dedicada a las imágenes y los vídeos. También puedes generar imágenes directamente en la conversación sin abrirlo.

## Cómo abrirlo {#open}

- Pulsa el botón **Image Studio** de la barra de título.
- O ejecuta **Image Studio** en la paleta de comandos (`Ctrl+Shift+P`, `Cmd+Shift+P` en Mac).

La ventana se divide en **Inicio** (obras recientes), **Crear**, **Biblioteca** y **Ajustes**.

## Configurar los modelos {#models}

Abre **Box ▸ Modelos ▸ <BzWenben jian="box.models.group.image" />**. Los modelos de aquí sirven a la vez para la conversación, para el modo de imagen del cuadro de entrada y para Image Studio.

Orígenes disponibles:

| Origen | Descripción |
| --- | --- |
| Breezell | Usa la cuota de tu cuenta de Breezell. |
| Tus propios proveedores | Proveedores de API que pueden dibujar, por ejemplo OpenAI, Gemini, xAI, OpenRouter o una pasarela compatible con OpenAI. |
| Cuentas con sesión iniciada | Cuentas que pueden dibujar. Si falla una vía marcada como <BzWenben jian="box.imageGen.unverified" />, usa un proveedor de API. |

En esta página puedes añadir modelos, fijar el predeterminado con <BzWenben jian="box.imageGen.setDefault" />, probar a dibujar una imagen con <BzWenben jian="box.imageGen.try" /> y ajustar <BzWenben jian="box.imageGen.params" />.

En los **Ajustes** de Image Studio también puedes conectar tus propias API de imagen y vídeo (hay que iniciar sesión en Breezell). **El vídeo usa siempre esta configuración**.

## Generar imágenes en la conversación {#chat}

- **Pedir al Agent que dibuje**: describe directamente lo que quieres. La tarjeta muestra qué modelo se usa y ahí mismo se puede cambiar. Puedes adjuntar una imagen de referencia y pedirle que la modifique.
- **Modo de imagen**: pulsa <BzWenben jian="imageMode.label" /> en el cuadro de entrada y el mensaje va directamente al modelo de imagen; si adjuntas una imagen, puedes modificarla o usarla como referencia.
- Si no quieres confirmar cada vez, activa <BzWenben jian="imageGeneration.autoApprove" />.

## Generar {#create}

1. En la página **Crear**, elige **Imagen** o **Vídeo**.
2. Elige un modelo en el menú de modelos y describe la imagen que quieres. Puedes arrastrar o pegar imágenes de referencia.
3. Ajusta según necesites la relación de aspecto, la resolución, el número de imágenes, etc. Lo que se puede elegir depende del modelo.
4. Pulsa **Generar** (`Enter`; para una línea nueva, `Shift+Enter`).

Si quieres comparar modelos, activa **Comparar** para que de 2 a 4 modelos de imagen dibujen el mismo prompt.

Si no sabes cómo escribir el prompt, puedes usar **Mejorar**, o **Describir** para obtenerlo a partir de una imagen de referencia. Para estas dos funciones hay que configurar antes un modelo de chat en Box.

## Modificar imágenes {#edit}

| Función | Qué hace |
| --- | --- |
| **Editar una zona** | Marca en la imagen con un recuadro (o píntalo con el pincel) lo que quieres cambiar; cada zona puede tener su propia petición. |
| **Expansión inteligente** | Elige la relación de aspecto de destino y la posición de la imagen original, y la IA completa lo que falta alrededor. |
| **Quitar fondo** | Elimina el fondo y conserva la forma original. |
| **Variaciones** | Genera versiones distintas a partir de la misma imagen. |
| **Comparar** | Muestra el resultado editado junto al original. |
| **Ajustar y exportar** | Ajusta en tu equipo la exposición, el color, el recorte, la rotación y los filtros, sin llamar a ningún modelo. |

Para editar una zona hace falta un modelo que admita modificar imágenes. De un vídeo se puede capturar el fotograma actual para usarlo como primer fotograma del siguiente.

## Dónde se guardan las obras {#library}

- Las obras de Image Studio se guardan en este equipo junto con sus parámetros de generación; en **Biblioteca** puedes buscarlas, marcarlas como favoritas, añadirlas a colecciones y exportarlas por lotes.
- **Ajustes ▸ Almacenamiento** muestra las carpetas de las imágenes y los vídeos; puedes pulsar **Abrir carpeta**.
- Las imágenes de una conversación se pueden guardar donde quieras con <BzWenben jian="imageGeneration.download" /> en el visor.
- Un resultado marcado como **No guardado en la biblioteca** solo tiene un enlace, que puede caducar; descárgalo cuanto antes.

## A tener en cuenta {#notes}

- Las funciones, los tamaños y el número de imágenes de referencia que admite cada modelo son distintos; la interfaz avisa de las imágenes de referencia que no se van a usar.
- Generar gasta la cuota o el dinero del origen que uses.
- Eres responsable del contenido que generas; respeta las leyes y normas aplicables.
