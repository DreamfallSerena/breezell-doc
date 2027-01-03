---
editLink: false
next: false
---

# Registro de cambios

## 1.4.786 · Hot Update · 2027-01-02

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Estabilidad y rendimiento

- **Los proyectos grandes ya no dejan el equipo al máximo:** Cuando la IA buscaba o cambiaba código en un proyecto muy grande, Breezell podía hacer varias búsquedas a la vez: el procesador se quedaba al máximo y, a veces, el resultado no llegaba. Ahora las búsquedas se hacen por turnos y dejan parte del procesador para los demás programas, y sus resultados llegan. Buscar en una carpeta pequeña sigue siendo inmediato.
- **Menos trabajo después de un cambio:** Cuando la IA cambia varias funciones a la vez, una sola búsqueda encuentra todo lo que aún las usa. Si el proyecto es demasiado grande para revisarlo rápido, esa comprobación se omite en lugar de ocupar el equipo para nada.
- **Detener surte efecto al momento:** Al detener la respuesta, la búsqueda de texto en curso termina al momento y ya no sigue en segundo plano.

## 1.4.785 · Hot Update · 2027-01-01

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

**Esta versión cambia gran parte del código central y mejora el uso de Codex. Si encuentras un problema, vuelve a la versión anterior y avísanos: abre Box ▸ Actualizaciones, busca actualizaciones y elige 1.4.784 en «Cambiar a otra versión». Si se ofrece de nuevo la actualización, pulsa «Ahora no».**

### Chat

- **Codex y GPT ya no dan vueltas en círculo:** En tareas largas con una sesión de Codex u otros modelos GPT, la IA podía olvidar archivos que acababa de leer cuando se había usado más o menos la mitad del chat, y mirar los mismos una y otra vez. Está corregido. Si aun así vuelve a consultar lo mismo repetidamente, Breezell primero se lo indica y, si no avanza, la detiene.
- **Los resúmenes quedan a la vista:** Cuando la IA había escrito su resumen y un comando en segundo plano le hacía añadir una frase más, el resumen quedaba plegado bajo «Worked for». Ahora se queda fuera.
- **Se ve cómo avanza la comprobación de una revisión:** Mientras se comprueban los hallazgos, se ven el paso en curso y el tiempo que lleva. Si falla, se intenta una vez más; si vuelve a fallar, se indica el motivo y «Repetir solo la comprobación» evita repetir toda la revisión.

### Código

- **La búsqueda acierta antes:** Cuando la IA busca en tu código, los resultados más relevantes aparecen primero. Si no encuentra nada, vuelve a buscar por sí sola de otra manera y muestra nombres parecidos. También puede leer una función o clase directamente por su nombre.
- **Los archivos de solo lectura se indican como tales:** Si la IA debe cambiar un archivo que marcaste como de solo lectura, ahora dice que no puede, en lugar de mostrar el cambio como hecho mientras el archivo sigue igual.

### Estabilidad y rendimiento

- **Los archivos grandes usan menos memoria:** Al cambiar un archivo muy grande ahora solo se procesa la parte que cambia, con mucha menos memoria.
- **El uso de memoria se adapta a tu equipo:** Con mucha memoria libre, Breezell tiene más a mano y va más rápido. Cuando falta, primero libera memoria; el trabajo grande espera y sigue solo más tarde, y las respuestas en curso no se cortan.
- **Se conserva más tras un cierre inesperado:** Los chats se guardan más a menudo, y los cambios que aún no habías conservado ni descartado vuelven al abrir Breezell de nuevo.
- **Las imágenes grandes se pegan más rápido:** Pegar varias imágenes grandes a la vez tarda aproximadamente la cuarta parte.
- **Dos chats a la vez ya no se mezclan:** Con dos chats en marcha al mismo tiempo, lo que la IA pasaba a sus herramientas podía mezclarse. Está corregido.

## 1.4.784 · Hot Update · 2026-12-31

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Chat

- **La compresión ya no se queda en el 95 %:** Al comprimirse, los chats muy largos se quedaban a menudo varios minutos en el 95 %. Ahora siguen en pocos segundos, y Detener surte efecto al instante durante la compresión.
- **Los chats con imágenes ya no se comprimen una y otra vez:** Después de ver imágenes o capturas, el resultado de la compresión se conserva como debe: la IA ya no vuelve a comprimir en cada paso ni olvida lo que había hecho.
- **Las tareas largas son más estables:** En tareas largas, como las que duran toda la noche, las imágenes ya usadas, los subagentes terminados y los terminales cerrados liberan su memoria en lugar de acumularse.
- **Se ve qué se está ejecutando:** En un chat de Claude Code, el comando en curso se muestra con su nombre y el tiempo de ese paso, en lugar de «Deciding next step» todo el rato.

## 1.4.783 · Hot Update · 2026-12-31

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Chat

- **El chat ya no se queda parado al leer un subagente:** Cuando la IA lee un subagente, el chat principal o sus recuerdos y el equipo está ocupado o no hay red, sigue con lo que tiene en lugar de dejar parado todo el chat.
- **El progreso se puede leer en cualquier momento:** El agente principal y sus subagentes pueden leerse mientras el otro sigue trabajando, sin intentarlo una y otra vez.
- **El texto pegado ya no afecta al registro del chat:** El texto pegado desde Word o una página web puede llevar saltos de línea especiales; ahora el chat se actualiza y se lee bien con ellos.

## 1.4.782 · Hot Update · 2026-12-31

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Chat

- **Los nombres de archivo de una respuesta se abren:** Cuando la IA enumera imágenes o archivos por su nombre, un clic los abre desde la carpeta que nombra la respuesta, también los archivos del proyecto que Git ignora. Si no se encuentra un archivo, Breezell te avisa.
- **Legible en un panel estrecho:** La página de un subagente ahora se ajusta en un panel estrecho: el texto ya no queda en una letra por línea y los botones siguen a la vista.

## 1.4.781 · Hot Update · 2026-12-31

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Chat

- **«Enviar ahora» con una sola pulsación:** Mientras la IA responde, también con subagentes trabajando, «Enviar ahora» en un mensaje en cola muestra al instante que se está enviando, y el mensaje y sus adjuntos ya no vuelven al cuadro de texto.
- **Editar y reenviar con fluidez:** Cambiar un mensaje enviado y volver a enviarlo ya no se atasca, el cuadro de edición no se cierra solo y basta una pulsación.
- **Los mensajes anteriores siguen a la vista:** Salta a un mensaje anterior mientras la IA responde y la vista se queda donde estás leyendo.
- **Fluido tras mucho uso:** Con un historial largo, las ventanas ya no se detienen un momento cada cierto tiempo.
- **Copiar imágenes vuelve a funcionar:** Se pueden copiar las imágenes del chat, del navegador y de Image Studio.
- **Progreso correcto cuando Claude Code compacta un chat:** El progreso ya no vuelve a empezar una y otra vez.

### Control de la pantalla

- **Ya no se detiene solo mientras espera:** Cuando la IA espera más tiempo algo en la pantalla, ya no se detiene de repente ni dice que la detuviste tú.
- **«Ponlo en el escritorio» ya no interrumpe la programación:** Si pides el resultado en el escritorio mientras programas, la IA sigue trabajando con archivos y comandos. Cuando le pides controlar la pantalla, sigue usando solo el ratón y el teclado.

### Otros

- **Actualización del editor:** El editor pasa a VS Code 1.151.1, con sus correcciones de seguridad.
- **Los pasos se pliegan por completo:** Al cerrar un grupo de pasos en un chat, también se cierra lo que estaba abierto dentro.
- **Recuerdos correctos tras revertir:** Revertir un mensaje que habías vuelto a enviar ya no recupera el recuerdo antiguo que se había reemplazado.

## 1.4.780 · Hot Update · 2026-12-30

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

**Esta versión cambia parte del código central y rinde mucho mejor. Si encuentras un problema, avísanos pronto y vuelve a la versión anterior: abre Box ▸ Actualizaciones, busca actualizaciones y elige 1.4.779 en «Cambiar a otra versión». Si se ofrece de nuevo la actualización, pulsa «Ahora no».**

### Mapa de la conversación

- **El mapa crece mientras la IA responde:** Al enviar una pregunta, el mapa se actualiza junto con la respuesta sin esperar a que termine, en las tres vistas. Lo dibuja tu propio equipo, así que no gasta tokens.
- **La vista sigue lo que se escribe:** Si arrastras, cambias el zoom o seleccionas algo, el mapa se queda donde estás mirando. Pulsa «Seguir lo que se está escribiendo» para volver a alcanzarlo.

### Correcciones

- **Las páginas de los plugins vuelven a abrirse:** Breezell Office y las páginas de otros plugins ya no dejan de mostrarse por el error «Could not register service worker».
- **Más fluidez al leer recuerdos:** Con muchos recuerdos, la ventana se detiene mucho menos mientras la IA los lee, y usa menos memoria.
- **Funciona aunque el reloj esté mal:** La comprobación del plan ya no falla cuando el reloj del equipo está desfasado varias horas.
- **Listas largas más fluidas:** Muchos archivos cambiados, un historial de Git largo o una revisión de código grande se abren y se desplazan con más fluidez.

## 1.4.779 · Hot Update · 2026-12-30

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Mapa de la conversación

- **La conversación como un esquema:** Pulsa el botón del mapa bajo una respuesta, o elige «Mostrar como mapa» en la fila del título de la conversación o en el menú de la lista de conversaciones. Lo dibuja tu propio equipo, así que no gasta tokens.
- **Tres vistas:** «Mapa mental» resume una respuesta, «Lienzo» muestra toda la conversación con sus ramas y «Mapa de trabajo» enumera los archivos que la IA leyó o cambió y los comandos que ejecutó. Cambia de vista arriba a la izquierda.
- **Sigue desde el mapa:** Haz clic en un elemento para leerlo, ir a su mensaje, preguntar sobre él o continuar desde ahí. También puedes guardar el mapa como imagen, imagen vectorial o esquema.

### Correcciones

- **La ventana ya no se bloquea mientras la IA lee archivos:** Un archivo con un texto muy largo sin puntuación ni saltos de línea ya no deja la ventana sin responder ni detiene la conversación mucho tiempo en la exploración.
- **Ir a un mensaje es más preciso:** Ir a un mensaje desde la página de memoria de Box funciona aunque la conversación aún se esté abriendo.
- **Los archivos nuevos figuran como nuevos:** Los archivos que crea la IA ya no aparecen como modificados.

## 1.4.778 · Hot Update · 2026-12-29

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Conversaciones largas

- **Menos compresiones y en mejor momento:** Si un servicio admite menos contexto del que configuraste, Breezell recuerda su límite y te lo dice, en lugar de comprimir la conversación una y otra vez. Ante un límite por minuto espera y vuelve a enviar, sin comprimir. Si un servicio informa de un uso muy superior al real, la compresión se adelanta con mucha menos frecuencia.
- **Más errores resueltos solos:** Breezell reconoce más errores de «conversación demasiado larga», también en chino: comprime la conversación y sigue, en lugar de detenerla.

### Estabilidad

- **Seguir tras cerrarse la ventana:** Si una ventana se cierra o falla antes de terminar una respuesta, lo escrito se queda en la conversación. Ábrela de nuevo y pulsa «Continuar respuesta».

### Plugins

- **Las imágenes ya no parpadean:** Al pasar de una imagen a otra de la misma carpeta en una pestaña de Breezell Office, la página ya no parpadea.
- **Por qué no responde un modelo:** Cuando el modelo de un plugin no está disponible, el mensaje dice el motivo, por ejemplo que no has iniciado sesión o que no hay conexión.

## App del teléfono 1.0.31 · 2026-12-28

- Al trabajar en «Este teléfono», un mensaje al Agent conecta con tu ordenador por sí solo, también mediante Breezell remote. Ya no hace falta cambiar antes al ordenador.
- Si aún no hay modelos, en el primer uso la app se conecta para obtener los de tu ordenador y mientras tanto indica que se está conectando.
- Una conexión de Breezell remote hecha así termina tras cerca de un minuto sin uso, de modo que su tiempo no sigue contando.
- Breezell Office: las diapositivas ya no tiemblan al mover un objeto y las listas desplegables largas tienen el mismo aspecto que el resto.
- El espacio de trabajo del teléfono requiere Android 8 o posterior y Breezell 1.4.777 o posterior en el equipo.

## 1.4.777 · Hot Update · 2026-12-28

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Un espacio de trabajo en el teléfono (app para Android 1.0.30)

- **Programar en el propio teléfono:** La pantalla de inicio de la app ofrece ahora «Este teléfono». Los proyectos, archivos y conversaciones se guardan en él: lee archivos, edita código, usa una terminal y Git, o deja que el Agent haga el trabajo.
- **Con los modelos de tu ordenador:** Con el teléfono conectado a este equipo, el Agent del teléfono usa los modelos configurados aquí y ninguna clave se envía al teléfono. Activa o desactiva «Usar los modelos de este equipo en el teléfono» en la página del teléfono de Box.

### Control de la pantalla del teléfono

- **Control en directo:** El Agent puede seguir lo que se mueve en la pantalla del teléfono, como un juego sencillo. Necesita Android 11 o posterior y el teléfono pregunta antes si se puede grabar la pantalla. Toca la pantalla o pulsa Detener y la suelta.

## 1.4.776 · Hot Update · 2026-12-28

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Pantalla de inicio

- **Pantalla de inicio en Mac:** En algunos Mac, un recuadro claro tapaba cada letra de BREEZELL durante el inicio. Está corregido.

### App para teléfono y versión web 1.0.28

- **Archivos de oficina:** Abre, edita y guarda archivos de Excel, Word, PowerPoint, PDF e imágenes, del equipo y de GitHub.
- **Control del teléfono (app):** La IA abre una app sin configurar nada antes; para lo demás, el teléfono te pregunta y sigue cuando lo permites.
- **Edición de código:** El código conserva los colores al editarlo, y en archivos grandes se escribe con fluidez. Cada bloque de código de una respuesta tiene un botón para copiar.
- **Conexión:** Si el equipo deja de responder o se pierde la red, se detecta y se vuelve a conectar, en lugar de mostrar «Conectado» para siempre.

## 1.4.775 · Hot Update · 2026-12-28

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Archivos de oficina

- **El plugin Breezell Office:** Nuevo en el mercado de plugins: abre y edita hojas de cálculo, documentos, presentaciones, PDF e imágenes en Breezell. Pregunta en la conversación por lo que selecciones o deja que el Agent lo cambie.
- **Abrir archivos desde el ordenador:** Con el plugin instalado, elige los tipos de archivo en el menú de la barra de un archivo abierto. Después, un doble clic lo abre en una pequeña ventana propia, sin iniciar el editor.

### Conversaciones

- **Citar imágenes y PDF:** Pulsa Ctrl+L (Cmd+L en Mac) en una imagen o un PDF para añadir el archivo al cuadro de mensaje.
- **Cuando se agota el saldo:** Si el proveedor dice que se agotó el saldo o la cuota, se muestra tal cual, y no como una clave rechazada.
- **Proyectos en WSL:** Los cambios que el Agent hace con un script y esperan tu decisión ya se pueden conservar o deshacer con normalidad.

### Plugins

- **Iconos de los plugins:** La página de plugins de Box muestra el icono propio de cada plugin instalado.

## 1.4.774 · Hot Update · 2026-12-27

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Conversaciones

- **Conversaciones con muchas imágenes:** Una ejecución larga, la misma conversación abierta en dos ventanas o un plugin que lee conversaciones ya no agotan la memoria ni cierran la ventana.
- **Abrir una conversación muy grande:** Al abrirla desde otro proyecto, ya no se queda cargando.
- **Resumen automático de la conversación:** Lo que el modelo acaba de recibir y aún no ha leído se conserva entero siempre que se puede, así lee menos cosas dos veces.

### Límites de uso

- **Ves cuándo vuelve:** Cuando la cuenta con la que iniciaste sesión agota su límite, ves a qué hora se restablece aproximadamente y Breezell deja de reintentar una y otra vez. Si faltan menos de dos minutos, espera y sigue solo.

### Revisión de cambios

- **Una nueva revisión conoce las anteriores:** Sabe qué se informó, qué se entregó al Agent para corregir y qué archivos cambiaron después.
- **Sabes cuándo parar:** Si una nueva revisión no encuentra nada grave, el informe te dice que puedes terminar cuando se corrijan estos problemas.

## 1.4.773 · Hot Update · 2026-12-26

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

**Esta versión actualiza la mayor parte del código central para que todo vaya lo más fluido posible, y las pruebas a fondo no encontraron problemas. Si algo falla, avísanos y vuelve por ahora a la versión anterior: abre Box ▸ Actualizaciones, busca actualizaciones y elige 1.4.772 en «Cambiar a otra versión». Si se ofrece de nuevo la actualización, pulsa «Ahora no».**

### Conversaciones

- **Sin bloqueos con muchas conversaciones:** Guardar la lista de conversaciones ya no detiene la ventana varios segundos y usa mucha menos memoria.
- **Más difíciles de perder:** Los mensajes nuevos se guardan antes. Si no se pueden guardar durante varios minutos, se te avisa.
- **Una conversación que no se abre:** Ves si solo no se pudo leer o si sus mensajes ya no están, y puedes reintentar o quitarla de la lista.
- **Escritura en chino:** Corregido: después de que Breezell estuviera ocupado, el método de entrada solo escribía letras latinas. El final de una respuesta ya no interrumpe lo que escribes en otro campo.

### Servicios de modelos que configuras tú

- **«Demasiado largo» por error:** Con modelos que razonan, como DeepSeek, Kimi, GLM y Qwen, el razonamiento ya no se cuenta dos veces, lo que detenía los mensajes con «Request not sent».
- **Ajustes que un servicio rechaza:** Si un servicio no acepta el límite de salida o los ajustes de razonamiento, Breezell los adapta y envía de nuevo. Se te avisa si cambió tu ajuste de razonamiento.

### Tus claves y el teléfono

- **Las claves se quedan en el ordenador:** Con «Enviar claves al teléfono» desactivado, cambiar la dirección de un servicio desde el teléfono requiere escribir la clave de nuevo, y las guardadas nunca van a la nueva dirección. La copia de los ajustes también necesita esa opción.
- **Sin sesión, sin conexión:** El teléfono conectado se desconecta cuando termina su sesión o el ordenador cambia de cuenta.

### Estabilidad

- **Guardar los ajustes:** Con varias ventanas abiertas, los ajustes y la lista de conversaciones ya no quedan sin guardar cuando la base de datos está ocupada.
- **Cerrar Breezell:** Corregido un fallo ocasional en Windows al cerrar.

### App del teléfono 1.0.20

- **En segundo plano:** La app ya no se cierra sola cuando sigue conectada mucho tiempo.
- **Deslizar para pagar:** Al controlar la pantalla del teléfono, deslizar para pagar o confirmar te pregunta antes.
- **Texto sin guardar:** Se conserva al abrir más archivos, y al cerrar una pestaña se te pregunta si quieres guardar.
- **Android antiguo:** Una respuesta ya no deja la pantalla en blanco.

## 1.4.772 · Hot Update · 2026-12-24

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

**Esta versión rehace parte del código central. Si algo falla, vuelve a la 1.4.771: abre Box ▸ Actualizaciones, busca actualizaciones y elige 1.4.771 en «Cambiar a otra versión». Si se ofrece de nuevo la actualización, pulsa «Ahora no».**

### Control de la pantalla del teléfono (app 1.0.19)

- **Elige la pantalla:** Junto al cuadro de mensaje del teléfono, elige este teléfono, el equipo o ninguna pantalla. Solo se toca la que elijas.
- **Abrir apps:** Di qué app quieres: se abre y el trabajo sigue ahí, a pantalla completa o en una ventana pequeña. En iPhone solo puede abrir apps.
- **Pregunta antes:** Pregunta antes de pagar, borrar o enviar, encima de la app que se está usando.
- **Qué ve:** Solo mientras trabaja, ve la pantalla con los nombres de sus botones y campos. Las contraseñas las escribes siempre tú.

### App del teléfono

- **Sigue en segundo plano:** La conexión y los avisos de fin ya no se detienen al cambiar de app o apagar la pantalla.
- **Enviar imágenes:** Si el modelo elegido no puede ver imágenes, se te avisa. Las imágenes grandes que enviaste antes vuelven a verse en la conversación.

### Más fluido y ligero

- **Interfaz:** Box, los menús, el terminal y las conversaciones largas se abren y se desplazan con más fluidez.
- **Energía:** Menos trabajo para el procesador mientras llegan las respuestas y en reposo.
- **Memoria:** Los archivos cerrados liberan su memoria, y varios subagentes a la vez usan menos.

### Modelos

- **Kimi K3.2 Flash:** Disponible, con imágenes y vídeo.
- **Step 5:** Cinco niveles de razonamiento, y disponible en AIHubMix y Together.
- **GLM-5.4:** Disponible en OpenRouter y AIHubMix, con el precio correcto.

## 1.4.771 · Hot Update · 2026-12-23

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Revisar cambios (modo Analizar)

- **Revisa tu propio trabajo:** En el modo Analizar, pulsa «Revisar cambios» y elige los cambios sin confirmar, la rama actual, un commit o los cambios de esta conversación. Muestra cada problema con su lugar en el código y lo comprueba otra vez. También sirve en conversaciones antiguas.
- **Pasa los problemas a otro modo:** Elige los que quieras corregir y pásalos directamente a Agent, Entanglement o Mito.
- **Revisión a fondo:** Actívala en el menú de «Revisar cambios». Varios revisores se reparten el trabajo y encuentran más, con un consumo de tres a cuatro veces mayor.

### Uso de las cuentas

- **Cuánto ha usado cada cuenta:** En Box ▸ Modelos, abre un inicio de sesión como OpenAI Codex o GitHub Copilot para ver cuánto ha usado cada cuenta y cuándo se restablece, y cambiar entre ellas.
- **Cambia de cuenta en el chat:** Pulsa el uso junto al cuadro de mensaje para ver todas tus cuentas. Cuando a la actual le queda poco, Breezell sugiere cuál usar.

### Control del equipo (Computer Use)

- **Mac:** Los clics y la escritura vuelven a funcionar, y ya está disponible el control de pantalla en tiempo real (experimental).
- **Linux:** Corregido: Computer Use no funcionaba.

### Correcciones

- **Terminal sin salida:** La primera vez que se usa un terminal en una carpeta nueva, la pregunta de confianza aparece delante de ti y el comando ya no se queda esperando.
- **Memoria:** Breezell usa menos memoria en sesiones largas.
- **Descartar cambios:** Un archivo de plan reescrito vuelve a su contenido anterior en lugar de eliminarse. Si un archivo no se puede restaurar, los demás se restauran igualmente.
- **Razonamiento de Claude:** Los modelos Claude más recientes ya no dejan de razonar a mitad de una conversación que usa herramientas.

### App del teléfono y versión web 1.0.18

- **Revisar cambios:** Revisa tus cambios desde el teléfono y pasa los problemas a otro modo.
- **Rechazar todo:** Al terminar, muestra qué archivos no se pudieron restaurar y por qué.

## 1.4.770 · Hot Update · 2026-12-22

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Descartar y conservar

- **Descartar todo respeta lo que conservaste:** Ahora solo deshace los cambios que aún no has decidido. Todo lo que conservaste antes se queda.
- **Cambios sueltos, con precisión:** Descartar, conservar o restaurar un cambio afecta solo a ese cambio. Los archivos e imágenes renombrados, eliminados o creados de nuevo también vuelven bien.
- **Igual en todas partes:** El editor, la revisión de código y el teléfono coinciden en lo que se conservó y lo que se descartó.

### Funciones experimentales (Box ▸ Experimental, desactivadas por defecto)

- **Control de pantalla en tiempo real:** Actívalo en Computer Use. El modelo hace varias acciones de una vez, va más rápido y sigue pantallas en movimiento, como los juegos. Si mueves el ratón, te espera.
- **Entrada de voz:** Pulsa el micrófono del cuadro de mensaje y lo que digas se escribe en él. Por defecto, tu voz se reconoce solo en tu equipo.
- **Comprobaciones más rápidas:** Tras cambiar código, el modelo ejecuta solo las pruebas a las que puede afectar el cambio y dice cuáles ejecutó y cuáles omitió.
- **Control del teléfono:** El modelo puede usar tu teléfono Android por ti. Necesita la app 1.0.17 y, en el teléfono, activar Este teléfono ▸ Control de pantalla.

### Chat

- **Enlaces a archivos en las respuestas:** Los archivos que menciona una respuesta se abren mejor, también los del escritorio.
- **Conversaciones referenciadas:** La conversación que referencias se muestra por su título, así sabes cuál es.
- **Entiende «no controles mi pantalla»:** Si se lo pides, el modelo deja tu pantalla en paz.
- **Muchos subagentes a la vez:** Cuando la ventana tiene poca memoria, se ejecutan menos al mismo tiempo, y los trabajos largos se interrumpen menos.
- **Terminal:** Un comando interrumpido por un mensaje nuevo ya no aparece como detenido por ti, y la salida en chino no tiene espacios de más.

### App del teléfono y versión web 1.0.17

- **Entrada de voz:** Ya puedes dictar tus mensajes en el teléfono.
- **Cuentas con sesión iniciada:** Configura desde el teléfono el nombre, la red y los modelos de cada cuenta, y ve si se perdió la sesión.
- **Documentos de Mito:** Consulta en qué rama están guardados y súbela desde ahí.

## 1.4.769 · Hot Update · 2026-12-21

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Claude Opus 5.6 y Sonnet 5.6

- **Dos modelos nuevos:** Puedes usarlos con Breezell, Anthropic, OpenRouter, OpenCode Zen y Microsoft Foundry; las claves de API personalizadas también los reconocen. Si no aparecen en la lista, actívalos en Box, en la página de modelos.
- **Los razonamientos largos ya no se cortan:** Estos dos modelos no muestran nada mientras piensan. Ahora Breezell espera a que terminen en lugar de empezar de nuevo a la mitad.

### Gemini

- **Gemini Helium y Gemini 4 Carbon:** Ambos se pueden elegir en las listas de OpenRouter y Vertex AI, y AIHubMix ya incluye Gemini Helium.
- **Costes correctos:** El coste de Gemini 4 Carbon y Gemini 4 Argon se calcula con los precios actuales de Google. Antes se mostraba la mitad.

### Terminal

- **Las tareas largas van por separado:** El modelo da a cada tarea larga su propio comando: lo que termina antes se puede usar antes y el progreso queda a la vista.
- **Tiempo de espera más claro:** Mientras se espera un comando, se indica cuánto más puede tardar como máximo, y ya no parece bloqueado.

## 1.4.768 · Hot Update · 2026-12-21

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Cuentas con sesión iniciada

- **Importar y exportar:** El pool de cuentas de Box incluye «Importar cuentas…» y «Exportar cuentas…». Admiten varias cuentas a la vez, y el archivo exportado se puede proteger con una frase de contraseña. Se pueden leer el auth.json de Codex y los archivos exportados de varias herramientas habituales. Al importar una cuenta de ChatGPT, se cierra la sesión en la herramienta de origen; para evitarlo, marca «Solo token de acceso». Las cuentas de Claude no se pueden importar ni exportar.
- **Ajustes de cada cuenta:** Puedes darle un nombre a cada cuenta, elegir su red y los modelos que ofrece, y limitar cuántas cuentas trabajan a la vez. Si una cuenta pierde la sesión, se te avisa una vez.
- **Una clave ligada a una cuenta:** La clave que das a otra herramienta puede usar siempre la misma cuenta, sin pasar nunca a otra.
- **Usar en Codex:** Elige una cuenta de ChatGPT del pool y pásala a Codex. Antes se hace una copia del archivo de sesión que tenía Codex.

### Modo Mito

- **Encuentra mejor el código que ya existe:** Antes de escribir, Mito compara tu mensaje con las funciones y los tipos del proyecto. También encuentra el código cuyo nombre no dice para qué sirve, y así se escribe menos por duplicado.
- **Sus archivos no se mezclan con tus cambios de Git:** Los documentos y reglas que escribe Mito se guardan en una rama propia, breezell-myth. Ya no aparecen entre tus cambios ni se suben solos; tú decides en la página «Documentos» de Skynet.
- **Archivos confirmados antes:** Si el historial de Git del proyecto ya contiene archivos de Mito, se te pregunta una vez si quieres moverlos. Sin tu respuesta no se tocan. La rama propia se puede desactivar en Box, en las opciones de funciones.
- **La búsqueda sigue tras un corte de conexión:** Si la conexión se corta mientras Mito busca código existente, lo vuelve a intentar por sí solo, sin quedarse parado hasta que pulses reintentar.

### Se elimina el inicio de sesión de Google para Gemini

- **Usa una clave de API:** Las dos formas de entrar en Gemini con una cuenta de Google ya no existen. Gemini con clave de API funciona como antes. En las conversaciones que usaban la cuenta de Google, vuelve a elegir el modelo.

### Uso y correcciones

- **De dónde sale la cifra de uso:** El panel de uso indica si el total viene de la API o es una estimación local.
- **Respuestas que fallaban por completo:** Si a la respuesta de un servicio le falta algo, se muestra con normalidad en lugar de convertirse en un error. Si de verdad no se puede leer, el error explica el motivo en pocas palabras.

## 1.4.767 · Hot Update · 2026-12-21

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Correcciones

- **Añadir algo a mitad del trabajo:** Si detienes una respuesta a mitad de su lista de tareas, o simplemente envías algo nuevo, la IA sabe que quedó interrumpida y qué tareas siguen pendientes, y puede continuar teniendo en cuenta lo nuevo.
- **Otras interrupciones:** Si una respuesta se corta mientras espera una aprobación, comprime la conversación o se vuelve a conectar, o porque cierras Breezell, se retoma desde donde estaba.
- **Claude Code y Gemini:** Usados con el complemento, también continúan el trabajo anterior cuando envías un mensaje después de una interrupción.

## 1.4.766 · Hot Update · 2026-12-20

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Correcciones

- **Sesiones largas:** Trabajar durante horas, editar muchas veces un archivo grande o leer muchas imágenes usa mucha menos memoria, y la ventana ya no se cierra por eso.
- **Compresión de la conversación:** La conversación se comprime cuando está casi llena, no antes, ni otra vez justo después.
- **Modelos GPT:** En trabajos largos ya no se comprime antes de tiempo ni se pierden resultados anteriores de las herramientas.

## 1.4.765 · Hot Update · 2026-12-19

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Correcciones

- **Conversaciones largas:** Con una API personalizada, la IA recuerda los pasos que acaba de dar y sus resultados, y ya no repite el mismo paso.
- **Compresión:** Las conversaciones ya no se comprimen demasiado pronto ni con demasiada frecuencia.
- **Volver atrás:** Tras volver a un mensaje y enviar uno nuevo, la IA continúa con normalidad.

## 1.4.764 · Hot Update · 2026-12-19

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Novedades

- **Menú de modos de chat:** Junto a la lista se explica cuándo conviene cada modo y qué obtendrás. También funciona con el teclado.
- **OpenCode Go y Zen:** Cada plan muestra sus propios modelos, límites y precios.
- **API personalizadas:** Ya no hay un límite de 50: si todas están en uso, se añade otra.
- **Subagentes para Claude Code y Gemini:** Sus conversaciones pueden iniciar subagentes de Breezell con el modelo que elijas. Necesita Agent Bridge 1.2.14.

### Correcciones

- **Conversaciones largas:** Es más fácil continuar tras comprimir, reiniciar o restaurar: se conservan los resultados de los archivos leídos y los comandos ejecutados.
- **Avisos de detención:** La IA ya no dice que detuviste un comando que terminó ella misma.
- **Modo Mito:** Ya no sigue buscando y tomando notas cuando el trabajo está hecho, y su revisión de código reutilizable tiene un límite.
- **Cuadro de chat:** En macOS y Linux, Enter envía un mensaje que contiene la ruta de un archivo.
- **Proyectos en el teléfono:** Tras el primer mensaje en un proyecto nuevo, el teléfono se queda en la conversación en lugar de volver a la lista de proyectos.
- **Aviso de cambio de modo:** Solo aparece cuando cambias el modo tú.
- **Avisos de finalización:** Al abrirlos vuelves a la página desde la que enviaste el mensaje: la página Agents o el editor.

## 1.4.763 · Hot Update · 2026-12-18

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Novedades

- **Vista de Markdown:** El código, la vista previa y la edición junto a la vista previa están en un solo menú, y se conserva la posición al editar.
- **Gemini Helium:** Disponible mediante una API personalizada, con razonamiento ajustable.
- **Número de subagentes:** Pide a la IA que cambie cuántos subagentes trabajan a la vez (de 1 a 50). El ajuste también es más fácil de encontrar en Box.

### Correcciones

- **Conversaciones largas:** Con los modelos Claude, una conversación con espacio disponible se comprimía antes de tiempo o no podía continuar.
- **Varias ventanas:** MCP, el navegador, los terminales y la IA trabajan por separado en cada ventana. Recargar o cerrar una ya no interrumpe las demás.
- **Guardado de ajustes:** Los cambios hechos en distintas ventanas ya no se sobrescriben entre sí.
- **Archivos fuera del proyecto:** Si el acceso está desactivado, todas las formas de leer archivos respetan el ajuste.
- **Preguntas de Myth:** Tu respuesta, o el hecho de omitir una pregunta, llega a la IA una sola vez.
- **Conexión del teléfono:** Cuando el acceso remoto vuelve a estar disponible, el equipo se conecta solo, sin reiniciar Breezell.

## 1.4.762 · Hot Update · 2026-12-18

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Mejorado en esta actualización

- **Verificación de la suscripción:** Con una red lenta, la verificación ahora espera la respuesta en lugar de indicar un error.
- **API personalizada:** Mayor compatibilidad con servidores de terceros y menos errores de solicitud con el modo de pensamiento o al enviar imágenes.

## 1.4.761 · Hot Update · 2026-12-17

Esta actualización para la versión 1.4.7 no requiere reinstalación. También puedes buscarla en «Actualizaciones», al pie de la barra lateral de Box.

### Mejorado en esta actualización

- **Verificación de la suscripción** Si la conexión es inestable, el editor prueba otra ruta. Si aun así se agota el tiempo de espera, vuelve a intentarlo cuando recuperes la conexión. Normalmente no tendrás que volver a iniciar sesión.
- **Solicitudes simultáneas** Cuando varias solicitudes comparten una verificación de la suscripción, cancelar una ya no interrumpe la verificación de las demás.
- **Control del escritorio de Windows** El asistente de control del escritorio ahora se actualiza con el editor para evitar que una versión antigua impida iniciar el control.

## 1.4.760 · Hot Update · 2026-12-17

Esta actualización para la versión 1.4.7 no requiere reinstalación. También puedes buscarla en «Actualizaciones», al pie de la barra lateral de Box.

### Chat y edición

- **Vista previa de Markdown** Alterna entre edición y vista previa en la misma pestaña sin perder el historial de acciones que puedes deshacer. Los enlaces del chat a una línea concreta abren el código fuente.
- **Conversaciones largas** Los resúmenes dan prioridad a las últimas instrucciones, correcciones y archivos adjuntos pertinentes. Si se interrumpe el proceso, se conserva el último resumen completo. Si el contenido imprescindible supera el límite, recibes un aviso y conservas el mensaje original.
- **Modo Mito** Puedes omitir la comprobación de reutilización en cualquier momento y revisar los pasos completados. Pasa el puntero sobre un nodo para destacar sus conexiones. Al copiar el gráfico se conserva el código Mermaid.
- **Capturas y selección** Las capturas mantienen sus proporciones y las de comandos en segundo plano aparecen con los resultados. La barra de selección evita tapar los botones para aceptar o rechazar cambios.

### Ajustes, grupos y herramientas

- **Guardado en varias ventanas** Se reduce el riesgo de que datos antiguos sobrescriban los cambios en los ajustes de Box o los grupos de proyectos. Antes de reiniciar, Breezell espera a que termine el guardado. Si falla o tarda demasiado, avisa y deja la ventana abierta.
- **Carpeta de datos de Windows** Si la carpeta seleccionada no contiene la base de datos de ajustes ni una copia de seguridad y se detectan datos anteriores, puedes volver a la carpeta anterior, empezar aquí o salir. Se conservan ambas carpetas.
- **Ajustes de Box** Describe el comportamiento que quieres cambiar. El asistente busca las opciones, pide tu confirmación e indica qué cambios ha guardado.
- **Modelos y pool de cuentas** Los plugins compatibles muestran los límites del modelo bajo el cuadro de entrada. El saldo cero ya no genera un aviso de créditos agotados en modelos con promoción gratuita. Los ejemplos se adaptan al modelo elegido y la pasarela integrada vuelve a intentar arrancar si falla.
- **Escritorio y navegador** Configura por separado las aprobaciones automáticas. Al devolver el control, el asistente vuelve a comprobar la ventana y la pantalla. Si una acción repetida no da resultado, se detiene.

## 1.4.759 · Hot Update · 2026-12-16

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Mejorado en esta actualización

- **Menor consumo con su propia API:** Más modelos conectados con su propia API pueden reutilizar lo que ya procesaron antes en la misma tarea, así que las tareas largas con muchos pasos con herramientas consumen notablemente menos tokens y las respuestas suelen llegar antes.

## 1.4.758 · Hot Update · 2026-12-16

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Mejorado en esta actualización

- **Tareas largas más estables con su propia API:** Los modelos de razonamiento conectados con su propia API conservan su línea de razonamiento de un paso con herramientas al siguiente, y sus ajustes de razonamiento funcionan con más servicios.
- **Revisión de código más completa:** Después de editar archivos JavaScript de un proyecto local, el Agent encuentra los puntos que ya no coinciden con otro archivo, como un nombre o un parámetro, y los corrige antes de seguir, de modo que menos páginas acaban en blanco al final.
- **Los proyectos nuevos se ejecutan antes de entregarse:** Al crear un proyecto en una carpeta vacía, el Agent instala los paquetes necesarios y ejecuta el resultado; las páginas web y los juegos pequeños se abren primero para comprobar que no tengan errores.

## 1.4.757 · Hot Update · 2026-12-16

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Corregido en esta actualización

- **Errores de respuestas vacías:** Cuando un modelo devuelve una respuesta vacía, el error ya no dice solo «Check backend logs for details». Explica qué pasó: la API contó tokens de salida pero no envió contenido, el modelo solo razonó y no escribió respuesta, la solicitud quedó abierta un tiempo y luego se cerró, o no llegó nada. Después muestra la estructura de la respuesta (solo nombres de campos y tamaños, nunca su contenido), así que con su propia clave de API es más fácil saber de qué lado se perdió la respuesta. Si sigue fallando tras los reintentos automáticos, el error también indica cuántas veces se envió.

## 1.4.756 · Hot Update · 2026-12-15

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Corregido en esta actualización

- **Páginas de Box:** En la 1.4.755 la mayoría de las páginas de Box no se abrían (mostraban «Failed to fetch dynamically imported module»); en esta versión vuelven a abrirse. El texto con formato del chat y algunas acciones de guardar archivos podían fallar igual y también se corrigieron.

La 1.4.755 se retiró; todo lo demás que traía está incluido en esta versión, ver 1.4.755 más abajo.

## 1.4.755 · Hot Update · 2026-12-15

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **El pool de cuentas funciona completo sin plugin:** «Conectar agentes» y «Compartir API», en Box ▸ Modelos ▸ Pool de cuentas, funcionan tal cual. Si quieres que el pool de cuentas siga funcionando con Breezell cerrado, instala además el plugin «Breezell Model Gateway»: se convierte en una aplicación propia en tu escritorio.
- **Se acabaron los bloqueos que obligaban a reiniciar:** Con varias ventanas abiertas, a veces todo se bloqueaba, «Box ▸ Plugins ▸ Instalados» se quedaba cargando y los mensajes no se enviaban. Ahora se recupera solo.
- **Modo Mito:** Cada página de análisis tiene su gráfico de relaciones y su decisión.

### Pool de cuentas y Compartir API

- **Sin plugin:** «Conectar agentes» y «Compartir API» funcionan directamente en Breezell, sin instalar ningún plugin.
- **Compartir API:** La nueva pestaña «Compartir API» emite una clave con un clic. Cada clave tiene sus propios modelos, límites y fecha de fin, se puede pausar y también funciona a través de un túnel.
- **Grupos de enrutamiento:** El pool de cuentas incorpora grupos de enrutamiento, puede servir como puerta de enlace de modelos para otros agentes y admite más tipos de inicio de sesión.
- **Páginas:** Las páginas del pool de cuentas son más sencillas y comparten un mismo estilo.
- **Inicio de sesión:** El inicio de sesión sigue las versiones más recientes de los clientes oficiales de cada servicio, así que la sesión deja de funcionar con menos frecuencia.

### Estabilidad

- **Varias ventanas:** Con varias ventanas abiertas, la memoria del equipo ya no se agota ni las ventanas se bloquean todas a la vez (lo más completo es usarlo con Breezell IME 1.2.3).
- **Se recupera solo:** Si un servicio en segundo plano se detiene, vuelve a arrancar: «Box ▸ Plugins ▸ Instalados», los interruptores de los plugins y los servidores MCP compartidos siguen funcionando sin reiniciar Breezell, y si algo no carga se muestra el motivo y «Reintentar».
- **Primer mensaje:** El primer mensaje que envías al abrir una ventana ya no la deja bloqueada un momento.
- **Conversaciones largas:** La página del chat va más fluida en conversaciones largas y con varios paneles abiertos.
- **Subagentes:** Un subagente que deja de responder a mitad de camino ahora termina el trabajo, en lugar de quedarse en un error que nadie atiende.
- **Retirar un mensaje:** Al retirar un mensaje en una conversación que se volvió a cargar desde el disco, los archivos también se restauran correctamente.
- **Windows:** Tras aplicar una actualización en caliente, «Buscar actualizaciones» en la aplicación vuelve a encontrar las versiones completas, y las actualizaciones en caliente se instalan en la unidad donde está Breezell.
- **Servidores remotos Linux:** Si los componentes del servidor no cargan porque el sistema remoto es antiguo o de otra arquitectura, Breezell los reinstala una vez por sí solo; si aun así no funcionan, explica por qué el terminal está en blanco.

### Modo Mito

- **Páginas de análisis:** Cada página de análisis termina con la tarjeta «Resultado del análisis», el gráfico de relaciones y la decisión (antes, al analizar varias funciones a la vez, la página que terminaba primero podía quedar vacía).
- **Menos consumo:** Solo los mensajes que pueden cambiar código llevan la información de reutilización.
- **Documentos de reutilización:** Los documentos de reutilización conservan títulos y comentarios correctos, también se encuentra el código duplicado con otro nombre, y los agentes de plugins (como Claude Code) también escriben reglas de reutilización.
- **Al responder preguntas:** Primero consulta los documentos de reutilización y después escribe código que se pueda compartir.
- **Skynet:** Skynet llama al modo Mito por el nombre propio de cada idioma.

### Modelos y chat

- **Conversaciones demasiado largas:** Si no queda espacio suficiente para la respuesta, la conversación se comprime primero y luego continúa, en lugar de reintentar dos veces en vano y detenerse; si de verdad no hay espacio, Breezell indica que la conversación es demasiado larga en vez de pedirte que cambies de modelo.
- **Nivel de contexto del chat:** Un nivel corto que configures tú solo cambia el tamaño de ese nivel y ya no decide con qué nivel empieza un chat.
- **API personalizada:** Con una API personalizada, los prompts propios de un modelo se aplican aunque su nombre esté escrito de otra forma.
- **Skills:** Una skill adjunta tiene prioridad sobre el enfoque habitual y los subagentes también la siguen; una skill trae su propia carpeta y sus archivos; escribir «/nombre-de-la-skill» la adjunta.
- **HyperFrames:** Las skills de HyperFrames quedan fijadas en la versión 0.10.44, ya no muestran mensajes de más cuando un agente las ejecuta y funcionan en proyectos WSL y SSH.

### Navegador

- **Tabbit y pestañas compartidas:** Breezell puede controlar directamente Tabbit y las pestañas compartidas del navegador.
- **Navegador externo:** La app del teléfono y la versión web también pueden usar el navegador externo, con aprobaciones y protecciones; el chat muestra qué se está escribiendo en lugar de solo «El modelo sigue pensando».
- **Tarjetas de conexión:** Las tarjetas de conexión del navegador son más claras, y las acciones seguidas del navegador se muestran juntas.
- **Pestañas del agente:** Las pestañas que abre el agente se muestran a su tamaño natural, y la vista previa interactiva es un enlace en el que se puede hacer clic.
- **WSL y SSH:** La automatización del navegador también funciona en proyectos WSL y SSH.
- **Cloudflare:** Box se integra con Cloudflare (Box ▸ Plugins ▸ Aplicaciones): se autoriza desde el chat e incluye skills para usarlo.

### Plugins

- **Líneas de estado:** Los plugins pueden mostrar una línea de estado sobre el cuadro de chat, como el progreso de Persistent.
- **Páginas de plugins:** Una página de plugin (como Isla de actividad) que a veces se quedaba en blanco por un error al cargar la vista web ahora vuelve a mostrarse sola, sin actualizar el plugin.
- **Mercado de plugins:** Actualizados a la vez: Breezell Model Gateway 1.1.0 (nuevo: el pool de cuentas como aplicación de escritorio), Breezell IME 1.2.3, Agent Bridge 1.2.9 y Persistent 1.2.0 (antes Objetivo).

### Interfaz

- **Menús desplegables:** Todos los menús desplegables de Box son ahora iguales y se pueden usar con el teclado.
- **Primer inicio:** La pantalla de configuración del primer inicio se lee bien con cualquier tema.
- **Barra de actividad y pestañas:** El resaltado al pasar el puntero por la barra de actividad horizontal queda centrado, y las pestañas conectadas recuperan sus bordes.

### App del teléfono y versión web 1.0.14 (con 1.4.755)

- **Líneas de estado:** Las líneas de estado de los plugins se muestran sobre el cuadro de chat, y un mensaje que un plugin envió por sí solo indica quién lo envió.
- **Vídeos:** Los vídeos se reproducen directamente en la vista de archivos y en las respuestas.
- **Nombres de los modos:** Los modos de chat y el modo Mito aparecen con su nombre en el idioma del teléfono.
- **Navegador externo:** Se admite el navegador externo.

## 1.4.754 · Hot Update · 2026-12-14

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### En esta actualización

- **Modo Mito:** La revisión de reutilización tarda menos: si un mensaje tiene varias funciones que revisar, hasta tres análisis las buscan a la vez, y cada uno aparece en el chat para abrirlo por separado. Los textos de la revisión también se leen mejor.
- **DeepSeek-V4.1-Flash-1214:** Compatible con la nueva versión de Flash de DeepSeek. En la API oficial de DeepSeek y el inicio de sesión con cuenta de DeepSeek, Flash aparece como «DeepSeek-V4.1-Flash-1214 (deepseek-flash)» y se encuentra por cualquiera de los dos nombres; el modelo que ya elegiste sigue elegido. Con «Formato de API» en «OpenAI Compatible · /chat/completions», la «Intensidad de razonamiento» que elijas ahora se aplica.
- **Varias ventanas:** Al cambiar entre ventanas, la barra de título (menús, centro de comandos, el selector Box | Agents | IDE) ya no se atenúa; en Windows y Linux los botones de la ventana arriba a la derecha ya no muestran un bloque gris ni quedan atenuados tras recargar la ventana con un diálogo abierto.

## 1.4.753 · Hot Update · 2026-12-12

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Arranque más rápido:** Breezell está listo para usar mucho antes después de abrirse: menos de 1 segundo en lugar de unos 6 en nuestro equipo de prueba, y con menos memoria.
- **Imágenes en la propia respuesta:** Las capturas del agente y los archivos de imagen del proyecto se ven en la respuesta, y un clic las abre a tamaño completo. La app y la versión web 1.0.13 también las muestran.
- **Los enlaces de rutas abren el archivo correcto:** Una ruta en una respuesta abre el archivo que nombra, no otro del mismo nombre en otra carpeta, y las rutas de Windows y WSL ya no se confunden entre sí.
- **Las pestañas del navegador usan menos memoria:** Las pestañas que abre el agente liberan su memoria tras un rato sin uso y recuperan su página al abrirlas.

### Navegador

- **Vista del navegador:** En Box ▸ Opciones de funciones ▸ Comportamiento del código, elige Automático (muestra la página cuando hace falta), En segundo plano (abres la página desde el chat) o Seguir (muestra la pestaña del agente mientras trabaja). Se conserva lo que tenías elegido.
- **Cuando te necesita:** El agente espera. Termina el paso en la página, pulsa Reanudar y sigue.
- **Pestañas sin uso:** Las tres últimas pestañas usadas siguen cargadas. Las demás liberan su memoria tras 10 minutos sin uso, pero la pestaña, su dirección y sus enlaces en el chat se mantienen; al abrirla, la página se carga de nuevo donde estaba. No afecta a una pestaña visible, en uso o en la que escribes.
- **Comprobación de páginas en la terminal:** Cuando el agente comprueba una página con Playwright en la terminal, sus capturas aparecen en la respuesta. Un proyecto de este equipo no necesita Playwright; uno de WSL o SSH sí.

### Rutas e imágenes en las respuestas

- **Archivos con el mismo nombre:** Una ruta con su carpeta siempre abre el archivo de esa carpeta. Un nombre solo abre el archivo del que trata esa respuesta.
- **Windows y WSL:** Una ruta de WSL nunca abre un archivo de Windows de ruta parecida, ni al revés. E:\ y /mnt/e cuentan como el mismo lugar.
- **Más formas de escribir una ruta:** Las carpetas en cualquier idioma, los números de línea (a.ts:42, a.ts#L42) y las rutas que empiezan por ~/ se abren bien, y un archivo recién creado se abre al hacer clic.
- **Varias capturas:** Las capturas seguidas en una respuesta se agrupan en una sola vista previa.

### Chat

- **Tiempos de espera:** Un modelo que razona o escribe mucho ya no se corta antes de tiempo. Todos los proveedores siguen las mismas esperas, que se ajustan en Box ▸ Rendimiento ▸ Red y chat ▸ «Espera tras iniciar la respuesta» para el razonamiento, el texto de la respuesta y los argumentos de herramientas.
- **Respuestas interrumpidas:** Si una respuesta falla a mitad, lo que ya se mostró se queda y «Continuar respuesta» sigue desde ahí.
- **Tarjetas de error:** Cuando falla un modelo en el que iniciaste sesión con una suscripción, la tarjeta indica que el problema fue de ese servicio, en vez de decir que Breezell no pudo enviar tu mensaje.
- **Pasos en una respuesta:** Los pasos del navegador ya no saltan mientras se escribe la respuesta, y los pasos plegados y sus tiempos se leen más fácil.

### Cuentas

- **Resumen de modelos:** El resumen de Box ▸ Modelos muestra las cuentas de un proveedor con su imagen, plan y uso, y permite cambiar entre ellas allí mismo.
- **Salas compartidas:** Las cuentas indican que sus modelos se pueden compartir con los miembros de una sala. La memoria ya no crece sin parar mientras una sala compartida está inactiva.

### Traducir y copiar

- **El código queda igual:** Al traducir o copiar un mensaje ya no se pierden caracteres del código, y los pasos conservan su número.
- **Idioma de la traducción:** Si pides chino y el modelo responde en inglés, Breezell lo intenta otra vez por sí solo, y «Volver a traducir» lo pide de nuevo. Las traducciones largas ya no ralentizan la página.

### Más

- **Modo Mito:** La comprobación de reutilización explica por qué un turno no la necesita, su encabezado es el mismo mientras corre y al terminar, y «Omitir» está junto al temporizador.
- **Temas oscuros:** Los temas oscuros incluidos tienen nuevos colores: los paneles y los campos coinciden con la barra lateral.
- **Títulos y mensajes de commit:** Con algunos modelos, los títulos de las conversaciones y los mensajes de commit ya no quedan vacíos.
- **Páginas de Box:** Al volver a una página de Box desde la pestaña Modelos o desde otro espacio, está donde la dejaste; Skynet ▸ Problemas ya no vuelve a desplazarse al problema anterior ni repite la animación de las tarjetas.
- **Skynet:** El registro de código de Skynet ya no congela la ventana ni ocupa cientos de MB de memoria.
- **Skills integradas:** Se quitaron las Superpowers Skills integradas; las demás skills integradas ahora se actualizan con las actualizaciones en caliente.
- **Panel de notificaciones:** El panel de notificaciones oscurece la ventana de fondo sin desenfocarla, así que el desplazamiento es más fluido.

## 1.4.752 · Hot Update · 2026-12-11

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Varias cuentas en el teléfono y en la web:** Box ▸ Modelos de la app 1.0.12 y de la versión web 1.0.12 muestra las cuentas de un inicio de sesión, cambia entre ellas, quita una y añade otra desde el teléfono (Añadir cuenta).

### Teléfono y web

- **Lista y cambio:** Abre en el teléfono o en la web un proveedor con sesión: Cuentas muestra cada cuenta con sesión en este equipo, y la marcada En uso es la actual. Usar cambia a otra y Quitar elimina la que ya no quieras.
- **Añadir una cuenta desde el teléfono:** Añadir cuenta inicia sesión con una cuenta más con los mismos pasos que la primera vez (introduce el código o pega la dirección a la que volvió la página), y la cuenta en uso se mantiene. Si la cuenta ya estaba, se indica que no se añadió ninguna.
- **Versiones necesarias:** La app o la versión web 1.0.12, y Breezell 1.4.752 en el equipo. Las apps anteriores siguen funcionando, sin la lista de cuentas.

## 1.4.751 · Hot Update · 2026-12-11

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **GPT-6.3 Astra:** El modelo insignia más reciente de OpenAI, disponible entre los modelos de Breezell, con una clave de la API de OpenAI, con el inicio de sesión de ChatGPT (Codex) y en OpenRouter.
- **Varias cuentas por inicio de sesión:** Una tarjeta de Iniciar sesión en Box ▸ Modelos ▸ Proveedores admite más cuentas y se cambia entre ellas con un clic; cuando la cuenta en uso se agota, las solicitudes siguen con la siguiente.

### Modelos

- **GPT-6.3 Astra:** Añadido a las listas de modelos de Breezell, OpenAI, el inicio de sesión de ChatGPT (Codex) y OpenRouter, por delante de GPT-6.2. Su precio oficial es el mismo que el de GPT-6.2 Astra.
- **Niveles de razonamiento:** GPT-6.3 Astra siempre razona, de Low a Max, con Medium por defecto. No tiene modo Pro, así que el menú del modelo ya no muestra el cambio Standard / Pro.
- **Contexto y Fast:** Empieza en 272K y el menú del modelo puede subirlo a 1.05M. Fast está disponible al doble del precio estándar; GPT-6.3 Astra no tiene Ultrafast.
- **Otros proveedores:** Cuando GitHub Copilot, AIHubMix u OpenDesign ofrezcan GPT-6.3 Astra, basta con añadirlo por su nombre: sus niveles de razonamiento, su precio y sus llamadas a herramientas siguen su propia especificación.

### Box ▸ Modelos

- **Varias cuentas:** El botón + de una tarjeta de Iniciar sesión («Iniciar sesión con otra cuenta») añade una cuenta más, para Codex, GitHub Copilot, Kimi, Grok, DeepSeek, MiniMax, Muse y OpenRouter. La tarjeta muestra qué cuenta está en uso y cuántas hay.
- **Cambiar y quitar:** La lista Cuentas muestra cada cuenta y cuándo inició sesión. «Usar» cambia a otra, la marcada «En uso» es la actual, y una cuenta que ya no quieras se puede quitar.
- **Seguir cuando una cuenta se agota:** Cuando la cuenta en uso llega a su límite de uso o de frecuencia, la solicitud sigue con la siguiente cuenta, y un aviso dice qué cuenta tomó el relevo.
- **Codex muestra la cuenta y el plan:** El inicio de sesión de Codex muestra el correo y el plan de ChatGPT; dos espacios de trabajo de un mismo correo cuentan como dos cuentas.

### Chat

- **Cross-Check se detiene al momento:** Pulsar «Omitir» o Detener mientras Cross-Check todavía lee archivos o se prepara ahora lo termina al momento, y el turno ya no se queda esperándolo.

## 1.4.750 · Hot Update · 2026-12-10

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **El modo Mito está abierto:** Con un plan de suscripción, elige Mito en el menú de modos: antes del trabajo busca el código que el proyecto ya tiene, antes de la respuesta comprueba que el código siguió el plan y un modelo independiente revisa los cambios.
- **Skynet:** Box ▸ Skynet dibuja como un grafo de conocimiento las capacidades reutilizables que Mito ha registrado: el código al que apunta cada una, quién la usa y cómo se relacionan. Puedes referenciarlo en el chat.
- **Nuevos modelos de imagen y vídeo:** Image Studio admite Nano Banana 3 (hasta 8K, con fondo transparente) y FLUX 3.1 Video.
- **Una pestaña Modelos en Box:** Arriba de Box se cambia entre Box y Modelos. Todas las páginas sobre modelos están ahora en Modelos, con una página nueva de Resumen.
- **Ya no aparece «That window is not open.» tras actualizar o reiniciar:** Abrir la conversación de otro proyecto en la página Agents ya no falla con este error durante cerca de un minuto.

### Modo Mito

- **Quién puede usarlo:** El modo Mito está abierto a los planes de suscripción. En una cuenta gratuita aparece en el menú de modos con Requiere un plan de suscripción.
- **Comprobación de reutilización antes del trabajo:** Antes de trabajar en un mensaje se identifican las funciones que pide, se busca en el proyecto código igual o parecido y se decide reutilizarlo o escribir código nuevo. Quién decide se elige en Box ▸ Opciones de funciones ▸ Mito, en Quién decide la reutilización: Reglas del proyecto, Preguntarme o Automático. Cada paso se ve bajo la línea de espera y el análisis se abre en su propia página.
- **Auditoría de reutilización antes de la respuesta:** Antes de responder, Breezell compara el código del turno con el plan y devuelve una vez a la IA lo que no lo sigue. La tarjeta bajo el turno muestra el plan, los resultados y los documentos de reutilización usados.
- **Documentos de reutilización y memoria de la conversación:** Qué implementación usa el proyecto para cada capacidad se guarda en .breezell/myth/reuse-docs/ y se actualiza con el código. Lo que vale la pena recordar de la conversación se guarda como notas (.breezell/myth/memory/) y vuelve a la IA tras un plegado.
- **Cross-Check antes de la respuesta:** Un modelo independiente que puede leer el proyecto revisa los cambios de un turno de Mito frente a la petición, diga lo que diga el interruptor propio de Cross-Check.
- **Claude Code y Antigravity CLI:** Con estos agentes de plugin también se hacen la auditoría y Cross-Check antes de la respuesta, y lo que encuentran vuelve al agente para que lo corrija. Con Agent Bridge 1.2.8 también tienen la memoria de la conversación de Mito.
- **Un interruptor para cada paso:** En Box ▸ Opciones de funciones ▸ Mito se activan o desactivan por separado la comprobación antes del trabajo, que el análisis use la caché de la conversación, la auditoría antes de la respuesta, mantener los documentos de reutilización, la memoria de la conversación y Cross-Check antes de la respuesta.
- **Skynet:** El Grafo de conocimiento se puede buscar y filtrar; al abrir un nodo se ve dónde se usa ahora su código, y Referenciar en el chat se lo pasa a la IA. Problemas enumera documentos duplicados, fusiones sin terminar y documentos cuyo código cambió. Mostrar en Skynet en la tarjeta de un turno abre su capacidad.
- **Teléfono y web:** La app 1.0.11 y la versión web pueden elegir el modo Mito (en una cuenta gratuita, marcado como que requiere plan), muestran la tarjeta de Mito bajo un turno y abren Skynet en Box.

### Chat

- **Editar un mensaje no deja notas ni plan de los turnos posteriores:** Cuando se edita un mensaje anterior y los archivos no se restauran (editado desde otra ventana o sin punto de control antes), también se retiran las notas y el plan que dejaron los turnos posteriores.
- **El modo de notas recuerda tu corrección tras plegar:** Después de que el modo de notas pliega el contexto, lo que dijiste después de las notas, como una petición cambiada, sigue llegando a la IA, marcado como más reciente que las notas.
- **La línea de espera y el razonamiento muestran el tiempo del turno:** Mientras corre un turno, la línea de espera y la de razonamiento muestran cuánto lleva, contando solo su trabajo y no la espera de tu respuesta, y terminan en el tiempo de trabajo que registra el turno. Se quitó la pequeña figura de la línea de espera y de la tarjeta de error.

### Modelos

- **Añadir una API personalizada con un enlace:** Un servicio de modelos puede ofrecer un enlace breezell://custom-api/add: Breezell pregunta primero y, si aceptas, guarda la dirección, la clave y los modelos como una API personalizada nueva, sin cambiar las que tienes.
- **Un saldo agotado ya no se muestra como clave rechazada:** Cuando no se puede leer la lista de modelos, una cuenta sin saldo ni cuota ya no se presenta como clave rechazada y se muestran las palabras del propio servicio.
- **Amazon Ergo-1.0:** Amazon Ergo-1.0 en OpenRouter, Bedrock y Hugging Face se reconoce y recibe solicitudes acordes con su razonamiento siempre activo.

### Image Studio

- **Nano Banana 3:** 1K, 2K, 4K y 8K, hasta 14 imágenes de referencia; a través de OpenRouter puedes elegir fondo transparente u opaco.
- **FLUX 3.1 Video:** Hasta 8 referencias de imagen, vídeo y audio en total, primer fotograma, calidad alta o baja, de 5 a 20 segundos, hasta 4K y las proporciones 2:1 y 9:21.
- **FLUX 3 Video a través de OpenRouter:** Se envía con las resoluciones que admite (de 720p a 4K), con primer y último fotograma y un vídeo de referencia.

### Box ▸ Modelos

- **La pestaña Modelos:** Arriba de Box hay un selector Box | Modelos, con cuántos proveedores están conectados y el modelo que usa la conversación actual. Modelos tiene su propia barra lateral: Resumen, Proveedores, Pool de cuentas, Monitor de modelos, Generación de imágenes, Uso de tokens, Aciertos de caché y Uso de Breezell.
- **Resumen:** Una página con los proveedores conectados, el estado de sesión y el saldo de las cuentas de suscripción y los extremos que no responden.
- **Proveedores en tarjetas:** Los proveedores aparecen como tarjetas, en pestañas por tipo, con búsqueda, Comprobar conectividad y Añadir proveedor compatible. Un proveedor se abre en la página, o desde abajo, desde el borde de la barra lateral o desde la derecha, como prefieras.
- **Listas de modelos más claras:** Los modelos de un proveedor se agrupan por fabricante, en dos líneas con sus capacidades, y los detalles se abren en el sitio. Se pueden ordenar, activar u ocultar en bloque o por grupo; se muestran 60 por página.
- **Iconos de marca para proveedores compatibles con OpenAI:** El icono sigue la URL base y reconoce 42 marcas. Una dirección que no conoce mantiene el icono de OpenAI, y Cambiar icono permite elegir uno a mano.
- **Ventanas estrechas:** Con menos de 980 píxeles de ancho, la barra lateral de Modelos se reduce a una franja de iconos y se abre sobre la página.

### Página Agents

- **Sin «That window is not open.» por error:** Tras actualizar o reiniciar, y después de que una ventana de proyecto abierta en segundo plano por la página Agents se cerrara sola por inactividad, trabajar en las conversaciones de ese proyecto mostraba «That window is not open.» durante cerca de un minuto. Ahora la página Agents encuentra la ventana del proyecto o la vuelve a abrir enseguida.

### Interfaz

- **Vuelven los botones de la barra lateral secundaria:** Al ocultar y volver a mostrar la barra lateral secundaria, los botones de su fila de título vuelven a su sitio en lugar de quedarse en el menú "…".
- **Texto de botones legible:** El texto de un botón siempre va sobre el color del propio botón: ya no hay estados al pasar el ratón que solo cambian el color del texto ni texto sobre un fondo pálido.
- **La página del chat en temas claros:** La página del chat toma el color del editor, y las tablas del chat conservan líneas, encabezado y esquinas con trazos más suaves; los colores de tabla de un plugin siguen mandando.
- **Filas plegadas al tamaño del texto:** La línea de espera, el razonamiento, las filas de herramientas y los turnos plegados usan el mismo tamaño que el texto; un razonamiento abierto sigue siendo más pequeño.
- **Tarjetas de esquina en temas oscuros:** La tarjeta de actualización en caliente, la limpieza de almacenamiento, las tarjetas de aviso y la lista de la campana toman el color de la barra lateral en temas oscuros.
- **Bordes del panel de proveedor:** Un panel de proveedor que entra desde abajo o un lado dibuja solo el borde hacia la página y sus dos esquinas redondeadas, sin duplicar las líneas del panel.
- **Los tiradores de los divisores no se desvanecen:** El tirador para arrastrar un divisor ya no se desvanece tras dos segundos sin uso, lo que parecía un parpadeo.
- **Tarjetas de la esquina más anchas:** Las tarjetas de la esquina, como los avisos, la lista de la campana y la tarjeta de actualización en caliente, tienen ahora el mismo ancho que las notificaciones de VS Code.

## 1.4.744 · Hot Update · 2026-12-10

Esta versión no se publicó. Sus cambios están en 1.4.750.

## 1.4.743 · Hot Update · 2026-12-09

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Las conversaciones largas ya no dan tirones:** Desplazarte o escribir en una conversación muy larga ya no hace que la pantalla se trabe.
- **Conversaciones y subagentes se abren más rápido desde la página Agents:** Al abrir una conversación larga o un subagente de otro proyecto ya no se vuelve a enviar la conversación entera, así que se espera mucho menos y la ventana de ese proyecto apenas se ralentiza.

### Página Agents y subagentes

- **Su modo y su modelo desde que se abre:** En la página Agents el compositor mostraba primero Agent y el modelo predeterminado, y un mensaje podía salir en el modo equivocado. Ahora muestra desde el inicio el modo y el modelo de la conversación y envía con ellos.
- **La página de un subagente ya no sale en blanco ni tarda:** Al abrir un subagente a veces salía primero una página en blanco o una conversación corta tardaba unos 6 segundos. Ahora su contenido y su línea de trabajo aparecen al instante.
- **El subagente de otra ventana se abre con su propio compositor:** Abierto desde la tarjeta de la conversación principal, el subagente de otra ventana mostraba al principio el compositor de la página, con selector de modo. Ahora muestra desde el inicio el suyo.
- **Las tarjetas de subagente abren el subagente correcto:** Con la conversación principal en otra ventana, sus tarjetas abren ese subagente, nunca otra copia, y ya no desaparece al abrirse.
- **Los subagentes se pueden abrir mientras se escribe la respuesta:** Mientras la principal sigue escribiendo, hacer clic en una fila de subagente o desplegar un turno anterior ya no se pierde por volver al final; mantener pulsada la fila pausa el desplazamiento automático.
- **La conversación principal puede responder una vez al informe de un subagente:** Tras el informe de un subagente, la principal puede enviarle un mensaje más (responder a su pregunta o pedirle que siga) sin esperar a que tú escribas. Tras pulsar Reintentar en un subagente que falló, su mensaje entra en el siguiente paso en vez de ser rechazado.
- **Reintentar no desaparece durante un corte:** Cuando un corte hacía fallar a la principal y a sus subagentes, cada error de subagente volvía a despertarla, escondiendo Reintentar durante minutos y sumando tarjetas de error. Ahora la principal se queda en su error y espera a que pulses Reintentar o escribas.
- **Esperar una tarea que no existe lo dice al momento:** Si el modelo esperaba una tarea en segundo plano inexistente, agotaba el tiempo límite y decía que había terminado. Ahora avisa al momento de que no existe.

### Conversaciones y archivos

- **Los nombres de archivo de una respuesta se abren:** Si una respuesta escribe primero la ruta completa de una carpeta y luego enumera archivos de ella, hacer clic en un nombre abre ese archivo en vez de no encontrarlo.
- **Dos palabras unidas por una barra ya no son un archivo:** Dos palabras unidas por una barra, como lectura/escritura, ya no se muestran como un archivo en el que hacer clic.
- **Un archivo actual muy grande no se mete en la petición:** Un archivo de una sola línea muy grande abierto en el editor (un JSON minificado, por ejemplo) ya no se adjunta entero: el archivo actual que supera el límite se omite, y un texto pegado muy largo se guarda como archivo antes de enviarse.
- **Cambiar de modelo ya no falla por un contexto demasiado largo:** Tras cambiar una conversación larga de GPT a Claude u otro modelo, la petición podía fallar con «prompt is too long». Ahora la longitud se estima como la cuenta el nuevo modelo y se compacta antes si hace falta.

### Memoria y trabajo en segundo plano

- **Menos memoria para conversaciones largas e imágenes:** Una conversación que dejas se libera por completo; mientras una conversación se ejecuta, las imágenes de herramientas que no se volverán a enviar salen de la memoria, y la primera petición de cada turno ya no reenvía las de turnos anteriores.
- **Las comprobaciones en segundo plano se hacen una vez para todas las ventanas:** La comprobación de la sesión y otro trabajo en segundo plano se hacen en una sola ventana por todas; las ventanas ocultas ya no comprueban por su cuenta, y al salir de la suspensión no se reconectan todas a la vez.

### Monitor de rendimiento

- **Se ven los hosts remotos de otras ventanas:** Box ▸ Rendimiento muestra ahora los hosts WSL y SSH de todas las ventanas abiertas, así que una ventana sin proyecto también ve los procesos del host del proyecto WSL; cada host aparece una vez.
- **Entorno de desarrollo puede elegir host:** Entorno de desarrollo puede mostrar este equipo o el host de otra ventana, detener allí cadenas de herramientas o dejarlas en Mantener cerrado.
- **El host de agentes tiene nombre:** El proceso que aparecía como «undefined» se muestra ahora como Host de agentes.

### Plugins

- **Los plugins pueden indicar las versiones de Breezell que admiten:** El mercado de plugins respeta las versiones de Breezell que indica cada plugin: una versión que necesita un Breezell más nuevo no se descarga ni se instala, y su aviso pide actualizar Breezell primero, con un botón a la página de actualizaciones.

### App y versión web

- **Se puede enviar solo una imagen:** En la app o la versión web, una imagen o un archivo sin texto llega ya al agente del equipo. Actualiza ambas a 1.0.10.

### Modelos

- **GPT 6.1 Astra eliminado:** Las listas de modelos ya no ofrecen GPT 6.1 Astra, que no existe.

## 1.4.742 · Hot Update · 2026-12-09

Este número de versión se usó para pruebas internas y no se publicó. Los cambios posteriores a 1.4.741 están en 1.4.743.

## 1.4.741 · Hot Update · 2026-12-08

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Destacados

- **Los subagentes de los agentes de plugin ya no aparecen inactivos por error:** Al usar Claude Code, Antigravity CLI u otro agente de plugin con Agent Bridge, cambiar de conversación ya no muestra como Inactivo a sus subagentes que siguen trabajando.
- **Las rutas de archivos de proyectos WSL se abren en cualquier ventana:** En una ventana local, una ventana de WSL y una ventana conectada a WSL por SSH, una ruta de archivo del chat abre la copia que esa ventana puede leer.

### Agentes de plugin

- **Los subagentes ya no vuelven a Inactivo:** Antes, mientras un subagente de un agente de plugin seguía trabajando, cambiar a otra conversación ponía su estado en la página Agents y en la barra lateral en Inactivo hasta su siguiente paso; durante un comando largo podía quedarse en Inactivo todo el tiempo. Ahora el subagente muestra Trabajando mientras trabaja.
- **La página del subagente, los teléfonos y la versión web:** El mismo problema ocultaba por un momento la línea de progreso y el botón Detener en la página del subagente, y lo mostraba inactivo en su tarjeta de la conversación principal, en los teléfonos y en la versión web. Ahora todos muestran su estado real.

### Archivos

- **Abrir archivos de un proyecto WSL:** Las rutas de archivos en los mensajes del chat, las revisiones de código, los informes de análisis, los resultados de herramientas y el cuadro de mensaje podían apuntar, entre ventanas de WSL, ventanas locales y ventanas conectadas a WSL por SSH, a un lugar al que la ventana no llegaba, y no se abrían. Ahora una ventana local abre el archivo como Windows lee WSL, y una ventana remota abre la copia de su propia conexión.
- **Conversaciones abiertas en otra ventana:** Cuando una conversación se abre en otro tipo de ventana (por ejemplo, escrita en una ventana de WSL y leída en una local), sus archivos también pasan a lugares que esa ventana puede abrir.

### Rendimiento

- **La memoria del host remoto se muestra bien:** En una ventana remota de WSL o SSH, Box ▸ Rendimiento ▸ Resumen mostraba Memoria del host remoto y la memoria de cada proceso como cientos de millones de GB, y el diagnóstico decía que un proceso usaba eso mismo. Ahora muestra el uso real.

## 1.4.74 · Hot Update · 2026-12-07

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Detener funciona mientras se prepara la solicitud:** Si pulsas Detener mientras Breezell todavía prepara la solicitud que va a enviar, el turno termina al instante y después no se envía ninguna solicitud.
- **La salida del terminal ya no se parte en un carácter por línea:** Con comandos en PowerShell en Windows y terminales parecidos, la tarjeta y el resultado que recibe el modelo coinciden con lo que muestra el terminal.

### Detener

- **Detener mientras se prepara la solicitud:** Antes de enviar una solicitud, Breezell lee memorias y reglas, carga los prompts, mide la conversación, reúne resultados anteriores de herramientas y, si hace falta, condensa la conversación. Antes, pulsar Detener en ese momento esperaba a que todo terminara, y si un paso no respondía, el turno no se detenía. Ahora Detener termina el turno al instante y después no se envía ninguna solicitud.
- **Detener antes de editar un archivo:** Si pulsas Detener mientras Breezell crea el punto de control de un archivo que va a editar, la edición no empieza más tarde.
- **Esperar a que una herramienta arranque también cuenta:** En 1.4.73 el plazo de Detener solo cubría la espera del resultado de una herramienta; ahora empieza mientras la herramienta todavía arranca, así que una herramienta lenta en arrancar ya no retiene el turno. Una herramienta que arranca tarde igualmente recibe la orden de detenerse y su resultado no se usa.
- **Agentes de plugin:** Detener también termina al instante un turno de Claude Code o Antigravity CLI que aún se está preparando (su historial, memorias, adjuntos, reglas y prompts), y cuando llaman a herramientas de Breezell (como editar archivos, comprobar errores, herramientas MCP, actualizar el plan o buscar en la memoria), Detener ya no espera a una que no responde.

### Terminal

- **La salida coincide con el terminal:** En PowerShell en Windows y terminales parecidos, los comandos redibujan la pantalla moviendo el cursor. Antes, Breezell a veces leía esa salida con el comando o su salida partidos en un carácter por línea, o con texto de progreso que el terminal ya había sobrescrito. Ahora la salida se lee como la lee el terminal: los movimientos del cursor, las barras de progreso, el borrado de pantalla, los caracteres anchos como el chino y los códigos de color significan lo mismo que en el terminal.
- **La tarjeta y el modelo ven la misma salida:** La tarjeta del terminal en la conversación y el resultado del comando que recibe el modelo se leen de la misma salida.

## 1.4.73 · Hot Update · 2026-12-07

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Detener ya no se queda atascado:** Al pulsar Detener, el turno termina en pocos segundos. Una herramienta que no responde ya no lo mantiene en marcha hasta reiniciar Breezell.
- **Los videos ya no bloquean el envío:** Si el modelo no puede ver video o un clip supera su límite, el modelo recibe la ruta del archivo de video para trabajar con sus herramientas; se te avisa cuando un clip es demasiado grande.
- **Nuevos modelos en OpenCode Go:** GLM-5.4 y MiniMax M4.

### Detener

- **Ya no se espera a una herramienta que no responde:** Antes, cuando algunas herramientas (como write_to_file, run_script o update_memory) no respondían, Detener seguía esperándolas: el turno no terminaba y solo un reinicio lo cerraba. Ahora, tras pulsar Detener, una herramienta que escribe archivos o una que se puede interrumpir (como un comando de terminal) tiene como mucho 5 segundos más para devolver su resultado real, y las demás se sueltan al instante. Una herramienta soltada puede terminar en segundo plano, pero su resultado ya no se usa.
- **También en los agentes de plugin:** Cuando Claude Code o Antigravity CLI llaman a herramientas de Breezell, Detener sigue la misma regla.

### Videos adjuntos

- **Un clip que el modelo no acepta va como ruta de archivo:** Antes, un video adjunto siempre se metía tal cual en la solicitud, pudiera o no recibirlo el modelo o la conexión. Ahora, si el modelo no acepta video, la conexión no puede llevarlo o el clip supera el límite del proveedor por solicitud, Breezell le da al modelo la ruta completa del archivo de video y le indica que no lo ha visto. El modelo puede trabajar con el archivo con sus propias herramientas si la tarea lo necesita.
- **Un aviso cuando el clip es demasiado grande:** Si el modelo sí ve video pero un clip supera su límite, aparece el aviso "Tu video es demasiado grande: … así que se envió como ruta de archivo.", con el clip, el modelo y el límite en MB.
- **Gemini ya no bloquea el envío:** Antes, un clip por encima del límite de Gemini impedía enviar el mensaje; ahora va como ruta de archivo, como arriba.
- **Un clip sin archivo se guarda primero:** Un video pegado, o arrastrado desde fuera del espacio de trabajo, se guarda como archivo al enviarlo, para que el modelo reciba su ruta.
- **Primero los clips más recientes:** Cuando una solicitud no puede llevar todos los clips, los más recientes van como video y los más antiguos como rutas de archivo.

### OpenCode Go

- **GLM-5.4 y MiniMax M4:** La lista de modelos de OpenCode Go suma GLM-5.4 y MiniMax M4, con los precios que publica Go.
- **MiniMax M3.1 Flash ve video:** A través de OpenCode Go, MiniMax M3.1 Flash recibe ahora los videos adjuntos directamente.
- **GLM-5.4 recibe los videos como rutas:** OpenCode Go no acepta video para GLM-5.4, así que a través de Go sus videos van como rutas de archivo.

## 1.4.72 · Hot Update · 2026-12-07

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Las preguntas de los agentes de plugin ya no se atascan:** Cuando un agente de plugin (Claude Code, Antigravity CLI) te hace una pregunta, su tarjeta ahora se queda hasta que respondes. Antes, lo siguiente que enviaba el agente podía ocultarla y la conversación quedaba detenida: el agente esperaba tu respuesta y tú ya no veías la pregunta.

### Agentes de plugin (Claude Code, Antigravity CLI)

- **La tarjeta de la pregunta se queda hasta que respondes:** Después de preguntar, un agente de plugin suele enviar más partes del mismo paso: razonamientos, texto u otras llamadas a herramientas (Antigravity CLI envía el razonamiento de un paso después de su pregunta). Antes, lo primero que llegaba devolvía la conversación al estado de ejecución y ocultaba la tarjeta: el agente esperaba tu respuesta y tú ya no veías la pregunta. Ahora la tarjeta se queda hasta que eliges tus respuestas y pulsas "Continuar", o pulsas "Omitir".
- **No se pierde nada de lo que llega mientras tanto:** Los razonamientos, el texto y los resultados de herramientas que llegan mientras la tarjeta espera se guardan y se muestran cuando respondes, y el agente sigue trabajando.

## 1.4.71 · Hot Update · 2026-12-06

Una actualización en caliente para 1.4.7, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Los compañeros de Teams ya no dan vueltas en vacío:** En el modo Teams, un compañero que había terminado su trabajo se despertaba una y otra vez, recibía una tarea de seguimiento sin contenido y gastaba un turno en ella. Ya está corregido. No dependía del modelo: pasaba con Qwen y con otros modelos.

### Teams

- **Los compañeros que terminaron siguen terminados:** Cuando el agente principal u otro compañero usaba el navegador integrado, Breezell enviaba al equipo un aviso del navegador compartido. Ese aviso despertaba a cada compañero que había terminado, le creaba una tarea de seguimiento que solo contenía el aviso (por ejemplo, "owen: follow-up") y le hacía gastar un turno y una solicitud al modelo y volver a informar al principal, cada vez que se usaba el navegador. Ahora esos avisos se leen la próxima vez que el compañero despierta y no despiertan a nadie por sí solos.
- **Los compañeros detenidos siguen detenidos:** Un compañero que tú o el principal detuvieron tampoco se despierta ya con estos avisos; si el principal o tú le escriben directamente, sigue trabajando como antes.
- **Los mensajes para todos siguen llegando:** Un mensaje que el principal o un compañero envía a todos ("*") sigue despertando a cada miembro.

## 1.4.7 · 2026-12-06

Esta es una nueva versión completa: descarga el instalador y vuelve a instalar. Incluye todo lo de las actualizaciones en caliente de la 1.4.6.1 a la 1.4.6991. A continuación, los cambios desde la 1.4.6991, por componente.

### Destacado

- **Salas compartidas:** Box tiene unas nuevas "Salas compartidas". Pon en una sala los modelos de tus propias fuentes de API y compártelos: quien entra con el número y la clave de la sala los usa en la pestaña "Salas" del selector de modelos del chat. Tú decides qué modelos recibe cada miembro y cuánto puede usar cada día.
- **Una gran actualización de Image Studio:** Edición por regiones con pincel, ampliación de imagen, quitar el fondo, variaciones, comparación de varios modelos, comparación antes y después, ajustes locales y exportación, mejora de prompts y prompts a partir de una imagen, y 13 modelos de vídeo en OpenRouter.
- **Títulos que siguen la conversación:** Al enviar un mensaje nuevo, el título se ajusta solo a la conversación; una conversación que renombraste a mano nunca se sobrescribe. Los títulos también pueden tener un modelo propio.
- **Un solo tipo de tarjeta de notificación:** Cada notificación emergente y la lista de notificaciones de la campana son tarjetas de una misma baraja, con su texto completo; una conversación en segundo plano que termina o falla, y una ventana que se cerró inesperadamente, también se muestran con una tarjeta.
- **Por dentro:** El editor ahora se basa en VS Code 1.150 y funciona con Electron 45.6.0.
- **App del teléfono 1.0.9:** Un teléfono puede añadir varios ordenadores y conectarse a distancia a través de tus propios servidores.

### Salas compartidas (Box ▸ Salas compartidas)

- **Mis salas:** "Nueva sala" crea una sala. Su tarjeta muestra su estado (Abierta, En pausa, Caducada), sus miembros, sus modelos y cuántas personas esperan aprobación.
  - La pestaña "Configuración": nombre, descripción, visibilidad (una sala pública aparece en el vestíbulo; una oculta solo se entra con su número; ambas piden la clave), límite de miembros, fecha de cierre (vacía: sigue abierta), solicitudes diarias por miembro, tokens diarios por miembro, qué pueden usar los miembros nuevos (todos los modelos, modelos elegidos o "Ninguno hasta que los asigne") y "Los nuevos miembros esperan mi aprobación".
  - La clave de la sala: escribe la tuya o pulsa "Generar"; solo se muestra una vez, al crear la sala. Después solo puedes "Restablecer clave", y elegir quitar a los miembros actuales al mismo tiempo para que vuelvan a entrar con la clave nueva.
  - Mientras "Pausar sala" está activo, los miembros no pueden usar los modelos de la sala ni entrar en ella; los ajustes y los miembros se conservan, y "Reabrir" la abre de nuevo. "Eliminar sala" también elimina sus fuentes, miembros y registros de uso, y no se puede deshacer.
  - "Copiar número de sala" y "Copiar invitación (número y clave)": la invitación copiada empieza con Breezell y la dirección de su sitio web, y pegarla es todo lo que tiene que hacer la otra persona.
- **Fuentes y modelos:** En la pestaña "Fuentes y modelos", "Añadir fuente" pide una dirección de API, un formato de conexión (Anthropic Messages, OpenAI Chat u OpenAI Responses) y una clave de API; "Obtener modelos" lista lo que ofrece la fuente, y filtras y marcas los que recibe la sala. Cuando una fuente no lista ninguno, añádelos por su nombre. Las claves se guardan cifradas y, una vez guardadas, nunca se vuelven a mostrar en texto claro, ni siquiera en la pantalla del propietario; las solicitudes de los miembros a los modelos de la sala las hace Breezell, así que un miembro que no puede ver las claves nunca las recibe en su dispositivo.
- **Miembros:** La lista "Miembros" te permite aprobar solicitudes de entrada ("Admitir"), "Bloquear" y "Desbloquear", "Quitar", escribir una nota sobre cada miembro y elegir los modelos que puede usar; también muestra cuándo entró cada uno y cuándo usó la sala por última vez.
- **Si los miembros ven las claves:** Por defecto los miembros solo usan los modelos y nunca ven las claves. Antes de activar "Los miembros pueden ver las direcciones y claves de API", Breezell te avisa de que entonces los miembros podrán usar tus claves directamente fuera de la sala, a tu costa. También se puede permitir solo a miembros concretos.
- **Uso:** La pestaña "Uso" lista las solicitudes, los tokens de entrada y los tokens de salida por día (UTC).
- **Entrar en una sala:** En el "Vestíbulo", busca salas públicas por nombre o descripción y entra; entra en una sala oculta con "Unirse con el número de sala" y el número y la clave que te dio su propietario. Pega una invitación completa en el campo del número o en el de la clave y se rellenan ambos y entras de inmediato. En una sala que pide aprobación ves "Esperando a que el propietario te deje entrar." hasta que te dejan entrar.
- **Usarla en una conversación:** Los modelos de una sala están en la pestaña "Salas" del selector de modelos del chat, agrupados por sala. La pestaña "Unido" lista los modelos que te da cada sala, tu cupo diario y lo que usaste hoy, y tiene "Salir de la sala"; una sala en pausa, caducada o cerrada indica que no se puede usar ahora.
- **Cuenta:** Las salas compartidas necesitan una cuenta de Breezell. Cuando caduca el inicio de sesión se renueva y las salas se vuelven a leer, así que las salas a las que te uniste no se vacían. La página "Privacidad" de la sala explica cómo se guardan las claves y cómo se tratan las conversaciones y los registros de uso.

### Image Studio

- **Edición por regiones:** Además de "Caja", las herramientas de máscara tienen "Pincel" y "Borrador", con un tamaño de pincel, deshacer (Ctrl+Z), rehacer (Ctrl+Y) y "Limpiar pincel".
  - Una imagen de referencia del cuadro de mensaje se puede editar por regiones directamente: aparece marcada como "Zona", y las instrucciones adicionales se aplican solo a la imagen enmarcada.
- **Ampliación de imagen:** "Outpaint" pide una proporción de destino, una escala del sujeto y una posición (centro, arriba, abajo, izquierda, derecha), o arrastra la imagen original a su sitio, y una descripción de lo que debe mostrar la zona ampliada.
- **Ediciones rápidas:** "Quitar fondo" conserva la forma del original; "Variaciones" crea versiones distintas de la misma imagen.
- **Comparación de varios modelos:** Activa "Comparar" en el compositor para enviar un mismo prompt a entre 2 y 4 modelos de imagen a la vez y verlos lado a lado (el botón dice "Comparar ×N").
- **Antes y después:** Un resultado editado puede pasar a "Comparar" para verlo junto al original.
- **Ajustes locales y exportación:** "Ajustar y exportar" funciona en este ordenador, sin llamar a ningún modelo.
  - Ajustes: exposición, contraste, saturación, calidez, grano de película y viñeta.
  - Filtros predefinidos: Original, Vívido, Cálido, Frío, Cine, B/N.
  - "Recorte y transformación": recorte libre, girar 90° a la izquierda o a la derecha, voltear.
  - "Exportar": calidad y ancho, o "Guardar en biblioteca"; mantén pulsado "Mantener original" para comparar.
- **Ayuda con los prompts:** "Mejorar" hace que el modelo del chat pula y amplíe el prompt, y "Deshacer" lo devuelve atrás; "Describir" escribe un prompt a partir de una imagen de referencia. Ambos necesitan un modelo de chat configurado en Box. También hay estilos nuevos: Arquitectura, Póster editorial, Estudio producto, Figura 3D y más.
- **Vídeo:** 13 modelos de vídeo en OpenRouter, con las imágenes y otras entradas que admiten.
  - Un nuevo parámetro "Cámara": Plano fijo, Acercamiento lento, Alejamiento, Paneo horizontal, Órbita 360°, Seguimiento, Grúa ascendente, Dron aéreo, Cámara en mano.
  - "Capturar fotograma" toma el fotograma actual de un vídeo, para añadirlo como imagen de referencia o "Usar como primer fotograma" y seguir con la toma siguiente.
- **Biblioteca:** "Añadir a favoritos", filtrar por modelo, reunir varias obras en una "Colección" o "Quitar de la colección", y exportar muchas a la vez ("Exportar (N)"). Los favoritos y las colecciones son más fiables, y una exportación por lotes ya no congela el editor.

### Conversaciones

- **Títulos de las conversaciones:** Al enviar un mensaje nuevo, el título se ajusta a partir del título actual y del mensaje más reciente: un tema nuevo lo cambia, un seguimiento corto mantiene el tema, y una conversación que renombraste a mano nunca se sobrescribe.
  - El interruptor es "Actualizar título con cada mensaje nuevo" en Box ▸ Opciones de funciones ▸ Título de conversación; desactivado, el título se crea una sola vez, a partir del primer mensaje.
  - Box ▸ Modelos tiene un nuevo "Chat · Título automático": "Seguir el modelo del chat" o un "Modelo dedicado".
  - Una conversación traída de otra ventana o importada conserva su título; los subagentes y los compañeros de equipo reciben su nombre al crearse y nunca se renombran; el título del líder de un equipo de Teams también se actualiza. Los títulos del historial ya no tienen aviso al pasar el puntero.
- **La tarjeta de cambios de cada turno:** La tarjeta "N archivos modificados" al final de cada turno mejora en estos aspectos.
  - También lista los archivos que cambiaron los subagentes, con "Todos", "Principal" y "Subagente" para alternar; el nombre de un subagente tiene "Abrir conversación del subagente", y "Abrir archivos" abre los archivos.
  - Los archivos que el agente cambió con run_script se listan como las ediciones directas, en la tarjeta, en la revisión de código y en las líneas añadidas y quitadas de cada archivo, y la tarjeta salta a donde cambiaron; las carpetas eliminadas también se listan.
  - La tarjeta lista lo que cuenta la barra del turno y lo que confirma Git; los recuentos de líneas del cuadro de commit de Git son lo que aún no está confirmado, sus tonos y casillas coinciden con el Git de la página Agents, y la tarjeta habla en el idioma de tu interfaz.
  - En una barra lateral estrecha los botones de la tarjeta pasan a ser iconos; cambiar el tamaño del panel ya no rompe su fila; al expandirla se desplaza hasta quedar a la vista.
- **Conversaciones largas:** Una conversación larga se abre con sus 100 mensajes más recientes y nunca espera a que se guarde otra conversación; las conversaciones de otro proyecto se leen del mismo modo. Los nombres de código en los que se puede hacer clic en las respuestas se buscan una sola vez, así que las conversaciones largas se desplazan con más fluidez.
- **Respuestas escritas en segundo plano:** Lo que una respuesta escribió mientras su conversación no estaba en pantalla se muestra de inmediato al abrirla, en lugar de reproducirse; solo las palabras que llegan después aparecen con un fundido.
- **La línea de espera:** También se muestra mientras se comprueba si una edición tiene problemas y antes de que empiece a ejecutarse una herramienta, en lugar de un espacio en blanco.
- **Moderación de contenido:** Cuando la moderación de contenido de un servicio de API rechaza una solicitud, Breezell reintenta por sí solo y dice que el motivo es "un rechazo de la moderación de contenido"; la tarjeta de error dice que es moderación de contenido, no la red ni una solicitud mal formada, para que puedas cambiar el contenido o el modelo y volver a intentarlo.
- **Listas de conversaciones:** El historial del IDE, la página Agents y el teléfono ordenan las conversaciones por cuándo enviaste un mensaje en ellas por última vez, así que dos agentes trabajando ya no cambian de lugar sin parar.
- **El tiempo total de un turno:** Se corrigieron dos casos en los que se contaba de menos, y el ordenador y el teléfono muestran el mismo tiempo.
- **La tarjeta de créditos agotados:** Solo aparece cuando un turno que usa los créditos de Breezell se quedó realmente sin ellos, no en cuanto se abre una conversación, y nunca en la conversación de un agente de plugin.
- **Archivos eliminados:** Al hacer clic en un archivo de una tarjeta de edición o escritura que ya no existe, una tarjeta de aviso dice "El archivo ya no está", en lugar de no hacer nada.
- **Dónde aparece el chat:** Al volver desde la página de un subagente, con "Add to Chat" del terminal, con Ctrl+L o cuando otra ventana trae el chat al frente, este aparece donde estás, en lugar de llevarte de la página Agents de vuelta al IDE.

### Terminal y proyectos

- **Confirmar los borrados:** Que un comando de borrado sea peligroso ahora se juzga según la carpeta en la que el comando realmente se ejecuta, y se te vuelve a preguntar cuando hace falta.
- **fish:** Las carpetas con nombres poco habituales se entrecomillan correctamente.
- **Comandos y salidas largos:** Un comando o una salida muy largos ya no congelan la ventana.
- **Los terminales de la página Agents:** En una ventana con varias carpetas, un terminal nuevo en la página Agents empieza en la carpeta de enfoque de la conversación; si no hay ninguna, pregunta la carpeta, como hace el IDE.
- **Proyectos abiertos en segundo plano:** "Open in IDE" trae al frente la ventana de un proyecto en segundo plano, y los proyectos en segundo plano en WSL se cierran correctamente.

### Agentes de plugin (Claude Code, Antigravity CLI)

- **Detener al instante:** Detener se muestra como detenido al instante, y el turno siguiente espera hasta que el anterior haya terminado de verdad.
- **Las conversaciones largas continúan:** En una conversación larga de un agente de plugin, cuando las respuestas anteriores salen de la memoria, sigue adelante en su sesión en lugar de empezar de nuevo.
- **Trabajo en segundo plano:** Los títulos y el demás trabajo en segundo plano de las conversaciones de agentes de plugin se ejecutan de forma ligera con el modelo del propio plugin y no dejan ninguna conversación de más.
- **Con Agent Bridge 1.2.4:** Agent Bridge en el mercado de plugins ya es la 1.2.4; una vez actualizado, obtienes lo siguiente.
  - Claude Code y Antigravity CLI pueden usar run_script de Breezell, borrar y renombrar archivos, actualizar memorias, buscar ajustes, leer tus terminales, el navegador integrado (las capturas de pantalla llegan al agente como imágenes) y las herramientas de base de datos; sus cambios se revisan como las ediciones del propio Breezell.
  - Un modo que añadió un plugin llega al agente con sus instrucciones.
  - Un mensaje nuevo mientras el agente trabaja ya no detiene a sus subagentes; al Detener, decide "Detener los subagentes con el agente principal" en Box ▸ Opciones de funciones ▸ Subagentes.
  - Las propias llamadas MCP de Antigravity CLI se consultan en Breezell.

### Git

- **Se respetan tus ajustes de Git:** El panel de Git de la página Agents, el cuadro de commit de Git de cada turno, y los commits, las fusiones y los push desde el teléfono siguen tus ajustes de Git del editor, con los mismos resultados que la vista de control de código fuente.
- **Push forzado:** El push de Git de la página Agents tiene "Push forzado", que pregunta primero; sin git.allowForcePush en los ajustes, dice que no se permite el push forzado.
- **Mensajes de commit con IA:** Allí donde se escriban, ya no contienen el razonamiento del modelo, comillas de más ni bloques de código.
- **Proyectos en WSL y SSH:** Los comandos de Git se ejecutan donde está el proyecto, y una carpeta de WSL o SSH se abre con su propia grafía; el Git de la página Agents ya no cuenta como parte del repositorio los archivos de otra unidad.

### Memorias

- **Dormir y despertar:** Las memorias se duermen solo por tiempo y resultados: contando desde su último uso, P0 nunca, P1 tras 30 días y P2 tras 7 días sin usarse; cuántas hay ya no importa. Las memorias dormidas se siguen recordando, y cualquier uso, incluidas las respuestas de los agentes de plugin, las despierta. Una memoria automática se elimina solo tras un año dormida y sin usar (medio año para P2).
- **Ajustes de memoria:** "Presupuesto y mantenimiento" ahora es "Duración y mantenimiento": dice cuánto tiempo se guardan las memorias y muestra cuántas memorias, habilidades y lecciones están en uso; la biblioteca marca el estado de cada memoria.

### Modelos y proveedores

- **Modelos nuevos:** MiniMax-M4, Qwen4-35B-A3B, Amazon Ergo-1.0 (con el icono de AWS, su razonamiento conservado entre solicitudes y su propio límite de salida) y Hy4-flash de AMD Radeon Cloud.
- **Listas de modelos:** Las listas de modelos de AMD Radeon Cloud y de OpenCode Go están al día; el control de razonamiento de un modelo de AMD ofrece solo lo que sus solicitudes realmente envían.
- **Proveedor nuevo:** OpenDesign API, en varios formatos de conexión, con su icono oficial.
- **Direcciones en formato Anthropic:** AMD, DeepSeek, Kimi, MiMo, Zhipu y OpenCode en el formato Anthropic, incluidas las ranuras de API personalizada, envían sus solicitudes a la dirección correcta y ya no fallan con 404, 403 o 405.
- **Inicio de sesión de Gemini eliminado:** Iniciar sesión en Gemini con una cuenta de Google puede hacer que la cuenta de Google se suspenda, así que Box, el selector de modelos, la página de imágenes y el teléfono ya no lo ofrecen. Los inicios de sesión anteriores cuentan como cerrados, las conversaciones que lo usaban pasan a otro modelo y ya no se envía nada a través de él. Gemini con una clave de API de Google no se ve afectado.
- **Versiones de cliente en los inicios de sesión:** Los inicios de sesión de cuenta de GitHub Copilot, Kimi Code, Grok y DeepSeek usan las versiones de cliente más recientes.

### Notificaciones

- **Una sola baraja de tarjetas:** Cada notificación emergente es una tarjeta de una misma baraja en la esquina, y las notificaciones propias de VS Code ya no aparecen.
  - Se muestra el texto completo, sin recortes; los botones, los menús y las barras de progreso están en la tarjeta.
  - La cuenta atrás que cierra una tarjeta se pausa mientras el puntero está sobre ella, mientras está abierta o mientras la ventana no tiene el foco.
  - Muchas notificaciones se apilan con "+N más", que puedes "Contraer" o "Limpiar todo".
- **La lista de notificaciones de la campana:** Las mismas tarjetas que las emergentes; "No molestar" y "Ocultar notificaciones" funcionan como antes.
- **Tarjetas de conversaciones en segundo plano:** Cuando una conversación termina en segundo plano ("Chat listo", con "Ir al chat"), falla ("Error en chat", con "Ver chat"), o una ventana se cerró inesperadamente la última vez ("Sesión guardada", con "Abrir conversación"), aparece una tarjeta en la esquina, que también puedes dejar para "Más tarde"; el historial y la página Agents marcan los estados sin leer con puntos de los mismos colores.
- **Otras notificaciones:** Los inicios y cierres de sesión de cuenta fallidos, los resultados de exportar e importar, las restauraciones fallidas, el límite de adjuntos de Gemini, unirse a un grupo y otras son también las mismas tarjetas.

### Interfaz y editor

- **VS Code 1.150:** El editor ahora se basa en VS Code 1.150 y funciona con Electron 45.6.0.
  - El editor de ajustes ya no muestra el grupo Chat propio de VS Code; todos los ajustes de IA de Breezell están en Box.
  - Los iconos de archivo de las pestañas del editor vuelven a estar centrados; el título de la barra lateral del chat ocupa el ancho libre, con Nuevo chat, Reglas, habilidades y memoria e Historial de chats a la derecha, y sin un botón de maximizar de más.
  - Los archivos .ts en las migas de pan ya no ofrecen "Video Preview"; los cuadros de código de Breezell ya no muestran avisos al pasar el puntero.
- **La página de inicio del navegador integrado:** Rediseñada.
  - Escribe una dirección, ":puerto" o una ruta de HTML local, "Elegir archivo HTML local" para previsualizar, o suelta un archivo sobre ella para previsualizarlo.
  - Lista "Pestañas abiertas", "Vista rápida" (el archivo HTML del editor, el HTML del espacio de trabajo y los servidores que se ejecutan en este ordenador) y "Recientes", donde puedes recargar una pestaña, copiar su dirección o quitar un registro; los archivos tienen los iconos del Explorador.
  - El panel del chat, la barra de direcciones y el teléfono leen una dirección escrita con la misma regla.
- **Diagramas:** Un diagrama Mermaid en una respuesta tiene "Ver más grande", que se ajusta a la ventana; haz zoom con la rueda, arrastra para mover, haz doble clic para ampliar o ajustar, y "Copiar el código del diagrama".
- **Colores de sintaxis:** Un esquema elegido con un tema oscuro ya no deja texto casi blanco e ilegible en un tema claro.
- **Paquetes de Linux:** Los componentes nativos correctos para la arquitectura de destino, y una lista de dependencias actualizada.

### Archivos y búsqueda

- **Resultados en un solo archivo:** Una búsqueda en un solo archivo lista sus líneas bajo ese archivo, en lugar de cada número de línea como un archivo aparte.
- **Archivos grandes:** La búsqueda omite los archivos de más de 16 MB en lugar de leerlos enteros.
- **Archivos de WSL:** En Windows, se detectan los cambios externos en un archivo abierto mediante una ruta `\\wsl.localhost`; un archivo de una unidad de Windows montada en WSL se abre como la ruta de esa unidad.

### App del teléfono 1.0.9 (pruebas internas)

- **Viene con la 1.4.7:** Cuando el ordenador está en la 1.4.7, a los teléfonos conectados a él se les ofrece la 1.0.9.
- **Varios ordenadores:** Un teléfono puede añadir varios ordenadores (red local, tu propio túnel, remoto de Breezell), listados lado a lado para cambiar entre ellos en cualquier momento; uno nuevo nunca ocupa el lugar del que está en uso.
- **Tus propios servidores:** En el ordenador o en el teléfono, Box ▸ Teléfono ▸ Tus propios servidores ▸ "Añadir un servidor" pide la dirección del servidor, el puerto SSH, el usuario y una contraseña o clave privada; "Desplegar" lo deja todo configurado de una vez.
  - Añade varios y elige "Cuál usar": el más rápido desde este ordenador, el que tenga menos conexiones, o el primero que funcione, en el orden de la lista.
  - Cada uno muestra CPU, memoria, disco, conexiones y tiempo en marcha, y se puede pausar, actualizar, renombrar, darle un dominio (su certificado de cifrado se obtiene y se renueva automáticamente) o quitar.
  - Cuando el servidor ya ejecuta un puente remoto, tómalo, o compártelo con otras cuentas sin estorbarse entre sí. Tus propios servidores no usan horas de remoto.
- **Horas de remoto de Breezell:** Se cuentan por teléfono conectado (dos a la vez cuentan el doble); un ordenador que solo está en línea no cuenta ninguna. Se te pregunta antes de que un segundo teléfono empiece a contar, y cuando se acaban las horas el teléfono lo dice al instante, con tus horas de remoto y tu saldo.
- **Lectura y visualización:** Las imágenes se abren a pantalla completa y se amplían con dos dedos; las fórmulas y los diagramas Mermaid de las respuestas se ven como en el ordenador; con el lector de PDF del mercado de plugins instalado, los PDF se abren en el teléfono.
- **Conversaciones:** El informe de un subagente es una tarjeta propia; un mensaje largo pegado llega al ordenador, y uno demasiado largo lo dice con claridad; el menú de modo y modelo pregunta a otras ventanas y lo intenta de nuevo cuando no carga, y ya no llena la pantalla en los WebViews de sistemas más antiguos.
- **Git y proyectos:** La página Git pregunta antes de un push forzado según los ajustes de Git del ordenador; una pulsación larga sobre un proyecto en segundo plano abre su panel, donde puedes cerrarlo (clic derecho en un ordenador).

## 1.4.6991 · Hot Update · 2026-12-01

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Destacado

- **Los subagentes siguen donde se detuvieron:** Cuando un subagente se detiene por un error o un reinicio del editor, el agente principal puede pedirle que siga desde donde se detuvo, con todo lo que ya leyó, en lugar de empezar de cero con uno nuevo.
- **Una tarjeta de cambios en cada turno:** Cada turno termina con una tarjeta plegable de los archivos que cambió: desde ella puedes abrirlos, revisar los cambios o hacer acciones de Git. El cuadro de commit de Git también se rediseñó.
- **Extra High en Gemini 4:** Gemini 4 Hydrogen y Neon ofrecen el nivel de razonamiento Extra High sea cual sea la forma de conectarte.

### Agentes

- **Una conexión cortada ya no termina el turno:** Si la conexión se corta mientras el modelo escribe una llamada a una herramienta, la llamada queda como no ejecutada y se escribe de nuevo; el texto anterior se conserva y el turno sigue.
- **Los subagentes detenidos continúan:** Cuando un subagente se detiene por un error o un reinicio del editor, el agente principal puede pedirle que continúe. Si vuelve a fallar sin haber hecho nada, el agente principal te cuenta el error en su lugar.
- **Los subagentes cerrados no vuelven a ejecutarse:** Un subagente cerrado ya no ofrece Reintentar y no vuelve a ejecutarse.
- **Detener al principal no detiene a sus subagentes:** Box ▸ Opciones de funciones ▸ Subagentes tiene un nuevo interruptor "Detener los subagentes con el agente principal", desactivado por defecto: Detener termina solo el turno del principal, sus subagentes terminan su trabajo y sus informes esperan al siguiente turno del principal.
- **Lecturas, comandos y scripts:** El agente puede leer varias partes de un archivo a la vez y ejecutar un comando en una carpeta concreta, la salida de los comandos es más compacta y editar archivos desde un script es más fiable.

### Modelos

- **Extra High en Gemini 4 Hydrogen y Neon:** Extra High está disponible con una clave de Google, una API personalizada o cualquier otra conexión. Donde no se sabe si tendrá efecto, una tarjeta sobre el cuadro de mensaje lo avisa, con "Usar High". A través de Antigravity CLI ya no se avisa.
- **Modelos nuevos:** Los alias más recientes de Gemini y Kimi, además de Step 5, Ling 3.2 Air, LingSante 3.1 Air VL, MAI-Image 2.7, HY-World 2.1 Panorama y Recraft V4.1 Flash V2.

### Página Agents

- **"@" muestra los archivos de ese proyecto:** Al leer la conversación de otro proyecto en la página Agents, "@" en su cuadro de mensaje muestra ahora los archivos de ese proyecto, no los de esta ventana.

### Interfaz

- **Cuadro de commit de Git:** Rediseñado: muestra la rama actual, los iconos de los archivos y las líneas añadidas y quitadas, y permite revisar los cambios de cada archivo.
- **Historial y cuenta:** El panel del historial de chats se rediseñó, con el botón Nuevo Agent y las filas seleccionadas en gris neutro; el menú de cuenta de Box también se rediseñó.
- **Pestañas del navegador:** La barra de pestañas del navegador integrado usa los mismos colores que las pestañas del editor, y el botón de seguir al agente usa el color del tema.
- **Otras correcciones:** La barra de cambios ya no conserva entradas que ya no existen; se pueden pegar imágenes SVG; saltar a una línea de código ya no la selecciona.

### Memoria

- **Cada proyecto con sus memorias:** Dos proyectos que alguna vez se abrieron juntos en una ventana combinada ya no leen las memorias del otro como propias.

### Teléfono (beta)

- **Aviso de Extra High:** Al elegir Extra High para Gemini 4 Hydrogen o Neon en el teléfono, donde puede no tener efecto aparece bajo la opción el mismo aviso que en el ordenador.
- **La carpeta antes del comando:** Un comando ejecutado en su propia carpeta muestra primero la carpeta en el título de su paso.
- **Sin actualizar la app:** Ambas cosas solo necesitan el ordenador en la 1.4.6991; la app ya instalada en el teléfono las muestra.

## 1.4.699 · Hot Update · 2026-11-30

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Proyectos abiertos en segundo plano:** La página Agents y el teléfono muestran los proyectos abiertos en segundo plano para ejecutar agentes, qué hacen y cuánta memoria usa cada uno, y permiten cerrar los que ya no necesitas.
- **Modos de plugins por conversación:** Un modo que añade un plugin se recuerda por conversación, y el modelo, los subagentes y los compañeros de esa conversación trabajan en él.
- **Una página Agents y un cambio de conversación más rápidos:** Abrir la conversación larga de otro proyecto y moverse entre conversaciones es más rápido.

### Modelos

- **xhigh para Gemini 4 Hydrogen y Neon:** Con una clave de Google, Gemini 4 Hydrogen y Neon pueden razonar en xhigh; Argon y Carbon siguen llegando hasta high.
- **Modelos nuevos:** Solar 4, MiMo-V2.6-Flash-MOPD, Inkling 2 Mini, DaisyRose 27B y Pixtral Large 2502 en OpenRouter, y Xing4.1-Preview de TeleAI, usan ahora sus propios límites de salida, ajustes de razonamiento e iconos.
- **Inicio de sesión:** Iniciar sesión con cuentas de Copilot, Kimi Code, Grok, Antigravity y DeepSeek Harness usa sus versiones de cliente más recientes.

### Plugins

- **Modos de plugins por conversación:** Un modo que añade un plugin se recuerda ahora por conversación: elegirlo en una ya no cambia las demás ni otras ventanas; el modelo, los subagentes y los compañeros de esa conversación trabajan en él, y la página Agents muestra el mismo modo. Si el plugin se desactiva o el modo desaparece, el selector indica qué modo integrado se usa en su lugar.
- **Mensajes en cola:** Los mensajes puestos en cola mientras responde Claude Code o Antigravity CLI se envían en cuanto termina.

### Página Agents

- **Proyectos abiertos en segundo plano:** La barra lateral tiene una nueva lista Abiertos en segundo plano: los proyectos abiertos en segundo plano para ejecutar agentes (desde la página Agents o un teléfono), cada uno trabajando, esperándote o inactivo, con la memoria que usa; con clic derecho se abre en el IDE o se cierra, y se pregunta antes si sus agentes están trabajando. Cada uno es un editor completo, así que cerrar los que no necesitas libera memoria.
- **Razonamiento de los subagentes:** La tarjeta de modelo de un subagente abre el panel de modelos completo, donde se puede elegir su nivel de razonamiento.
- **Carga:** Una conversación que se está cargando ocupa el mismo ancho que al leerla.

### Rendimiento

- **La conversación larga de otro proyecto:** Abrir en la página Agents la conversación larga de otro proyecto ya no la redibuja una y otra vez a medida que llegan sus partes, así que se abre con mucha más fluidez.
- **Mucho menos tráfico entre ventanas:** Al leer la conversación de otro proyecto, de la ventana de ese proyecto solo llega lo que cambió desde la lectura; una conversación inactiva casi no necesita nada.
- **Ir y volver:** Las conversaciones que dejaste hace poco siguen listas, así que al volver no se recargan y aparecen antes.
- **Volver a abrir una conversación:** La conversación de otro proyecto que acabas de leer en la página Agents se guarda un rato, y al abrirla de nuevo aparece al instante.

### Conversaciones

- **Tipografía y código en línea:** El texto de las conversaciones, los iconos de archivo y el código en línea tienen un aspecto renovado; el código en línea que no es un nombre de archivo usa el color de código del tema.

### Memoria

- **Una forma de trabajar que enseñaste:** Una forma de trabajar que enseñas en una conversación se convierte en un recuerdo propio: dicha una vez, se guarda con menos confianza; dicha de nuevo en otra conversación, se guarda para siempre.
- **Turnos con comprobaciones fallidas:** Si las comprobaciones de un turno (las pruebas, por ejemplo) fallaron, su resultado ya no se guarda como lección; sus otros recuerdos se guardan como siempre.
- **Nada se pierde en bloque:** Al ordenar los recuerdos, uno con un problema se omite solo y los demás recuerdos del turno se guardan.

### Box

- **Almacenamiento:** La tarjeta de espacios de trabajo de Almacenamiento ya no muestra dos paginadores.

### App para el teléfono (pruebas internas)

- **Proyectos abiertos en segundo plano:** La barra lateral tiene una nueva lista Open in Background con el estado y la memoria de cada proyecto, como en la página Agents; toca uno para abrirlo en el teléfono o cerrarlo en el equipo; se pregunta antes si sus agentes están trabajando y se explica por qué si el equipo lo mantiene abierto.
- **Modos de plugins:** El selector de modo de la conversación muestra los modos que añadieron los plugins en el equipo; el elegido va con el siguiente mensaje y cada conversación recuerda el suyo.
- **Git a través del equipo:** La página Git ahora maneja el panel Git del equipo: el mensaje de commit es el del equipo en ambos sentidos, con Commit, Amend, Commit and Push, mensaje de commit por IA, casillas de fragmentos, push y guardar cambios aparte; una casilla se marca con un toque y los archivos no cambian de sitio.
- **Tamaño de la interfaz:** This phone ▸ Display tiene un control Interface size de 40% a 130%, 80% por defecto.
- **Volver a la conversación principal:** Al volver de la página de un subagente a su conversación principal se ve al instante la parte más reciente, sin mostrar primero mensajes antiguos y luego saltar.
- **App 1.0.3:** Todo esto necesita la app 1.0.3, que el teléfono ofrece como actualización; los proyectos en segundo plano, los modos de plugins y la página Git también necesitan este equipo en 1.4.699.

## 1.4.698 · Hot Update · 2026-11-29

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Memoria reforzada (experimental):** Activa Memoria reforzada en Box ▸ Experimental y el modelo de cada conversación sabrá cuándo y cómo consultar la memoria, tanto los modelos de Breezell como los agentes de plugins.
- **Búsqueda en la memoria más precisa:** Cuando el modelo consulta la memoria por su cuenta, tiene en cuenta lo que hace la conversación y los archivos implicados, y puede buscar por archivo.
- **Tarjeta de error y Reintentar en el teléfono:** Un turno fallido muestra en el teléfono la tarjeta de error del equipo con Reintentar, y los reintentos que hace el equipo por su cuenta muestran allí su avance.

### Memoria

- **Memoria reforzada (experimental):** Box ▸ Experimental tiene una nueva Memoria reforzada, desactivada por defecto. Activada, al modelo de cada conversación se le indica cuándo consultar la memoria: al empezar una tarea, cuando mencionas trabajo anterior, ante un error nuevo y antes de cambiar un archivo cuya historia no conoce; un recuerdo que puede ser anterior a un cambio posterior se compara con el código actual. Sirve para los modelos de Breezell y para los agentes de plugins (Claude Code, Antigravity CLI); con ella el modelo puede consultar la memoria más a menudo.
- **Búsqueda más precisa:** Cuando el modelo consulta la memoria por su cuenta, tiene en cuenta lo que hace la conversación y los archivos implicados, y puede buscar por archivo: los recuerdos sobre ese archivo y sus ediciones. Buscar un nombre de archivo encuentra el archivo antes que sus pruebas; palabras como "ayer" o "la semana pasada" traen primero los recuerdos de entonces; los primeros resultados llevan un resumen de una línea.
- **Recuerdos desactualizados:** Un recuerdo cuyo código quitó un cambio posterior aparece al final, con una nota, y ya no se añade solo a las conversaciones; al abrirlo se vuelve a leer el archivo y la nota desaparece si el código sigue ahí.
- **Recuerdos usados:** Un recuerdo que el modelo consultó y luego citó en su respuesta cuenta como usado; si busca lo mismo una y otra vez, se le indica que pruebe otro camino.

### Agentes de plugins

- **Qué contiene el contexto:** En las conversaciones de Claude Code y Antigravity CLI, el panel de contexto junto al cuadro de mensaje muestra por separado el prompt del sistema, las herramientas, las reglas, los recuerdos, las habilidades, MCP y los subagentes, en lugar de contarlo todo como conversación; actualiza el plugin Agent Bridge a 1.2.3 para esto.
- **Memoria reforzada:** Con Memoria reforzada activada, los agentes de plugins pueden consultar la memoria de Breezell desde el inicio, y lo que consultan y citan cuenta como usado.

### Página Agents

- **Las citas van a la conversación correcta:** En la página Agents, el texto que seleccionas en otra conversación abierta para leer se cita en esa conversación, ya no en la conversación propia de la página que queda debajo.

### App para el teléfono (pruebas internas)

- **Tarjeta de error y Reintentar:** Un turno que falla muestra en el teléfono la tarjeta de error del equipo: el título, la explicación, los detalles del error para abrir y copiar, y Reintentar, que vuelve a ejecutar ese turno en el equipo; está desactivado mientras el Agent trabaja y explica por qué. Cuando Google pide una confirmación más tras iniciar sesión, la tarjeta abre esa página.
- **Avance de los reintentos:** Mientras el equipo vuelve a intentarlo por su cuenta, la línea de espera del teléfono muestra la misma línea que el equipo, por ejemplo "Se agotó el tiempo de respuesta del modelo. Reintentando… (1/3)", con la cuenta atrás hasta el siguiente intento.
- **Aviso de conexión:** El aviso permanente sigue a la conexión real: dice que se está reconectando mientras lo hace y desaparece al desconectar o cuando deja de intentarlo; su icono ahora aparece en la barra de estado, no solo en el panel de notificaciones.
- **App 1.0.2:** Todo esto necesita la app 1.0.2, que el teléfono ofrece como actualización; la tarjeta de error y Reintentar también necesitan este equipo en 1.4.698.

## 1.4.697 · Hot Update · 2026-11-29

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **La app del teléfono conecta en casa y fuera:** Box ▸ Teléfono tiene una Dirección externa, y el código de conexión la lleva junto con las direcciones de esta red; los túneles https conectan cifrados.
- **Revertir, el cambio de contexto y la memoria recordada en el teléfono:** "Revertir hasta aquí", el menú de modelos (con el contexto 200K / 1M) y la memoria recordada para cada mensaje, como en el equipo.
- **Apagar los teléfonos lo detiene todo:** Al desactivar "Permitir que se conecten teléfonos", lo que los teléfonos iniciaron en este equipo se detiene al momento y se libera lo que ocupaban.

### App para el teléfono (pruebas internas)

- **Dirección externa y túneles:** Pon la dirección que da tu túnel como Dirección externa en Box ▸ Teléfono: el código de conexión la lleva junto con las direcciones locales del equipo, y el teléfono usa la red local en casa y la dirección externa fuera, cambiando solo al volver a conectar, sin escanear de nuevo. Una dirección de túnel https (Cloudflare Tunnel, ngrok, cpolar) conecta cifrada y explica por qué cuando no puede; por un túnel, la tarjeta de conexión dice "A través de un túnel" y la frase de contraseña de la copia de ajustes solo se envía en la red local. En Equipos, en la barra lateral, también se puede escribir la dirección a mano.
- **Revertir hasta aquí:** Cada mensaje que enviaste tiene el botón de revertir del equipo: tras confirmar, la conversación y los archivos vuelven a ese mensaje; no está disponible mientras el Agent trabaja. Al tocar dos veces un mensaje para editarlo, el editor ya no se cierra al instante.
- **Menú de modelos:** El menú de modelos del teléfono es el del chat del equipo: el contexto (por ejemplo 200K / 1M), el razonamiento, el esfuerzo y Fast vienen del equipo, y al cambiar, el anillo de contexto junto al cuadro de mensajes muestra el tamaño que cuenta el equipo.
- **Memoria recordada:** Bajo cada mensaje, la memoria recordada para él, como en el equipo; ábrela para ver las etiquetas y los detalles de cada recuerdo.
- **Leer y escribir:** Guías de sangría en el árbol de archivos y en el código; un cuadro de mensajes más compacto y sin barra de desplazamiento, y las palabras de los botones ya no se seleccionan por error.
- **Nombres y versiones de los teléfonos:** Los teléfonos conectados muestran su modelo (por ejemplo Pixel 8), y la página de actualizaciones lista cada teléfono conectado y la versión a la que puede actualizarse.

### Equipo

- **Apagar los teléfonos:** Al desactivar "Permitir que se conecten teléfonos" en Box ▸ Teléfono, lo que los teléfonos iniciaron en este equipo se detiene al momento: las ventanas abiertas para ellos (aunque haya trabajo en curso), sus terminales, y las páginas del navegador que manejaban vuelven a la normalidad; sus cachés se vacían.
- **Túneles y seguridad:** Con el puerto expuesto a internet por un túnel, las conexiones sin iniciar sesión ya no ocupan el lugar de un teléfono y deben iniciarla en un tiempo límite, los tokens de inicio de sesión incorrectos ya no hacen que el equipo consulte al servidor sin parar, y un teléfono que entra por un túnel muestra su dirección real.
- **Menú de modelos:** El menú de modelos del chat del equipo y el teléfono comparten unas mismas reglas; Claude Opus 5.5 ya no muestra la indicación de 272K de GPT-5.5, y un modelo cuyo razonamiento no se puede desactivar lo indica.

## 1.4.696 · Hot Update · 2026-11-29

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Los archivos de un proyecto por SSH, en el teléfono:** Un proyecto abierto por SSH o en un contenedor de desarrollo también tiene la pestaña Files en la app de Breezell para el teléfono (en pruebas internas): explorar, buscar, editar y guardar.
- **Sin botones blancos en los campos numéricos:** En un tema oscuro, los campos numéricos ya no muestran un bloque blanco al lado.

### App para el teléfono (pruebas internas)

- **Proyectos por SSH y en contenedores de desarrollo:** Un proyecto así ahora tiene la pestaña Files en el teléfono: sus archivos se leen y escriben a través de la ventana del equipo que lo tiene abierto y, si ninguna lo tiene, esa ventana se abre en segundo plano mientras el teléfono dice "Opening this project's window on the computer". Los archivos se pueden explorar, buscar, abrir, editar y guardar, y lo guardado se escribe en el remoto. Git y la terminal todavía no están en el teléfono para estos proyectos.

### Correcciones

- **Campos numéricos:** Los campos numéricos como "Puerto" en Box ▸ Teléfono ya no muestran botones blancos de subir y bajar en un tema oscuro; el valor se sigue escribiendo o cambiando con las teclas de flecha.

## 1.4.695 · Hot Update · 2026-11-29

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **La app de Breezell para el teléfono, en pruebas internas:** La app de Breezell para Android está en pruebas. Con el teléfono conectado a este equipo, puedes hablar desde él con el Agent del equipo, ver qué cambió y conservar o deshacer los cambios.
- **Los modelos de los agentes de plugins, en todos los selectores:** Los modelos de Claude Code y Antigravity CLI aparecen en cada selector de modelos que puede usarlos; en una conversación con uno de ellos, los mensajes de commit de Git, las sugerencias de seguimiento y Cross-Check ya no fallan.
- **Una respuesta que gasta su límite pensando se intenta de nuevo:** Cuando una respuesta agota su límite de salida mientras aún piensa, se intenta otra vez con la menor intensidad de razonamiento, en vez de cortarse dos veces y detenerse.

### App para el teléfono (pruebas internas)

- **Conexión:** Activa "Permitir que se conecten teléfonos" en Box ▸ Teléfono y escanea el código de esa página con la app de Breezell: un teléfono en la misma Wi-Fi se conecta a este equipo.
- **Conversaciones:** El teléfono muestra los proyectos y las conversaciones de este equipo. Puedes enviar mensajes con imágenes, mencionar archivos y carpetas con @ y elegir el modelo, el modo y la intensidad de razonamiento de la conversación. Mientras el Agent trabaja, el teléfono muestra cada paso, sus subagentes y los comandos que ejecuta, y te avisa al terminar.
- **Revisar los cambios:** Revisión de código muestra lo que cambió el Agent paso a paso y línea por línea, para conservarlo o deshacerlo; es el mismo registro que la Revisión de código del equipo.
- **Archivos, Git y terminal:** Explora y edita los archivos del proyecto, con el código en los colores del editor del equipo; mira las ramas y los cambios de Git del proyecto y haz commit con un mensaje escrito por la IA; ejecuta comandos en la terminal del equipo; y ve las páginas abiertas en el navegador integrado del equipo. Las hojas de cálculo y los documentos de Word se abren en el propio teléfono.
- **Box y claves:** Las páginas de Box también están en el teléfono, y un ajuste cambiado allí se guarda en el equipo. Las claves guardadas en el equipo no se envían al teléfono salvo que "Enviar claves al teléfono" esté activado en Box ▸ Teléfono.
- **Proyectos y avisos:** Cualquier carpeta del equipo (WSL incluido) se abre como proyecto, los grupos de proyectos son los mismos que en el equipo y los avisos de Breezell se ven en el teléfono.
- **Idiomas y actualizaciones:** La app está en English, 繁體中文, 简体中文, 日本語 y 한국어. Sus versiones nuevas van emparejadas con el Breezell del equipo: al actualizar el equipo, el teléfono recibe la versión correspondiente en la app.

### Agentes de plugins

- **En todos los selectores de modelos:** Los modelos de Claude Code y Antigravity CLI (a través del plugin Agent Bridge) aparecen donde pueden hacer el trabajo, incluidos "Teams · Diseño" y "Teams · Bugfix" en Box ▸ Opciones de funciones.
- **Conversaciones con un agente de plugin:** En una conversación con el modelo de un agente de plugin, los mensajes de commit de Git, las sugerencias de seguimiento, Cross-Check, optimizar el prompt y el asistente de selección se hacen con ese modelo; antes fallaban.
- **El modelo se mantiene al reiniciar:** Una conversación con el modelo de un agente de plugin sigue en él cuando Breezell se inicia de nuevo, en vez de pasar al modelo del chat antes de que el plugin arranque.

### Conversaciones y página Agents

- **Razonamiento que agota el límite de salida:** Cuando una respuesta agota su límite de salida mientras aún piensa, el siguiente intento razona con la menor intensidad del modelo; antes se enviaba igual, se volvía a cortar y se detenía tras dos intentos.
- **Conversaciones largas con Claude:** Los modelos Claude 4.5 y posteriores conservan todo su límite de salida en conversaciones largas, así que un razonamiento largo no se agota antes de tiempo cuando la conversación crece.
- **La conversación de otro proyecto:** En la página Agents, la conversación de otro proyecto tiene bajo cada turno la misma barra que esta ventana (Revisar, Git, Ramificar desde aquí y más); antes solo tenía Copiar.
- **Subagentes cerrados:** Los subagentes que cerró su líder se muestran cerrados en todas partes, también cuando ninguna ventana tiene abierto su proyecto; al abrir uno se ve su registro sin iniciar la ventana de ese proyecto.

## 1.4.694 · Hot Update · 2026-11-27

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Abrir una conversación en el IDE ya no añade una pestaña:** Una conversación que sigue la página Agents de otra ventana, abierta desde el historial de conversaciones del IDE, se muestra en el chat junto a los editores.
- **OpenCode Go: el autocompletado y los mensajes de commit vuelven a funcionar:** Con los modelos de OpenCode Go, el autocompletado, la creación de mensajes de commit, el monitor de modelos y los títulos de las conversaciones ya no se rechazan.
- **Todos los modelos GLM tienen su icono:** Los modelos con nombres como "GLM 5.4" o glm5.3 también muestran el icono de GLM.

### Página Agents

- **Una conversación seguida, abierta desde el IDE:** Una conversación iniciada o abierta en la página Agents de otra ventana queda seguida por esa página. Al volver a la ventana de su proyecto y abrirla desde el historial de conversaciones del IDE, se muestra en el chat junto a los editores y el archivo del centro se queda donde está. Antes se abría en una pestaña nueva en el centro. Una conversación que ya tiene su pestaña sigue abriéndose en ella.
- **Cuando la muestra un plugin:** Un plugin que muestra una conversación así ahora la muestra en el chat junto a los editores. Antes la pantalla no cambiaba y el plugin se quedaba esperando.

### Modelos

- **OpenCode Go:** Con los modelos de OpenCode Go funcionan "Autocompletado FIM", "Breezell: Generate Commit Message" en Control de código fuente, las comprobaciones de Box ▸ Monitor de modelos y los títulos que las conversaciones reciben solas. Antes OpenCode Go rechazaba estas solicitudes, que no pertenecen a ninguna conversación (MissingSessionID).
- **Iconos de GLM:** Los modelos con nombres como "GLM 5.4", glm5.3 o glm_4.6 también muestran el icono de GLM; antes solo lo tenían los nombres con "glm-". GLM-Z1 y GLM-Zero, sin número de versión en el nombre, lo conservan.

## 1.4.693 · Hot Update · 2026-11-27

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Los cambios de los subagentes, también en la revisión de Box:** La barra de cambios sobre el cuadro de mensaje siempre contaba los cambios de los subagentes y compañeros, pero Box ▸ Revisión de código no los mostraba. Ahora ambos muestran los mismos cambios.
- **Deshacer ya no borra los cambios de otros:** Deshacer quita solo las líneas que escribieron sus pasos; lo que otros cambiaron después en el mismo archivo se queda.
- **Los pensamientos ya no se repiten ni frenan el chat:** Abrir un pensamiento plegado ya no hace aparecer su texto una segunda vez, y un pensamiento muy largo ya no deja el chat sin poder desplazarse.

### Revisión de código

- **Subagentes y compañeros:** "Revisar cambios" muestra los pasos de los subagentes y compañeros de la conversación junto a los suyos, con la etiqueta "Subagente" o "Compañero"; "Resumen de revisión" los cuenta en la fila de la conversación; "Cambios por revisar en otros proyectos" muestra los subagentes debajo de su conversación. Antes solo los contaba la barra de cambios sobre el cuadro de mensaje y Box no los tenía.
- **Deshacer quita solo sus propias líneas:** Deshacer en Box, con "Descartar todo" de la barra de cambios o con el botón de un archivo quita solo las líneas que escribieron esos pasos. Las líneas cambiadas después por otra conversación, un subagente, a mano o por un formateador se quedan. Si justo esas líneas cambiaron después, no se escribe nada y la página explica por qué. Antes, deshacer reescribía el archivo entero como estaba antes del primer cambio de la conversación.
- **"Conservar todo" y "Descartar todo" en cada archivo:** También en archivos que cambió un script y en archivos cuyos cambios pendientes ya no están en el editor (después de volver a abrir Breezell o con la aceptación automática activada), con o sin Git. Antes, esos archivos quedaban marcados como deshechos pero conservaban sus cambios.
- **Archivos eliminados:** Un archivo que el agente eliminó es un paso propio y queda en la lista hasta que decidas; deshacerlo devuelve el archivo.
- **Sin recuentos disparados:** En archivos con saltos de línea de Windows (CRLF), el recuento de líneas de la barra de cambios ya no salta a decenas de miles ni supera lo que cambiaron los pasos.
- **Una fila por archivo:** La barra de cambios ya no muestra el mismo archivo dos veces (una ruta escrita de dos formas o un archivo de WSL nombrado de dos maneras); dos archivos distintos con el mismo nombre muestran su carpeta; la fila de un archivo que no se puede abrir abre Revisión de código.
- **Lo deshecho sigue deshecho:** Un paso ya deshecho, o revertido con un punto de control, no vuelve con un deshacer posterior; antes de deshacer un paso del que depende otro posterior, se te pregunta.
- **El orden del resumen de revisión:** "Resumen de revisión" vuelve a mostrar las conversaciones de la más reciente a la más antigua; una conversación editada de nuevo sube arriba.

### Pensamiento

- **Sin repetir al abrir:** Al abrir un pensamiento plegado mientras la respuesta aún se escribe, o al volver a una conversación que sigue pensando, el texto ya mostrado aparece de inmediato; solo las palabras nuevas aparecen poco a poco.
- **Los pensamientos largos ya no frenan el chat:** Un pensamiento escrito como un solo bloque (líneas sin línea en blanco entre ellas o una lista larga) hacía cada actualización más lenta hasta que el chat no se podía desplazar. Ahora, pasados unos 2.000 caracteres, sus palabras nuevas aparecen sin el efecto de fundido.
- **El desplazamiento responde al instante:** Mientras llega el texto, el chat y el cuadro de un pensamiento se desplazan al instante sin esperar al dibujo.
- **Pensamientos completos:** Los pensamientos de "Codebase Explored" se muestran completos en lugar de cortarse en 4.000 caracteres. Los cuadros de pensamiento de los informes de análisis ya no tienen una franja arriba.

### Página Agents

- **Conversaciones de otros proyectos:** Seguir en la página Agents la conversación de otro proyecto mientras se escribe ya no vuelve a dibujar todo el chat con cada actualización: desplazamiento y lectura más fluidos.

### Agentes de plugins

- **Tiempo de pensamiento:** Los pensamientos de Claude Code y Antigravity CLI (Agent Bridge) guardan su tiempo real: "Thought for" ya no dice 0.1 s al volver a abrir una conversación, y un pensamiento bajo las herramientas del turno termina cuando empieza la respuesta, también el de los subagentes.

## 1.4.692 · Hot Update · 2026-11-26

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Los plugins pueden añadir su propio espacio a Box:** El selector de espacios, arriba en la barra lateral de Box, muestra los espacios que añaden los plugins, después de los de Breezell; al abrir uno, la barra lateral muestra sus páginas.
- **Agent Bridge 1.2.0:** Agent Bridge en el mercado de plugins pasa a la 1.2.0: usa mucha menos CPU y memoria mientras Claude Code o Antigravity CLI están conectados, y puede mantener al agente en marcha entre tus mensajes.

### Espacios de plugins

- **Dónde:** El selector de espacios, arriba en la barra lateral de Box, muestra los espacios que añaden los plugins, después de Breezell Console, Breezell Mind y los demás, con la marca de plugin en la esquina del icono. Al abrir uno, la barra lateral lista sus páginas; si vuelves más tarde, se abre en la página donde lo dejaste.
- **Qué muestra una página:** Breezell dibuja cada página a partir de lo que declara el plugin, con el mismo aspecto que el resto de Box: texto, filas de datos, barras de uso, listas, botones y los ajustes propios del plugin (interruptores, opciones, números, colores, texto). Un plugin también puede mostrar una página propia, que se ejecuta en un marco aislado. Cada página empieza con "Del plugin:" y el nombre del plugin.
- **Solo lo suyo:** Los ajustes de las páginas de un espacio cambian solo los ajustes propios de ese plugin, y sus botones y listas ejecutan solo los comandos propios de ese plugin. Si el plugin se desinstala o se desactiva, o ya no tiene permiso para añadir cosas a las pantallas de Breezell, su espacio desaparece y Box vuelve a Breezell Console.
- **Los plugins que ya tienes:** Los plugins ya instalados siguen funcionando igual; ninguno necesita actualizarse.

### Agent Bridge 1.2.0 (mercado de plugins)

- **Más ligero:** Mientras Claude Code o Antigravity CLI están conectados, las comprobaciones al volver a Breezell o abrir una ventana, y la lectura del razonamiento de Antigravity CLI, usan mucha menos CPU y memoria. Las barras de uso se actualizan solas como mucho cada 5 minutos; "Comprobar de nuevo" las actualiza al momento.
- **Keep running between messages:** Las páginas de Claude Code y Antigravity CLI tienen una nueva opción, "Keep running between messages…", desactivada por defecto. Si la activas, el agente de una conversación sigue en marcha tras responder hasta que lleva inactivo el tiempo que elijas, así que la siguiente respuesta empieza antes (con Claude Code, alrededor de 1 segundo cada una). A cambio, cada conversación mantenida ocupa unos 200–300 MB de memoria mientras tanto.
- **Antigravity CLI en WSL:** En una conversación larga con Antigravity CLI en WSL, su razonamiento ya no deja de mostrarse al cabo de un rato.
- **Cómo actualizar:** Actualiza Agent Bridge en Box › Plugins › Instalados.

### Para quienes desarrollan plugins

- **Spaces in Box:** La guía de plugins tiene una nueva sección, "Spaces in Box": un espacio se declara con ui.spaces y sus páginas se llenan con ui.setState; validate, en las herramientas de desarrollo, revisa la declaración del espacio. https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/ui.md

## 1.4.691 · Hot Update · 2026-11-26

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **La cápsula del grupo muestra a todos los miembros:** Al desplegar la cápsula del grupo sobre el cuadro de mensaje aparece también el proyecto de esta ventana, y los proyectos con el mismo nombre muestran su ruta.
- **«Quitar de la lista» también lo saca del grupo:** Al usar «Quitar de la lista» con un proyecto de un grupo en la lista Todos, también se actualizan el grupo, la cápsula del grupo y las memorias compartidas.

### Grupos de proyectos

- **Cápsula del grupo:** Al desplegarla, la cápsula del grupo sobre el cuadro de mensaje empieza por el proyecto de esta ventana, marcado «Esta ventana», y muestra tantos proyectos como cuenta. Antes solo mostraba a los demás miembros: «3 proyectos» y dos filas.
- **Proyectos con el mismo nombre:** Cuando dos proyectos de un grupo se llaman igual (dos carpetas llamadas nfWorkspace), la cápsula del grupo y la página «Grupo del proyecto y memorias compartidas» muestran la ruta completa de cada uno bajo su nombre; al pasar el puntero se ve entera. Antes uno era solo «nfWorkspace-2», sin indicar qué carpeta era.
- **Quitar de la lista:** «Quitar de la lista» sobre un proyecto de un grupo en la lista Todos ahora también lo saca del grupo, y la cápsula del grupo, la página «Grupo del proyecto y memorias compartidas» y las memorias compartidas se actualizan. Antes desaparecía de la lista pero seguía en el grupo y en sus memorias compartidas. Un proyecto quitado así antes se puede sacar con «Quitar» en su fila de la «Página del grupo».

### Página Agents

- **Modelos de plugins:** Al empezar en la página Agents un chat en un proyecto cuya ventana no está abierta, con un modelo que da un plugin (Claude Code, Antigravity CLI), ya no falla al instante diciendo que el plugin no está en marcha: el chat espera a que el plugin esté listo y luego responde.

## 1.4.69 · Hot Update · 2026-11-25

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Los chats nuevos siguen con tu modelo:** Si usas un modelo de un plugin, como Claude Code o Antigravity CLI, un chat nuevo empieza con ese mismo modelo y no vuelve al modelo de chat normal.
- **Antigravity CLI en Breezell:** Con Agent Bridge 1.1.0, Antigravity CLI de Google funciona directamente en el chat de Breezell y su razonamiento se ve a medida que se escribe.

### Chat

- **Modelo de un chat nuevo:** Si usas un modelo de un plugin (Claude Code, Antigravity CLI), un chat nuevo ahora empieza con ese mismo modelo; antes volvía al modelo de chat normal. Igual cuando se toma como nuevo un chat vacío que dejaste abierto.
- **Línea de espera:** Unos segundos después de enviar, el chat ya no dice "Taking a bit longer than usual". Muestra "Building context" mientras Breezell se prepara y "Deciding next step" entre pasos; solo un modelo realmente lento hace aparecer "El modelo está tardando más en responder. Seguimos esperando".
- **Modelo de los subagentes:** Los subagentes propios de Breezell trabajan con el modelo que elegiste para el chat; solo usan otro si lo pides en tu mensaje.

### Página Agents

- **Chats nuevos en otros proyectos:** En la página Agents, un chat nuevo en otro proyecto empieza con el modelo que estás usando y es ese modelo el que responde. En un chat de otro proyecto donde eliges el modelo de un plugin, responde ese modelo y no otro.
- **Abrir chat:** "Abrir chat" en las páginas de registros de solicitudes, caché y almacenamiento de Box ahora funciona en la página Agents: un chat de esta ventana aparece al cerrarse Box, y el de otro proyecto se abre en el centro de la página.

### Plugin Agent Bridge 1.1.0

- **Actualiza primero el plugin:** Esto necesita Agent Bridge 1.1.0. Actualízalo desde «Plugins › Mercado» en Box.
- **Antigravity CLI:** Actívalo en Box ▸ Modelos ▸ Iniciar sesión ▸ Antigravity CLI para usar Antigravity CLI (agy) de Google en tus chats. Sus modelos están en el selector de modelos y su página muestra los límites de tu plan; cambia archivos y ejecuta comandos con las herramientas de Breezell, así que revisas, conservas o deshaces sus cambios como los de Breezell.
- **Razonamiento a medida que se escribe:** Mientras un modelo de Antigravity CLI piensa, el resumen de su razonamiento llena "Thinking" a medida que agy lo escribe, una parte cada pocos segundos, sin esperar a que termine el paso. Sus subagentes tienen su propia fila y su propia página.
- **Sus propios servidores MCP:** Los servidores MCP configurados en agy solo funcionan mientras "Aprobar herramientas MCP automáticamente" en "Permisos de herramientas" está activado; si no, agy no los usa. Tus servidores MCP de Breezell siempre están disponibles.
- **Borrar chats también allí:** La página de Antigravity CLI tiene "Delete in Antigravity CLI too" (desactivado por defecto): si está activado, borrar un chat en Breezell también lo borra en agy, junto con los chats de sus subagentes.
- **Subagentes de Claude Code:** La página del plugin tiene "Subagents use this conversation's model" (activado por defecto): cada subagente que inicia Claude Code trabaja con el modelo y el esfuerzo que elegiste para el chat. Desactivado, Claude Code elige por ellos y gasta menos de tu plan.

## 1.4.68 · Hot Update · 2026-11-25

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Destacados

- **Claude Code ya no se repite tras reiniciar:** Con Claude Code mediante Agent Bridge, si Breezell se cierra a mitad de una respuesta, al volver a abrirlo el mensaje ya no aparece dos veces ni surge una copia de la conversación.
- **El chat ya no salta mientras responde:** Cuando parte de una respuesta se pliega en pleno flujo, la barra de desplazamiento ya no salta hacia arriba: la vista se desliza suave hasta el nuevo final.

### Chat

- **Sin saltos durante el flujo:** Cuando parte de una respuesta se plegaba en pleno flujo, la vista saltaba hacia abajo y la barra hacia arriba. Ahora se detiene y luego se desliza suave hasta el nuevo final. Desplazarse hacia arriba para leer no se ve afectado.
- **Las palabras aparecen con fundido:** Las respuestas y el razonamiento aparecen palabra a palabra en lugar de a bloques, también las de Claude Code. No se reproduce si el sistema está configurado para reducir el movimiento.
- **Cuadro de razonamiento vacío:** Un razonamiento hecho solo de espacios en blanco ya no dibuja un cuadro vacío con una franja oscura.
- **Atascado en el razonamiento:** Algunas conexiones envían solo espacios en blanco mientras el modelo piensa, para seguir abiertas. Antes eso contaba como avance y el chat podía quedarse en un razonamiento vacío. Ahora solo cuenta el texto visible, y un atasco se detecta y se trata como cualquier otra interrupción.
- **Los archivos .tmp no entran en los cambios:** Los scripts y archivos que la IA escribe en la carpeta .tmp de la raíz del proyecto ya no aparecen en la lista de cambios, la vista de diferencias ni la revisión de código. Los puntos de control los siguen guardando y restaurando.

### Claude Code

- **Sin repeticiones ni conversaciones de más tras reiniciar:** Si Breezell se cierra mientras Claude Code responde, lo que se sincroniza al volver a abrirlo ya no aparece dos veces ni crea una segunda conversación.
- **Solo lo que escribiste:** Los mensajes y títulos que vuelven de Claude Code ya no llevan lo que Breezell le envió junto con ellos, como memorias, reglas y la lista de adjuntos.

### Red

- **Espera máxima con el razonamiento retenido:** Nuevo ajuste en Box ▸ Rendimiento ▸ Red y chat. Cuando el razonamiento de un modelo se retiene y llega entero solo al terminar, Breezell sigue esperando y comprueba de vez en cuando que la API funciona. Si en ese tiempo no llega nada nuevo, la solicitud se da por perdida y se envía de nuevo. Por defecto 10 minutos, de 1 a 60.
- **Solicitudes que el servidor rechaza:** Con HTTP/2, cuando el servidor rechaza una solicitud antes de responderla (por ejemplo, porque hay demasiadas a la vez), Breezell la envía otra vez por su cuenta en lugar de mostrar un error.
- **Mensajes de error más completos:** Cuando falla una solicitud al modelo, la tarjeta de error muestra el comienzo de la respuesta del servidor, y un problema de red indica qué tipo de error de conexión es.

## 1.4.67 · Hot Update · 2026-11-23

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo destacado

- **Iniciar un servidor ya no detiene la respuesta:** Cuando la IA inicia un servidor de desarrollo o un backend, pasa a segundo plano en cuanto muestra su dirección, y la respuesta sigue al momento.

### Terminal

- **Inicio de servidores:** Un comando que la IA inicia como servidor (npm run dev, un backend) antes solo se devolvía cuando su salida quedaba en silencio, así que un servidor que no deja de escribir registros detenía la respuesta más de veinte segundos. Ahora pasa a segundo plano en cuanto muestra su dirección, y la IA recibe esa dirección. Los vigilantes que no muestran dirección y las ejecuciones de pruebas funcionan como antes.
- **También Claude Code:** Con Claude Code a través de Agent Bridge, los servidores que inicia pasan a segundo plano del mismo modo, y su respuesta no se detiene.

## 1.4.66 · Hot Update · 2026-11-23

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo destacado

- **Claude Code se integra en Breezell:** Con Agent Bridge 1.0.2, Claude Code ve las imágenes que pegas, sigue las reglas del proyecto y el modo de chat que eliges, y puede usar los servidores MCP que configuraste en Breezell.
- **Ves lo que consume:** El anillo de contexto, «Uso de tokens» en Box y cada respuesta ahora cuentan también las conversaciones con Claude Code.

### Claude Code (plugin Agent Bridge)

- **Actualiza primero el plugin:** Estos cambios necesitan Agent Bridge 1.0.2. Actualízalo desde «Plugins › Mercado» en Box.
- **Adjuntos:** Las capturas y los PDF que pegas llegan a Claude Code tal cual. Los archivos y carpetas que arrastras desde el Explorador van por su ruta, el código seleccionado va con sus números de línea, y los problemas, la salida del terminal y los mensajes citados van como texto.
- **Reglas del proyecto:** Las reglas del proyecto llegan a Claude Code una vez, al empezar la conversación, y no con cada mensaje. Si cambian, tu siguiente mensaje se lo dice una vez. Cada proyecto usa sus propias reglas.
- **Modos de chat:** En «Plan», Claude Code solo planifica y no cambia nada. Su plan aparece como la tarjeta de plan de Breezell, que puedes editar, y «Ejecutar» hace que lo lleve a cabo. En «Analizar» lee y responde, y en «Chat» solo responde; en ninguno cambia archivos ni ejecuta comandos.
- **Tarjeta de preguntas:** Cuando Claude Code te pregunta algo, la tarjeta de preguntas de Breezell muestra sus opciones y te deja responder con tus palabras. Espera tu respuesta aunque la aprobación automática esté activada.
- **Servidores MCP:** Los servidores MCP que configuraste en Breezell funcionan en Claude Code. Breezell los ejecuta con sus propias conexiones, y cada llamada aparece como un paso de ese servidor. Un servidor o herramienta que desactivas en Breezell también queda desactivado para Claude Code. «Use Claude Code's own MCP servers» en la página del plugin decide si sus propios servidores siguen activos también.
- **Menos confirmaciones:** Leer y buscar archivos, obtener páginas y buscar en la web ya no piden confirmación, igual que con los modelos de Breezell. Sus propias herramientas MCP siguen «Aprobar herramientas MCP automáticamente».

### Uso y contexto

- **Anillo de contexto:** En una conversación con Claude Code, el anillo muestra el contexto que realmente ocupa, sobre la longitud de contexto de su modelo.
- **Uso de tokens:** «Modelos › Uso de tokens» en Box muestra el uso de Claude Code por modelo, incluidos los modelos de sus subagentes, y cada respuesta muestra los tokens de ese turno.
- **Compresión manual:** «Compresión manual» en una conversación con Claude Code hace que Claude Code comprima su propio contexto, y la conversación sigue como antes. Cuando comprime por su cuenta, el chat también lo muestra.

### Para desarrolladores de plugins

- **Tu propio agente:** El agente de un plugin ahora recibe el modo de chat, las reglas del proyecto, el contenido de los adjuntos y las peticiones de compresión, puede informar de su uso y su compresión, y puede usar la tarjeta de plan, la tarjeta de preguntas de Breezell y los servidores MCP del usuario. Consulta la documentación para desarrolladores del mercado de plugins.

## 1.4.65 · Hot Update · 2026-11-22

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo destacado

- **Chatea con tu propio Claude Code en Breezell:** El nuevo plugin Agent Bridge del mercado lleva al chat de Breezell el Claude Code que instalaste y en el que iniciaste sesión tú mismo: sus comandos se ejecutan en la terminal de Breezell, y sus cambios en archivos los conservas o deshaces en el editor.
- **Compatibilidad con GLM-5.4:** Con tu propio GLM Coding Plan, GLM-5.4 lee imágenes y vídeo, y escribe respuestas más largas.

### Plugins

- **Agent Bridge:** Instálalo desde «Plugins › Mercado» en Box. Instala Claude Code e inicia sesión en él tú mismo, y luego activa su tarjeta en «Modelos › Iniciar sesión» en Box. Sus modelos aparecen en el selector de modelos, en «Inicio de sesión de cuenta», y chateas con ellos como con cualquier modelo. En Breezell no hace falta un plan de pago: basta con iniciar sesión.
- **Comandos y cambios en archivos:** Los comandos de Claude Code se ejecutan en la terminal de Breezell, con la salida en directo en la tarjeta, y puedes detenerlos o pasarlos a segundo plano. Los archivos que cambia aparecen en el editor para que los conserves o deshagas, y en «Revisión de código». «Aprobar ediciones automáticamente», «Aprobar terminal automáticamente», «Aceptar cambios de código automáticamente», «Abrir archivo automáticamente al editar» y «Corregir errores de lint automáticamente» se aplican igual que a los modelos de Breezell.
- **Memoria y conversaciones:** Lo que Breezell recuerda va a Claude Code con tus mensajes, y Breezell aprende de los turnos terminados. Si se corta la conexión, vuelve a conectarse como los modelos de Breezell y sigue desde donde se detuvo. Tus conversaciones de Claude Code en el proyecto también aparecen en la lista de conversaciones del proyecto.
- **Para desarrolladores de plugins:** Un plugin ahora puede añadir una tarjeta en «Modelos › Iniciar sesión» para una herramienta en la que el usuario inicia sesión por su cuenta, y responder conversaciones con su propio agente. Cómo hacerlo está en la documentación para desarrolladores del mercado de plugins.

### Modelos

- **GLM-5.4:** Con tu propio GLM Coding Plan (BigModel o Z.ai), GLM-5.4 lee imágenes y vídeo, y una respuesta puede llegar a 131.072 tokens en vez de cortarse en 32.768.
- **El razonamiento de GLM-5.3 y GLM-5.4:** Estos modelos no pueden desactivar el razonamiento. Si eliges no razonar en un endpoint compatible con OpenAI, ahora usan su nivel de razonamiento más bajo.

### Correcciones

- **Títulos de las conversaciones:** Una conversación nueva que empiezas para otro proyecto en la página Agents ahora recibe su título; mientras la ventana de ese proyecto estaba en segundo plano, se quedaba en «Nuevo chat».
- **Tarjetas de comandos en segundo plano:** Si un comando pasado a segundo plano no mostraba nada hasta terminar, su tarjeta podía seguir indicando que se ejecutaba; ahora muestra cómo terminó.

## 1.4.64 · Hot Update · 2026-11-20

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo destacado

- **Agentes de otros proyectos más fiables:** En la página Agents, los agentes de otros proyectos siguen lo que pasa en sus ventanas, y detener, aprobar y responder llegan al lugar correcto.
- **Git dice cuándo falla:** Insertar, Extraer, Fetch y Actualizar proyecto dicen por qué fallan en lugar de indicar éxito, y más de 500 cambios se confirman de una vez.
- **Reglas de plugins por ajuste y modelo:** Por ejemplo, el nuevo Ajuste de GPT del mercado, que hace que las respuestas de los modelos GPT suenen menos a IA.

### Página Agents

- **Nuevo agente en otro proyecto:** Con «+» junto a otro proyecto en la barra lateral, el cuadro de mensaje queda en el centro de la página, como en una conversación nueva de este proyecto, con ese proyecto y el lugar donde funciona encima.
- **Varias ventanas:** Con varias ventanas abiertas, los proyectos desplegados y plegados, el ancho de la barra lateral y la lista de proyectos de la ventana de un grupo de proyectos o de un archivo de espacio de trabajo son iguales en todas las ventanas, sin recargar.
- **Agentes de otros proyectos:** Si pulsas Detener mientras su ventana aún se abre, el mensaje que no llegó vuelve al cuadro en lugar de empezar allí. Si se elimina en su propia ventana, la página te avisa y lo detiene, y aquí puedes seguir leyéndolo. Se actualiza en directo en cuanto se abre la ventana de su proyecto.
- **Aprobar, responder y rechazar:** Solo actúan sobre la solicitud que ves. Un mensaje enviado en la página ya no desaparece un instante.
- **Ventanas en segundo plano que te esperan:** Una ventana abierta en segundo plano cuyo agente espera tu aprobación, y que ninguna página muestra, se cierra a los 30 minutos. Al abrirla de nuevo, la conversación te sigue esperando.

### Panel de Git

- **Los fallos se informan:** Cuando «Insertar», «Extraer», «Fetch» o «Actualizar proyecto» fallan (por ejemplo, si no se alcanza el remoto), se muestra el error de git y el diálogo queda abierto en lugar de indicar éxito.
- **Más de 500 cambios:** Marcar una sección entera, o confirmar todo, ahora incluye los archivos que la lista no muestra, y el número y la casilla de la sección también los cuentan.
- **Archivos GBK y Big5:** En los archivos que no están en UTF-8 (como GBK o Big5) se puede confirmar solo una parte de los cambios.
- **Diferencias muy grandes:** Cuando la diferencia de un archivo de otro proyecto es demasiado grande, solo ese archivo dice que no se puede mostrar; el resto del panel sigue funcionando.
- **Mensaje del commit:** El mensaje que escribe la IA y el que trae «Deshacer commit» aparecen ahora en el cuadro de mensaje.
- **Registro y Apartados:** «Registro» y «Apartados» ya no vuelven arriba mientras un agente cambia archivos.
- **Cambiar de conversación:** Elegir otra conversación durante una operación ya no muestra el fallo o el diálogo del proyecto anterior en el nuevo.

### Chat y modelos

- **Modelos que piensan antes de seguir:** Algunos modelos escriben una primera línea y luego piensan en silencio un rato antes de seguir. Esa pausa contaba como una conexión perdida y la respuesta se cortaba siempre en el mismo sitio; ahora Breezell espera.

### Lo que hace la IA

- **Borrar archivos y escribir en bases de datos:** La IA ya no dice que te preguntará antes de borrar archivos o escribir en una base de datos. Con la aprobación automática, activada por defecto, se ejecutan al momento; los archivos locales van a la papelera.
- **Modo Analizar:** «Analizar» te responde directamente, y puede abrir páginas en el navegador integrado y ver capturas, sin hacer clic ni escribir en ellas.
- **Contenido demasiado largo:** La IA lee el resto o te dice qué parte no pudo leer.

### Plugins

- **Reglas por ajuste y modelo:** Las reglas de un plugin para la IA ahora pueden aplicarse solo mientras su ajuste está activado y solo para algunos modelos. El nuevo Ajuste de GPT del mercado funciona así: después de instalarlo, ábrelo en «Plugins» en la barra lateral de Box para que las respuestas de los modelos GPT suenen menos a IA.

### Interfaz

- **Menús desplegables en los ajustes:** Los menús desplegables de las páginas de «Ajustes de Breezell» usan la misma fuente que el resto, ya no una con serifas.

## 1.4.63 · Hot Update · 2026-11-20

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Las respuestas aparecen antes y con más fluidez:** la primera palabra aparece al instante, y una respuesta que llega en trozos grandes cada pocos segundos ahora fluye durante la espera en lugar de quedarse quieta y saltar de golpe.
- **Menos memoria con muchas ventanas:** con muchas ventanas abiertas, Breezell usa menos memoria.
- **Gemini 4 Neon:** ya está en las listas de modelos de Gemini y OpenRouter.

### Chat

- **La primera palabra al instante:** el primer texto de una respuesta y de su razonamiento se muestra en cuanto llega. Cuando una respuesta sigue más allá del límite de salida, la continuación también se muestra desde su primera palabra, no toda de golpe al terminar.
- **Respuestas que llegan en trozos:** algunos modelos envían la respuesta en trozos grandes cada pocos segundos. Antes el texto se quedaba quieto y luego saltaba; ahora fluye durante la espera.
- **Respuestas que mencionan una etiqueta think:** si una respuesta menciona una etiqueta think, el resto ya no desaparece como si fuera razonamiento.
- **Ediciones fallidas:** una edición o escritura fallida muestra solo "Edit attempted" y el nombre del archivo, sin ruta ni motivo detrás, y se integra en el grupo Codebase Explored en lugar de partirlo en dos.
- **Eliminar una conversación:** también borra sus mensajes de tu equipo. Antes se quedaban en el disco.
- **Mensajes de otros agentes en conversaciones largas:** cuando una conversación se alarga y su parte anterior se condensa, el agente ya no toma los mensajes del agente principal o de los subagentes por peticiones tuyas.

### Agent

- **Menos tokens:** cada solicitud en el modo Agent usa unos 1.000 tokens menos.
- **Archivos temporales en .tmp/:** los scripts, pruebas, capturas y páginas de comparación que el agente crea para sí mismo van a una carpeta .tmp/ en la raíz del proyecto (con un .gitignore, así que no se confirman) y se borran después de usarlos, en lugar de acumularse en la raíz del proyecto.
- **Comparar un cambio visual:** para mostrarte un cambio en pantalla, el agente arma una página de antes y después con capturas de la pantalla real y la abre en el navegador integrado; en la conversación aparece como una línea "Opened" en Codebase Explored.
- **Archivos de proyectos WSL:** el navegador integrado ahora abre archivos de un proyecto WSL en lugar de rechazarlos como si estuvieran fuera del espacio de trabajo.

### Modelos

- **Gemini 4 Neon:** añadido a Gemini y OpenRouter: un contexto de 1.048.576 tokens compartido por entrada, razonamiento y salida, hasta 65.536 tokens de salida por solicitud, $3 de entrada y $15 de salida por millón de tokens, entrada en caché a $0,15. El razonamiento siempre está activo, en low, medium o high (high por defecto). Google lo ofrece solo en planes de pago.
- **GPT 6.2 Astra Pro por lotes en OpenRouter:** la lista de OpenRouter añade openai/gpt-6.2-astra-pro:batch, a $4 de entrada y $20 de salida por millón de tokens.
- **Respuestas de API personalizadas:** con una dirección de API personalizada, algunos servicios responden en un formato distinto del pedido. Esas respuestas fallaban, se colgaban o perdían el razonamiento; ahora se muestran con normalidad, y un error a mitad de respuesta conserva el mensaje original del servicio.
- **Claude con otros nombres:** los modelos Claude usados a través de una API personalizada con nombres como opus-5-5 o sonnet5 se reconocen como Claude y muestran el resumen de su razonamiento.
- **Inicio de sesión:** el inicio de sesión con GitHub Copilot, Kimi Code, Grok, cuenta de Google (Gemini) y cuenta de DeepSeek se ha actualizado a las versiones actuales de estos servicios.

### Rendimiento

- **Menos memoria con muchas ventanas:** muchas ventanas abiertas usan menos memoria, y las ventanas inactivas que la página Agents abre en segundo plano se cierran solas. Mientras una conversación se transmite, otras ventanas pueden mostrar su hora, número de mensajes y uso con unos segundos de retraso.
- **Proyectos con muchos cambios sin confirmar:** en un proyecto con muchos cambios sin confirmar o varios repositorios, cada paso del agente supone menos trabajo para Git, y los cambios del agente siguen apareciendo al momento en el panel Git.

### Interfaz

- **Eliminar skills instaladas por otras herramientas:** las skills instaladas por otra herramienta (npx skills, por ejemplo) ahora se pueden eliminar en Rules & Skills & Memory. Un diálogo lista antes todas las ubicaciones y se borran todas las copias con ese nombre; un enlace se elimina como enlace, así que la carpeta a la que apunta se conserva.
- **Icono para abrir en el panel de skills:** el panel de skills del campo de chat tiene un icono para abrir junto a Mis Skills que abre la pestaña Skills de Rules & Skills & Memory, en el propio diálogo de la página Agents cuando el chat está allí.
- **La barra lateral de la página Agents:** con dos o más ventanas abiertas, la barra lateral de la página Agents a veces no se contraía; ahora siempre lo hace, y el orden de los agentes y los subagentes plegados son los mismos en todas las ventanas.
- **Menú del explorador:** se ha quitado "Breezell: CD to Folder in Terminal"; usa "Open in Integrated Terminal" en su lugar.

## 1.4.62 · Hot Update · 2026-11-18

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **GPT 6.2 en más proveedores:** el inicio de sesión con ChatGPT (Codex), OpenAI, Azure, GitHub Copilot, OpenRouter y AIHubMix ya pueden usar GPT 6.2 Sol y GPT 6.2 Astra.
- **Los subagentes trabajan sin interrupciones:** una vez dada la tarea, el agente principal solo vuelve a escribir a un subagente cuando tú se lo pides.

### Modelos

- **GPT 6.2 Sol y GPT 6.2 Astra:** ya están en las listas de modelos del inicio de sesión con ChatGPT (Codex), OpenAI, Azure, GitHub Copilot, OpenRouter y AIHubMix, y OpenRouter ofrece además versiones fijadas en modo Pro. Si un proveedor ya tiene 5 modelos activados, los nuevos empiezan desactivados: actívalos en Box ▸ Modelos.
- **Tamaño de contexto con el inicio de sesión de Codex:** GPT 6.2 Sol ofrece 272K, 500K o 1M, y GPT 6.2 Astra 272K o 1M.
- **Precio de GPT 6.2 Astra:** ahora muestra el precio publicado por OpenAI: $8 de entrada y $40 de salida por millón de tokens.
- **Ultrafast:** GPT 6.2 Sol y GPT 6.2 Astra admiten Ultrafast, a 3 veces el precio estándar hasta el 28 de febrero de 2027 y a 6 veces después; en Codex depende de tu plan. El menú de modelos también muestra ya el 6x correcto para GPT 6.1 Sol y GPT 6 Astra.

### Subagentes

- **El agente principal da la tarea al empezar:** explica la tarea al iniciar un subagente y no vuelve a escribirle por su cuenta. Para añadir algo, díselo al agente principal y él lo transmite; cuando respondes a una pregunta suya, la respuesta llega al subagente que la necesita. Puedes abrir la página de un subagente en cualquier momento para seguir su avance o hablarle directamente.
- **Mensajes que no se enviaron:** un mensaje del agente principal retenido así aparece en la conversación como "no se hizo", con el motivo en Details. No se trata como un error.
- **Las conversaciones largas conservan la tarea:** aunque una conversación sea muy larga, el subagente conserva toda su tarea, y la conversación principal sigue teniendo lo que pediste al principio después de recibir su informe.

## 1.4.6.1 · Hot Update · 2026-11-17

Una actualización en caliente para 1.4.6, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Nivel Auto:** los modelos propios de Breezell que lo ofrecen pueden usar «Precio más bajo primero» o «Más estable primero», y cuando hay mucha demanda Breezell lo reorganiza por sí solo y continúa.
- **Box sin proyecto:** con solo la página Agents abierta, «Revisión de código», «Super Memory», «Limpieza de datos» y más muestran los datos de cualquier proyecto.
- **La aprobación automática hace lo que configuras:** con «Aprobar terminal automáticamente» o «Aprobar ediciones automáticamente» activado, ni siquiera borrar una unidad o un proyecto entero pide confirmación.
- **Modelos nuevos:** Qwen4-Max ya publicado, Tencent Hy4 flash, Baidu ERNIE 5.5 Flash Preview y Ling 3.2 Flash gratis en OpenRouter.

### Modelos

- **Nivel Auto:** en el menú de modelos, los modelos propios de Breezell que lo ofrecen tienen «Auto», con «Precio más bajo primero» o «Más estable primero». Si hay mucha demanda, Breezell lo reorganiza por sí solo y continúa, sin nada que reenviar; «Más estable primero» puede costar algo más. El menú muestra el precio más bajo; se aplica el cargo real.
- **Un inicio lento ya no termina en error:** con los modelos propios de Breezell, una respuesta que tarda en empezar se espera hasta que llega, en lugar de terminar antes con un error.
- **Qwen4-Max publicado:** con tu propia clave, el Qwen4-Max ya publicado encabeza la lista de Qwen (contexto de 1 millón de tokens, entrada de imagen y vídeo), con la vista previa debajo; Qwen4 Plus, Qwen4 Flash y Qwen4 27B, que nunca se publicaron, salen de la lista.
- **Más modelos nuevos:** Tencent Hy4 flash (TokenHub y OpenRouter) y Baidu ERNIE 5.5 Flash Preview; OpenRouter añade también Ling 3.2 Flash (gratis) y Qwen4 Max.
- **Variantes gratis de OpenRouter:** los modelos de OpenRouter cuyo nombre termina en «:free» usan ahora la longitud máxima de salida correcta.

### Box

- **Ventanas sin proyecto:** en una ventana sin proyecto abierto (solo la página Agents, por ejemplo), «Revisión de código», «Super Memory», «Limpieza de datos», «Motor de contexto» y «Aciertos de caché» permiten elegir los datos de cualquier proyecto; en Opciones de funciones ▸ Permisos de herramientas, «Comandos siempre permitidos en este proyecto» muestra los comandos de cada proyecto, agrupados por proyecto.
- **Cambios de otros proyectos:** «Cambios por revisar en otros proyectos», en «Revisión de código», muestra lo que cada proyecto tiene pendiente de revisar. La conversación de otro proyecto aquí solo se puede ver: para aceptar o rechazar pasos sueltos, usa «Ir a su ventana»; «Aceptar todo» y «Rechazar todo» los hace la ventana de ese proyecto, para toda la conversación.
- **Biblioteca de memoria:** «Biblioteca de memoria», en «Super Memory», ofrece todos los proyectos con memorias, en cualquier ventana.

### Aprobaciones

- **La aprobación automática hace lo que configuras:** con «Aprobar terminal automáticamente» activado, se ejecuta cualquier comando de terminal, incluidos los que borran una unidad entera, una carpeta de nivel superior del sistema, la carpeta personal o el proyecto entero; con «Aprobar ediciones automáticamente» activado, también se ejecuta cualquier borrado de archivos. Para que se te pregunte antes, desactiva el interruptor en Box ▸ Opciones de funciones ▸ Permisos de herramientas.
- **Comandos siempre permitidos:** con «Aprobar terminal automáticamente» desactivado, un comando de «Comandos siempre permitidos en este proyecto» que sea arriesgado (un borrado amplio, por ejemplo) se sigue preguntando antes.

### Subagentes

- **Páginas de subagentes abiertas desde otra ventana:** los mensajes del agente principal se muestran ahora como del agente principal.

### Rendimiento y espacio en disco

- **Menos espacio en la unidad del sistema:** Breezell borra por sí solo las cachés que dejaron versiones anteriores y las descargas de complementos que se cortaron.
- **Comparación de memorias más ligera:** comparar memorias en segundo plano usa menos CPU.

## 1.4.6 · 2026-11-16

Esta es una nueva versión completa: descarga el instalador y vuelve a instalar. Incluye todo lo de las actualizaciones en caliente de la 1.4.51 a la 1.4.59. A continuación, los cambios desde la 1.4.59.

### Lo más destacado

- **Los subagentes terminan antes de que el trabajo continúe:** después de iniciar un subagente o enviarle un mensaje, el agente principal espera a que termine, con su informe y los archivos que cambió; los subagentes iniciados a la vez trabajan en paralelo.
- **Un subagente que detienes se queda detenido:** pulsa Detener en la página de un subagente o en su agente principal, y el agente principal ya no lo pone a trabajar de nuevo hasta que le escribas a él o al agente principal.
- **Muchas menos aprobaciones:** los comandos de terminal se aprueban automáticamente de forma predeterminada; un comando que borraría un disco entero, tu carpeta personal o todo el proyecto sigue preguntándote.
- **La finalización con Tab vuelve a funcionar:** las finalizaciones en línea (incluida la finalización con Tab de Breezell), que faltaban en la aplicación instalada desde la 1.4.5, se muestran de nuevo.
- **Ve una vista previa antes de cambiar una pantalla:** cuando quieres que una pantalla se vea mejor sin decir exactamente cómo, el agente crea una página de vista previa con el código real de tu proyecto, pone la pantalla actual y unas cuantas opciones lado a lado para que elijas, y cambia los archivos reales solo después de que elijas.
- **Nuevos modelos:** GPT 6.2 Sol, GPT 6.2 Astra y Gemini 4 Hydrogen.

### Subagentes

- **Esperar a los subagentes:** cuando el agente principal inicia un subagente o le envía un mensaje, por defecto espera a que el subagente termine y continúa con su informe y los archivos que cambió; los subagentes iniciados en la misma respuesta trabajan en paralelo. El agente principal también puede dejar a un subagente trabajando en segundo plano, y su informe llega más tarde.
- **La fila del subagente:** una vez iniciado, un subagente es una sola fila: la cuadrícula de la izquierda se mueve mientras trabaja y muestra el resultado cuando termina; su nombre abre su página; la línea de debajo sigue sus pasos y termina con un resumen en inglés como "Completed · 12 steps · 1m 32s · 2 files changed"; "Report" abre su informe.
- **Informes en la página del agente principal:** el informe de un subagente se muestra como el mismo tipo de fila, indicando cómo terminó, por ejemplo "Completed · 2 files changed", "Stopped by you" o "Failed".
- **Mensajes y cierres seguidos:** varios mensajes a subagentes, o varios subagentes cerrados, seguidos se muestran como una sola fila (por ejemplo "Messaged A, B ×5"); "Messages" muestra cada mensaje y su respuesta, y un nombre abre ese subagente.
- **Subagentes en segundo plano:** aparecen sobre el cuadro de mensaje del agente principal con el paso en el que está cada uno, un acceso a su página y una forma de detenerlo; varios se agrupan en una sola línea, que también indica cuando alguno espera aprobación.
- **Detener:** un subagente que detienes, en su página o en su agente principal, se queda detenido: su informe ya no lo pone a trabajar de nuevo hasta que le escribas a él o a su agente principal. Detener el agente principal también detiene a los subagentes que trabajan para él, incluidos los de segundo plano.
- **Un solo turno:** los informes de un subagente, y los mensajes que su agente principal le envía mientras trabaja, continúan el mismo turno en lugar de iniciar una sección nueva de la conversación.
- **La tarea del subagente:** la tarea al principio de la página de un subagente se pliega a unas pocas líneas y se puede abrir.
- **Solo el agente principal:** cuando un subagente intenta algo que solo puede hacer su agente principal, se le indica que ponga lo que tiene que decir en su informe, y la página del subagente muestra el motivo en lugar de un simple fallo.
- **Historial de conversaciones:** los subagentes aparecen bajo su agente principal, con un icono según su estado («Trabajando», «Esperando aprobación», «Inactivo», «Interrumpido», «Cerrado»); el botón de expandir del agente principal muestra cuántos subagentes tiene.

### Aprobaciones

- **Comandos de terminal aprobados automáticamente de forma predeterminada:** las instalaciones existentes se activan una vez; si después desactivas «Aprobar terminal automáticamente» en Box ▸ Opciones de funciones ▸ Permisos de herramientas, se queda desactivado. Un comando que borraría un disco entero, una carpeta de sistema de nivel superior, tu carpeta personal o todo el proyecto sigue preguntándote; borrar algo dentro de la carpeta temporal ya no pregunta.
- **Comandos siempre permitidos:** con «Aprobar terminal automáticamente» desactivado, elige "Always allow" en la confirmación de un comando y ese mismo comando se ejecuta directamente en este proyecto a partir de entonces. La lista está en Box ▸ Opciones de funciones ▸ Permisos de herramientas, en «Comandos siempre permitidos en este proyecto», donde puedes quitarlos. Un comando que podría borrar una carpeta entera sigue preguntando.
- **Aprobar ediciones automáticamente:** con «Aprobar ediciones automáticamente» activado, el agente escribe, borra y renombra archivos directamente, incluidas sus reglas, habilidades y configuración de MCP, git hooks, perfiles de shell y carpetas fuera del proyecto. Borrar un archivo pregunta solo donde también preguntaría la terminal, por ejemplo al borrar un disco entero o todo el proyecto.

### Agent

- **Una vista previa antes de cambiar una pantalla:** en el modo Agent, cuando quieres que una pantalla se vea distinta sin decir exactamente cómo, el agente primero crea una página de vista previa: la pantalla actual dibujada con los componentes y estilos de tu propio proyecto, junto a 2 o 3 opciones que cambian cada una una sola cosa, abierta en el navegador integrado. Cambia los archivos reales solo después de que elijas una, y borra los archivos de la vista previa. Cuando ya dijiste exactamente qué cambiar, simplemente lo cambia.
- **Breezell Interaction Design eliminado:** «Breezell Interaction Design» en Box ▸ Experimental ya no está, reemplazado por la vista previa descrita arriba. Las opciones que elegiste en conversaciones anteriores se quedan en esas conversaciones.
- **Aviso de espera:** «El modelo está tardando más en responder. Seguimos esperando» ahora aparece tras 30 segundos sin respuesta, en lugar de 15.

### Modo notas

- **Mensajes recientes conservados tras un contexto nuevo:** tras un contexto nuevo se conservan los mensajes más recientes, así que el modelo ya no olvida lo que acaba de hacer.
- **Cada sección de las notas se conserva:** objetivo, estado, decisiones, pendientes y archivos se conservan todos; cuando falta espacio, cada uno conserva sus elementos más recientes, en lugar de solo las dos primeras secciones.
- **Recordatorios solo cuando hacen falta:** se recuerda al modelo que actualice sus notas solo cuando se han quedado atrás, así que las notas ya no se llenan de pasos sin importancia.
- **Un traspaso más claro:** tras un contexto nuevo o una compactación, el traspaso enumera los archivos que se cambiaron y los que solo se leyeron.

### Modelos

- **GPT 6.2 Sol y GPT 6.2 Astra:** elígelos en la lista de modelos de Breezell, con esfuerzo de low a max.
- **Gemini 4 Hydrogen:** también disponible con tu propia clave de Google, con precio de $1.50 de entrada / $7.50 de salida por millón de tokens, esfuerzo low, medium o high, y high por defecto.
- **Precio de Max Plus:** "Max Plus" en el menú de modelos ahora muestra su precio, con la lista de precios completa al pasar el cursor, en lugar de "$$".
- **Precios escritos igual:** los precios del menú de modelos coinciden con Box ▸ Modelos, así que un mismo modelo ya no muestra $2.2 en un sitio y $2.17 en el otro.

### Cuenta

- **Cuentas de pago reconocidas:** una cuenta de pago ya no ve «Los proveedores personalizados requieren un plan de pago», sin necesidad de cerrar sesión y volver a entrar.
- **El inicio de sesión sigue siendo válido:** un inicio de sesión cuya vinculación del dispositivo no ha terminado sigue siendo válido en lugar de caducar al día siguiente.
- **Problemas de red con nombre:** cuando la conexión está bloqueada por la red o un proxy, Breezell dice que es un problema de red en lugar de pedirte que inicies sesión de nuevo.

### Correcciones

- **Finalizaciones en línea:** desde la 1.4.5 la aplicación instalada no mostraba el texto de finalización en línea (incluida la finalización con Tab de Breezell); se muestra de nuevo. Un editor que no se puede abrir muestra su error en lugar de una página en blanco.
- **Image Studio:** ya no se abre en blanco y sus descripciones emergentes se muestran de nuevo.

## 1.4.59 · Hot Update · 2026-11-14

Una actualización en caliente para 1.4.5, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Git al estilo de IntelliJ IDEA:** «Box», a la izquierda de la página Agents, ahora es «Git» y abre «Commit», «Registro» y «Apartados» en el centro de la página; el IDE tiene la misma pestaña «Git».
- **Confirma solo lo que quieres:** marca archivos, o usa «Mostrar fragmentos (commit de parte del archivo)» para marcar partes de un archivo; los archivos que cambian las conversaciones de IA se agrupan por conversación.
- **Terminales en la página Agents:** los terminales que abres en la página se abren a la derecha, en el proyecto de la conversación, y vuelven al panel en el IDE.
- **Las conversaciones de otros proyectos hacen más:** se envían los archivos y las imágenes adjuntos, las tarjetas de comando muestran la salida en directo, y funcionan los botones de las tarjetas, los mensajes en cola y los puntos de control.

### Git

- **Cómo abrirlo:** «Git» a la izquierda de la página Agents, con el número de archivos cambiados al lado; «Volver a la conversación» o `Esc` regresa. Muestra el proyecto de la conversación que estás viendo, también otros proyectos, incluidos los de WSL y SSH.
- **Commit:** marca los archivos o fragmentos que quieres confirmar; los grupos son «Agent · *título de la conversación*», «Cambios» y «Archivos sin control de versiones»; además hay «Modificar el último commit», «Historial de mensajes de commit», «Escribir el mensaje de commit con IA (a partir de los cambios marcados)», «Revisión con IA de los cambios marcados» y «Commit y push…».
- **Conflictos:** «Conflictos de fusión» lista los archivos en conflicto, con «Resolver…» y «Que la IA resuelva los conflictos», y luego «Continuar», «Omitir» o «Anular».
- **Registro:** el gráfico de ramas, con los filtros «Texto o hash», «Autor» y «Ruta»; con clic derecho en un commit: «Cherry-pick», «Revertir commit», «Deshacer commit», «Restablecer la rama actual aquí», «Editar mensaje del commit…», «Eliminar commit…» y «Rebase interactivo desde aquí…».
- **Apartados:** «Apartar cambios…» deja los cambios a un lado, para «Recuperar» o «Aplicar y conservar» más tarde.
- **Push:** «Push…» lista antes los commits, con «Enviar etiquetas» y «Push forzado (with lease)».
- **Ventana de ramas:** «Recientes», «Locales» y «Remotas», con «Añadir a favoritos»; checkout, comparar, fusionar, rebase, renombrar y eliminar, y «Smart Checkout» cuando un checkout sobrescribiría cambios locales.
- **Actualizar proyecto:** «Actualizar proyecto» hace fetch y pone al día la rama actual; los cambios locales se apartan mientras tanto y se recuperan.
- **IDE y teclas:** `Git: Commit…`, `Git: Show Log` y los demás comandos de la paleta de comandos abren la pestaña «Git»; `` Alt+` `` abre «Operaciones de Git»; busca `breezell.git` en Configuración para usar las teclas de Git de IntelliJ IDEA.

### Página Agents

- **Interruptor de páginas:** la barra de título ahora muestra «Box | Agents | IDE».
- **Lado derecho y terminales:** el lado derecho es el área del editor propia de la página, y los archivos que abres allí no se añaden a las pestañas del IDE; los terminales se abren a la derecha y vuelven al panel en el IDE; en la página, `Ctrl+Alt+B` abre y cierra el lado derecho.
- **Conversaciones de otros proyectos:** se envían archivos adjuntos, selecciones de código, imágenes y texto pegado; las tarjetas de comando tienen «A segundo plano» y «Detener»; los botones de las tarjetas de plan, equipo y otras actúan en ese proyecto; funcionan los mensajes en cola, el uso de contexto, «Compresión manual», «Revertir hasta este punto» y los puntos de control.
- **La lista:** al desplazarse, las entradas de arriba y su título quedan fijos y el nombre de un proyecto se queda arriba; la búsqueda también encuentra primeros mensajes, borradores y nombres de subagentes.
- **Guía para nuevos usuarios:** ahora empieza en la página Agents y te devuelve a la página en la que estabas.

### Interfaz y correcciones

- **Textos emergentes:** todos los textos emergentes de la interfaz de Breezell tienen el mismo aspecto, con los colores del tema; los divisores vuelven a iluminarse al pasar el puntero o arrastrar.
- **Tras dividir un grupo de proyectos:** enviar a sus conversaciones, iniciar un agente nuevo, «Abrir en el IDE» o «Continuar en su ventana» ya no muestra «Path does not exist»; un aviso explica el motivo y te devuelve tu mensaje.
- **Windows:** una ventana cerrada estando minimizada se reabre donde estaba y con su tamaño, maximizada si lo estaba.

Consulta [Git](/es/git) y [Página Agents](/es/agents-page) para las guías completas.

## 1.4.58 · Hot Update · 2026-11-13

Una actualización en caliente para 1.4.5, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en «Actualizaciones», al pie de la barra lateral de Box.

### Lo más destacado

- **Página Agents:** la barra de título tiene un nuevo interruptor «Agents | IDE | Box», y las conversaciones de todos tus proyectos están en una sola página, para leerlas y seguir con ellas sin cambiar de ventana.
- **Seguir con otros proyectos desde aquí:** enviar, aprobar, detener y conservar o deshacer cambios se hacen en ese proyecto; si no tiene ventana abierta, Breezell abre una en segundo plano.
- **La aprobación automática explica el motivo:** un comando que sigue pidiendo confirmación aunque la aprobación automática esté activada ahora explica por qué bajo su tarjeta, y los borrados habituales de archivos por nombre ya no preguntan.
- **Las notas de trabajo ya no se atascan:** cuando las notas no tienen nada nuevo, la IA ya no falla una y otra vez hasta que se la detiene.

### Página Agents

- **Interruptor y arranque:** el interruptor «Agents | IDE | Box» de la barra de título cambia entre las tres páginas. Las ventanas nuevas se abren en la página Agents; después, cada ventana vuelve a abrirse en la página en la que estaba al cerrarse. Si prefieres no empezar ahí, desactívalo en «Configuración».
- **Lista de proyectos:** la lista «Agentes» de la izquierda muestra primero el proyecto de esta ventana, luego los demás proyectos con conversaciones y los que hayas añadido, del más reciente al más antiguo. «Agrupar por» ofrece «Proyecto», «Tiempo» y «Estado», y el buscador de arriba encuentra conversaciones.
- **Añadir proyectos:** el botón de carpeta junto a «Agentes» añade carpetas (de este equipo, de WSL o del entorno remoto al que está conectada la ventana). El «+» junto a cada proyecto inicia allí un agente nuevo; con clic derecho en un proyecto verás «Nuevo agente en» ese proyecto, «Abrir en el IDE» y «Quitar de la barra lateral».
- **Conversaciones de otros proyectos:** continúalas aquí mismo: enviar, editar un mensaje, aprobar, detener y conservar o deshacer cambios se hacen en ese proyecto, y la página se actualiza en directo. Si ese proyecto no tiene ventana abierta, Breezell abre una en segundo plano sin mostrarla y la cierra cuando lleva un tiempo inactiva. Para ver esa ventana, haz clic derecho en el proyecto y elige «Abrir en el IDE».
- **Subagentes:** aparecen bajo la conversación que los inició, con «Ocultar subagentes» y «Mostrar subagentes»; al hacer clic en uno, se abre en una pestaña a la derecha.
- **Menú de la conversación:** «Abrir a la derecha», «Referenciar conversación», «Renombrar», «Anclar arriba», «Añadir a favoritos», «Exportar chat» y «Eliminar». Las conversaciones de otros proyectos tienen además «Continuar en su ventana»; renombrarlas, anclarlas, añadirlas a favoritos y eliminarlas se hace en ese proyecto.
- **Parte derecha y anchos:** la parte derecha es el área del editor: archivos, pestañas de chat y el navegador integrado, uno junto a otro; arrastra una conversación de la lista hacia la derecha para verla junto a las demás. La lista y la parte derecha se redimensionan arrastrando su borde; con doble clic en el borde de la lista vuelve al ancho predeterminado.
- **Barra de cuenta:** el pie de la lista muestra tu imagen, nombre, plan y saldo. El engranaje abre «Configuración»; el menú «⋯» tiene «Gestionar plan», «Actualizaciones», «Enviar comentarios» y «Cerrar sesión».
- **Enlaces a archivos:** en las conversaciones de otros proyectos, los enlaces a archivos de las respuestas se buscan en ese proyecto y se abren en la línea correcta.
- **Espacios de trabajo de varios proyectos:** las conversaciones traídas de un proyecto miembro muestran ese proyecto como una pequeña etiqueta de color en lugar de «[nombre del proyecto]» en el título, y el nombre del espacio de trabajo enumera sus proyectos, para distinguir dos espacios con el mismo nombre.

### Aprobación automática

- **Explica el motivo:** un comando o cambio que sigue necesitando tu confirmación aunque la aprobación automática esté activada ahora explica el motivo bajo su tarjeta: por ejemplo, puede borrar una carpeta entera, no se puede saber de antemano qué borra, o modifica las reglas, habilidades, memorias o ajustes de MCP de la IA.
- **Pregunta menos:** un comando find que borra solo archivos con un nombre dado (por ejemplo `find . -name "*.pyc" -delete`) y un comando que primero va a `cd ~/proyecto` y luego borra una carpeta dentro ya no piden confirmación. Los comandos que borran una carpeta entera, o cuyo destino no se puede leer, siguen preguntando antes.

### Notas de trabajo

- **Ya no se atascan:** cuando las notas de trabajo no tienen nada nuevo, la IA ya no muestra «Working notes attempted» una y otra vez hasta que se la detiene; la tarjeta muestra «Working notes unchanged» y la IA sigue con la tarea.

Consulta [Página Agents](/es/agents-page) para ver la guía completa.

## 1.4.57 · Hot Update · 2026-11-11

Una actualización en caliente para 1.4.5, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en "Actualizaciones", al pie de la barra lateral de Box.

### Lo más destacado

- **Los subagentes conservan el modo de su chat principal:** Un subagente iniciado en Entanglement trabaja en Entanglement, uno iniciado en Agent trabaja en Agent, y el selector de modo de su página está bloqueado en lugar de cambiar el chat principal.
- **Las preguntas se hacen en el chat principal:** Las decisiones que te necesitan las pregunta el agente principal en el chat principal; un subagente ya no sigue intentando preguntar.
- **Aviso de aprobación:** Mientras un subagente espera tu aprobación, el chat principal te lo indica sobre su cuadro de mensaje; «Abrir» te lleva a su página.
- **Los complementos pueden trabajar con subagentes:** Listar y iniciar subagentes, enviarles mensajes y cerrarlos.

### Subagentes

- **El modo en que empezó:** Un subagente ahora trabaja en el modo que tenía su chat principal cuando lo inició: uno iniciado en Entanglement trabaja en Entanglement, con su propio Panel de Entanglement; uno iniciado en Agent trabaja en Agent. El modo de complemento elegido entonces también se mantiene. Cambiar el chat principal más tarde ya no modifica a un subagente que ya está trabajando.
- **Un selector de modo bloqueado:** El selector de modo de la página de un subagente muestra su propio modo y bloquea los demás; al elegir otro aparece "Un subagente conserva el modo que tenía el chat principal cuando empezó y no se puede cambiar. Para cambiar el modo, vuelve al chat principal." Antes, cambiar el selector en la página de un subagente cambiaba el chat principal.
- **La página sigue el modo del subagente:** Todo lo que hay en la página de un subagente sigue el modo del propio subagente: el Panel de Entanglement del chat principal y las separaciones que marcan el cambio de modo ya no se ven allí.
- **Las preguntas pasan por el chat principal:** El agente principal pregunta con una tarjeta de pregunta antes de iniciar un subagente. Un subagente que necesita tu decisión a mitad de camino pone la pregunta en su informe, de modo que el agente principal te la hace en el chat principal y le transmite tu respuesta. Antes, un subagente seguía intentando preguntar hasta que se le detenía, y el agente principal te enviaba a la página del subagente, donde no había ninguna pregunta que responder.
- **Aviso de aprobación:** Mientras un subagente espera tu aprobación, el chat principal muestra "El subagente «nombre» espera tu aprobación" sobre su cuadro de mensaje; «Abrir» te lleva a su página para aprobar.

### Complementos

- **Trabajar con subagentes:** Los complementos pueden listar los subagentes de una conversación, iniciar uno, enviarle un mensaje y cerrarlo. Lo que envía un complemento aparece en la página del subagente como "El plugin «nombre»", nunca como tú ni como el agente principal.
- **Se avisa al chat principal:** Cuando un complemento inicia o cierra un subagente, aparece una tarjeta en el chat principal y se avisa al agente principal; este deja el cierre del subagente de un complemento en manos de ese complemento.
- **Límites:** Un complemento no puede volver a poner en marcha un subagente cerrado ni cambiar el modo de un subagente.
- **Abrir conversaciones:** Cuando un complemento pide abrir una conversación que no está en pantalla, ahora se abre; un subagente se abre en su propia pestaña.

Los autores de complementos pueden ver cómo usarlo en «Subagentes», en la página [Complementos](/es/plugins).

## 1.4.56 · Hot Update · 2026-11-11

Una actualización en caliente para 1.4.5, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en "Actualizaciones", al pie de la barra lateral de Box.

### Lo más destacado

- **Los subagentes son conversaciones propias:** En Agent y Entanglement, el trabajo que el agente principal entrega a un subagente aparece bajo el chat principal en el historial. Ábrelo para verlo trabajar en el área del editor y escribe para corregirlo; el agente principal ya no espera, y cada subagente informa al terminar.
- **Modelo del subagente:** Los subagentes siguen el modelo del chat; un modelo que pidas se busca solo en la pasarela actual, y eliges tú cuando no está.
- **Razonar ya no se come la respuesta:** Cada modelo recibe el máximo de salida que permite su proveedor, así que un razonamiento largo ya no deja la respuesta vacía.
- **Correcciones:** Aprobaciones de Computer Use sin nada que pulsar, "Breezell could not load its prompts" en el primer chat tras una actualización y "This chat failed to load" en las pestañas de chat tras reiniciar.

### Subagentes

- **Una conversación propia:** En Agent y Entanglement, el trabajo que el agente principal entrega a un subagente ahora es una conversación aparte. Lleva la etiqueta «Subagente» en el historial y cuelga de su chat principal («Contraer subagentes» / «Expandir subagentes»). Un subagente que trabaja tiene una línea discontinua a la izquierda; el que no trabaja se ve atenuado.
- **Se abre en el área del editor:** Al pulsar un subagente, su conversación se abre en el área del editor y la barra lateral pasa al chat principal. Arriba de la página se ve su estado (Trabajando, Esperando aprobación, Inactivo, Interrumpido, Cerrado), con «Volver al chat principal», «Detener» y «Cerrar subagente».
- **Corrígelo directamente:** La página de un subagente tiene su propio cuadro de mensaje. Lo que escribes le llega tras su paso actual, o enseguida con «Enviar ahora».
- **Qué puede hacer:** Leer, editar y ejecutar comandos con las mismas herramientas que el agente principal (salvo Computer Use), desde la carpeta de enfoque del chat principal. En un grupo de proyectos sabe qué hace la IA de las otras ventanas del grupo, como el agente principal, y con «Compartir conversaciones» activado puede leer las conversaciones del grupo.
- **El agente principal no espera:** Puedes seguir hablando con el agente principal mientras los subagentes trabajan. Cada vez que un subagente termina una parte del trabajo, informa; un agente principal libre continúa por sí solo, y uno ocupado ve el informe en su siguiente paso. El chat principal muestra tarjetas como "El subagente «nombre» terminó su trabajo", con «Abrir» y «Ver informe».
- **Escribir, leer y cerrar:** El agente principal puede escribir a un subagente, leer su conversación o cerrarlo. Cuando pulsas tú «Cerrar subagente», se le avisa al agente principal. Un subagente cerrado se detiene, y su conversación sigue en el historial.
- **Cuántos y borrado:** Hasta 5 subagentes de un mismo chat principal trabajan a la vez. Borrar el chat principal borra sus subagentes; Detener en el chat principal no los detiene.
- **Retirar un mensaje:** Retirar un mensaje del chat principal retira también los subagentes iniciados después: se detienen y cierran, y sus cambios en archivos se deshacen. La confirmación los lista, p. ej. "Subagente «nombre» (2 archivos)".
- **Cambios y revisión:** Los archivos que cambia un subagente aparecen en la barra de cambios del chat principal, con «Descartar todo» y «Conservar todo», y pasan por Cross-Check. «Revisar» en la página de un subagente muestra los cambios de ese subagente.
- **Modo Teams:** Sin cambios.

### Modelo del subagente

En Box ▸ Opciones de funciones ▸ Modelos ▸ Modelos dedicados ▸ Modelo del subagente, la elección de modelo aparte ahora es un interruptor.

- **Activado (por defecto):** Los subagentes usan el modelo actual del chat. Cuando pides un modelo concreto, se busca solo en la pasarela actual; si no está allí o coinciden varios, una tarjeta "Elige un modelo para el subagente «nombre»" te pide elegir uno, y luego «Iniciar» (o «No iniciar»). Un modelo que elegiste se reutiliza en el mismo chat.
- **Desactivado:** Cada subagente nuevo espera a que elijas su modelo.

### Chat

- **Razonar ya no se come la respuesta:** El razonamiento y la respuesta comparten un límite de salida. Muchos modelos recibían cerca de la mitad de lo que permiten, así que un razonamiento largo lo agotaba y la respuesta llegaba vacía. Ahora cada modelo recibe el máximo de salida que permite su proveedor, por ejemplo Claude, DeepSeek, GLM, Grok, Qwen, Doubao y Kimi.
  - Tras una respuesta cortada, la siguiente solicitud deja más espacio.
  - Cuando un proveedor rechaza el tamaño, la solicitud se reenvía con el tamaño que acepta.
  - Cuando un saldo de OpenRouter solo cubre una respuesta más corta, la solicitud se reenvía con esa longitud en lugar de fallar.
- **Botones de aprobación de Computer Use:** Los clics, la escritura, las teclas, los arrastres y la apertura de apps que esperan tu aprobación vuelven a mostrar "Apply" y "Reject". En 1.4.55 solo mostraban "(Awaiting user permission...)" sin nada que pulsar, y el turno quedaba atascado.
- **Corregido:**
  - Con tus propias claves de API, el primer chat tras una actualización podía fallar con "Breezell could not load its prompts".
  - «Descartar todo» en el chat principal dejaba en disco un archivo creado por un subagente que llevaba un rato terminado, mientras la barra de cambios se vaciaba. Los miembros de Teams tenían el mismo problema tras acabar su equipo; también está corregido.

### Editor

- **Las pestañas de chat se cargan al instante:** Al volver a iniciar Breezell, los chats abiertos en pestañas del editor (también las páginas de subagentes) se cargan directamente, en vez de mostrar "This chat failed to load" y "Retry".
- **Las pestañas de chat siguen delante:** Con «Abrir archivo automáticamente al editar» activado, un archivo que edita la IA ya no se abre sobre la pestaña de chat que estás leyendo.
- **Corregido:** En una ventana WSL o remota, un archivo creado por la IA después de pulsar «Descartar todo» no aparecía en la barra de cambios.

## 1.4.55 · Hot Update · 2026-11-11

Una actualización en caliente para 1.4.5, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en "Actualizaciones", al pie de la barra lateral de Box.

### Lo más destacado

- **Guía para nuevos usuarios:** Los usuarios nuevos que aún no han conectado su propia API ven una breve guía: Box, los modelos oficiales, dónde conectar tu propia clave o un relay, y el menú para cambiar de modelo. Para verla otra vez, abre «Guía para nuevos usuarios» en el menú Help.
- **Forma de trabajar:** Breezell lee tus propios mensajes para saber cómo prefieres que trabaje (preguntar menos, confirmar antes de cambiar archivos, respuestas más breves), pero no cambia nada hasta que dices que sí.
- **Más modelos:** Compatibilidad con Claude Fable 5.2 y Claude Mythos 5.2 (incluido Fast), modelos nuevos en OpenRouter y en Meta, la opción «Plan» en Qwen y generación de imágenes con Seedream 5.5.
- **Varias claves y direcciones para un mismo proveedor compatible con OpenAI,** con la lista de modelos siguiendo la clave elegida.
- **Grupos de proyectos:** Una cápsula sobre el cuadro de mensaje, cuatro permisos de la IA y conversaciones compartidas dentro del grupo. Consulta [Grupo del proyecto y memorias compartidas](/es/project-group).
- **Menos reintentos inútiles en el chat:** Si un modelo gasta todo su límite de salida pensando, se le pide una vez que piense brevemente y después se detiene con una sugerencia, en lugar de tres reintentos cobrados. Las llamadas a herramientas que algunos modelos escriben como texto ahora se ejecutan.
- **Pregunta antes de cambios arriesgados:** Aunque tengas activado «Aprobar ediciones automáticamente», Breezell pregunta antes de tocar la configuración de MCP, los git hooks, los perfiles de shell, los archivos de credenciales y similares. Las páginas del navegador de Breezell y Computer Use también preguntan antes de usar la cámara, el micrófono, la pantalla o el escritorio.
- **Correcciones del editor:** La barra «N files changed · Next» ya no se atasca, abrir un archivo largo con muchos cambios de la IA ya no congela la ventana, y la memoria deja de crecer en sesiones largas.

### Guía para nuevos usuarios

- **Quién la ve:** Los usuarios nuevos que aún no han conectado su propia API ven una breve guía hecha de globos que se recorren con «Siguiente». No aparece sola para quien ya usa su propia API.
- **Qué señala:** Box, «Modelos oficiales (Breezell)», el lugar donde conectas tu propia clave de API o un relay, y el menú para cambiar de modelo bajo el cuadro de mensaje. Puedes pulsar «Omitir» cuando quieras.
- **Verla otra vez:** Abre «Guía para nuevos usuarios» en el menú Help.

### Forma de trabajar

- **Se te pregunta antes de cada cambio:** Breezell lee tus propios mensajes para saber cómo prefieres que trabaje, por ejemplo «preguntar menos», «confirmar contigo antes de cambiar archivos o ejecutar comandos» o «respuestas más breves». Antes de cada cambio te pregunta: «Sí», «Dejarlo así» o «No volver a preguntar». Si no respondes, no cambia nada.
- **La tarjeta «Forma de trabajar»:** En Box ▸ Super Memory ▸ Presupuesto y mantenimiento, la tarjeta muestra la preferencia actual. «Leer ahora» vuelve a leer tus mensajes recientes y «Borrar» elimina lo aprendido.
- **Privacidad:** Solo se leen tus propios mensajes y el resultado se queda en este equipo.

### Modelos

- **Claude Fable 5.2 y Claude Mythos 5.2:** Ambos son compatibles, incluido Fast.
- **OpenRouter y Meta:** OpenRouter añade Nex N2.6, Inkling 2 Small (gratis) y Muse Ember; Meta añade Muse Ember 1.0.
- **«Plan» de Qwen:** Puedes elegir «DashScope» (pago por uso) o «Token Plan» (suscripción).
- **Generación de imágenes con Seedream 5.5:** En Box y en Image Studio ofrece 1K, 1.5K y 2K, fondo transparente (se entrega como PNG) y hasta 10 imágenes de referencia.
- **Conexiones de inicio de sesión:** Se actualizó la conexión de Gemini (inicio de sesión con Google) y de Kimi Code para ajustarla a sus últimas versiones.

### Box ▸ Modelos (compatibles con OpenAI)

- **Varias claves y direcciones:** Un proveedor compatible puede guardar varias claves («Añadir clave») y varias direcciones de solicitud («Añadir dirección», con «Medir velocidad»). La lista de modelos sigue a la clave elegida y cada modelo se envía con la clave a la que pertenece.
- **Modelos que el servicio ya no ofrece:** Se quitan de la lista y se te avisa, con la opción de «Deshacer»; si no hay certeza, primero se te pregunta y puedes elegir «Conservar».
- **Añadir un modelo por su ID:** Escribe un ID de modelo directamente en el cuadro de búsqueda para añadirlo.

### Grupos de proyectos

Todo sobre la función en [Grupo del proyecto y memorias compartidas](/es/project-group).

- **La cápsula sobre el cuadro de mensaje:** Muestra el grupo, cuántos proyectos tiene, qué permisos están activos y qué está haciendo la IA de las demás ventanas del grupo (inactiva, trabajando o esperándote). Qué archivo o comando está tratando solo se ve con «Compartir conversaciones» activado. Al desplegarla ves el estado y el modelo de cada miembro y puedes «Ir a la ventana», ver sus conversaciones, «Entregar…» una tarea, cambiar permisos o abrir la «Página del grupo».
- **Cuatro permisos de la IA:** Los «Permisos de la IA» de la página del grupo son ahora cuatro interruptores: «Leer archivos», «Cambiar archivos», «Compartir memorias» y «Compartir conversaciones». «Cambiar archivos» sustituye a «Permitir que la IA cambie los proyectos del grupo».
- **Conversaciones compartidas:** Con «Compartir conversaciones» activado, la IA de cada ventana del grupo lee las conversaciones de las demás. «Ver» abre una pestaña de solo lectura en el área del editor, que al cerrarse ya no pregunta si guardar; «Adjuntar a mi próximo mensaje» pone una etiqueta en el cuadro de mensaje.
- **Un grupo creado a mitad de un turno:** Ese turno lo conoce y se te avisa de que las respuestas anteriores no lo usaron.
- **Con «Acceso a archivos externos» desactivado:** Los proyectos del grupo a los que llega esta ventana siguen siendo legibles.
- **Corregido:**
  - Al preguntar por otro proyecto del grupo, la IA buscaba en este proyecto y respondía que no había resultados.
  - Tras unir los proyectos en una sola ventana, a la IA se le decía que el proyecto ya no estaba en el grupo.
  - Un cambio en un proyecto del grupo situado en otro entorno (por ejemplo, WSL) se ejecutaba antes de tu aprobación y sin posibilidad de deshacerlo. Ahora ese proyecto solo se lee y se busca en él, y el cambio se ofrece a su ventana.
  - Sin «Cambiar archivos», la IA aún podía cambiar proyectos del grupo mediante rutas completas.
  - Las conversaciones dentro de un grupo de proyectos no tenían título.
- **Cross-Check:** Los archivos que la IA cambia a través de la ventana de un proyecto del grupo también pasan por Cross-Check.

### Chat

- **Una respuesta cortada mientras piensa:** Si un modelo gasta todo su límite de salida pensando y no escribe respuesta, se le pide una vez que piense más brevemente y lo intente de nuevo; si tampoco funciona, se detiene y te sugiere bajar la «Intensidad de razonamiento» o usar un modelo con mayor límite de salida. Antes se reenviaba tres veces, cobrando cada una, y terminaba con «the model returned an empty reply 3 times in a row».
- **Llamadas a herramientas escritas como texto:** Las llamadas a herramientas que algunos modelos escriben como texto (Qwen3-Coder, GLM a través de un relay) ahora se ejecutan, en lugar de tratarse como una respuesta vacía que detenía todo.
- **Soltar archivos en una pestaña de chat:** En un chat abierto en una pestaña del editor, los archivos o carpetas que sueltes en el cuadro de mensaje se adjuntan en vez de abrirse como pestaña o ventana.
- **Bloques de código:** Un bloque de código es ahora una sola tarjeta: el nombre del archivo, las líneas y los botones van en su encabezado, y los nombres demasiado largos se recortan.
- **Después de Detener:** Tras pulsar Detener ya no aparece ninguna solicitud de aprobación; si la conexión se queda en silencio, la respuesta se muestra como interrumpida y no como terminada.
- **Respuestas más fluidas:** Las respuestas de algunos relays se muestran palabra por palabra en lugar de aparecer enteras de golpe; la ventana ya no se ralentiza cuando la IA escribe mucho; los PDF adjuntos no se vuelven a subir en cada turno.
- **Gemini:** Gemini nativo recibe las imágenes, los PDF y las capturas de herramientas adjuntos.
- **Herramientas mencionadas al pensar:** Una herramienta que el modelo solo menciona mientras piensa no se ejecuta.
- **Corregido:**
  - Claude podía rechazar una solicitud después de editar la conversación.
  - Con algunos modelos se perdían los resultados de los turnos anteriores cuando llamaban a herramientas seguidas.

### Editor

- **Barra «N files changed · Next»:** Ya no se queda atascada, no va y viene ni se salta archivos; «Next» sigue desde el archivo que muestra la barra y, tras quedarse con uno, pasa al siguiente.
- **Archivos largos:** Abrir un archivo muy largo con muchos cambios de la IA ya no congela la ventana varios segundos.
- **Memoria:** Se corrigió, en varios puntos, un aumento de memoria que crecía durante sesiones largas.
- **Carpeta de enfoque:** La etiqueta de la carpeta de enfoque ya no tapa la barra de comandos en ejecución.
- **Carpetas de enfoque de WSL y SSH:** En Windows, con una carpeta de WSL o SSH como «Carpeta de enfoque», todos los comandos de la IA fallaban al instante. Ahora se ejecutan.

### Seguridad

- **Cambios que siguen preguntando:** Aunque tengas activado «Aprobar ediciones automáticamente», se te pregunta antes de cambiar la configuración de MCP, los git hooks, las tareas de ejecución automática, los perfiles de shell, las reglas, las skills y los archivos de credenciales, y antes de borrar la carpeta del espacio de trabajo o una carpeta entera fuera de él.
- **Servidores MCP del proyecto y carpetas no confiables:** El servidor MCP de un proyecto solo arranca cuando permites su comando; si el comando cambia, se vuelve a preguntar. Las carpetas no confiables no cargan reglas, skills ni servidores MCP del proyecto.
- **Páginas del navegador de Breezell:** Una página pregunta antes de usar la cámara, el micrófono, la ubicación, la grabación de pantalla, el portapapeles o dispositivos conectados. Los valores de las cookies HttpOnly no se muestran a la IA.
- **Computer Use:** Los clics, la escritura y la apertura de apps preguntan primero, salvo que esté activado «Aprobar automáticamente acciones de escritorio» (Box ▸ Opciones de funciones ▸ Permisos de herramientas).
- **Memoria:** Las claves y contraseñas se quitan del texto antes de guardarlo como memoria; los archivos de memoria con saltos de línea de Windows ya no pierden entradas.
- **Eliminar e importar:** Antes de eliminar una skill se pide confirmación; al eliminar una conversación solo se borran los archivos que Breezell guardó para ella; al importar una copia de seguridad, las conversaciones no válidas o vacías se omiten y se te avisa.

### Plugins

- **Al desinstalar:** Al desinstalar un plugin, se cierran también sus ventanas.
- **Ventanas flotantes:** Con Breezell minimizado, la ventana flotante de un plugin sobre otras aplicaciones (por ejemplo, «Isla de actividad») aparecía mal colocada. Corregido.
- **Comandos de barra:** El comando de barra de un plugin no se envía mientras el plugin no acepta mensajes, y se te indica que mires «Plugins ▸ Instalados».

## 1.4.54 · Hot Update · 2026-11-09

Una actualización en caliente para 1.4.5, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en "Actualizaciones", al pie de la barra lateral de Box.

### Grupos de proyectos

- **Agrupar desde la conversación:** Cuando mencionas otro proyecto abierto en una conversación (su nombre, una ruta, un archivo, una ruta de API o un puerto que sirve), aparece «¿Poner estos proyectos en un grupo?» sobre el cuadro de mensaje, con ese proyecto ya marcado. Pulsa «Agrupar» o «Agrupar y unir en una ventana», o elige «Ahora no» o «No volver a preguntar por estos». Nada cambia hasta que pulses un botón, y la IA responde como siempre.
- **La página del grupo:** «Grupo del proyecto y memorias compartidas» ahora se abre como una pestaña en el área del editor, con el botón junto a «Actual» y «Todos» encima del Explorador. Si moviste la vista Folders fuera del Explorador, el mismo botón está en su barra de título, y también está en la paleta de comandos.
- **Dónde está cada miembro:** La pestaña muestra en qué entorno está cada miembro (Windows, WSL, SSH) y si su ventana está abierta, cerrada pero con sus archivos accesibles desde aquí, o cerrada. Los miembros cerrados tienen un botón «Abrir».
- **Añadir proyectos:** «Añadir ventanas abiertas» y «Añadir carpetas al grupo…» incorporan proyectos; no hace falta tener abierta la ventana de la carpeta.
- **Gestionar el grupo:** Cambia el nombre del grupo, «Salir del grupo» o «Disolver grupo» (púlsalo dos veces). Sin grupo, crea uno aquí o únete a otro.

### Trabajar con los proyectos del grupo

- **Leer los proyectos del grupo:** La IA sabe qué proyectos hay en el grupo y puede leer sus archivos cuando hablas de ellos. Un proyecto en otro entorno (por ejemplo, un proyecto de WSL desde una ventana de Windows) se puede leer mientras su ventana está abierta; si no lo está, se te ofrece abrirlo.
- **Cambiar los proyectos del grupo:** Con «Permitir que la IA cambie los proyectos del grupo» activado, también puede cambiar sus archivos y ejecutar comandos en sus carpetas. Desactivado por defecto.
- **Conversaciones compartidas:** Con «Compartir conversaciones» activado, «Conversaciones de los proyectos del grupo…» te deja «Ver» la conversación de otro proyecto, «Continuar aquí» o «Adjuntar a mi próximo mensaje»; «Entregar a un proyecto del grupo…» encarga una tarea a la ventana de otro proyecto y te avisa cuando termina.
- **Una sola ventana:** «Unir en una ventana» abre los proyectos del grupo como una ventana con varias carpetas, incluidos proyectos de Windows y de WSL juntos. Sus ventanas se cierran y sus conversaciones se copian, cada título marcado con su proyecto. «Separar en ventanas» los vuelve a separar.

### Chat

- **Pestañas de chat junto a las de código:** Las pestañas de chat pueden estar en la misma fila que las de código: una conversación arrastrada desde el historial a la fila de pestañas de archivos, «Abrir en una pestaña del editor» y el botón «New Chat» de una pestaña de chat se quedan donde las pones y ya no se mueven a otra columna.
- **Historial de conversaciones corregido:** Si un proyecto se había abierto en un espacio de trabajo con varias carpetas, al abrirlo por sí solo sus conversaciones aparecían con su primera línea como título y la hora de apertura como fecha de todas. Ahora cada proyecto conserva los títulos y las fechas de sus conversaciones.

### WSL

- **Ventana vacía de WSL corregida:** Un proyecto de WSL abierto desde un acceso directo a veces mostraba una ventana vacía (un Explorador vacío y «No source control providers registered» en Control de código fuente). Ahora se conecta y muestra el proyecto.

## 1.4.53 · Hot Update · 2026-11-08

Una actualización en caliente para 1.4.5, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en "Actualizaciones", al pie de la barra lateral de Box.

### Barra de título

- **Vuelve el cuadro de búsqueda:** el centro de la barra de título vuelve a tener el cuadro de búsqueda de antes de 1.4.52, y un clic abre la búsqueda. La campana de notificaciones y el botón de actualización vuelven a estar a su lado, y el progreso de la actualización (búsqueda, descarga, instalación) vuelve a mostrarse en el botón de actualización. Al ejecutar como administrador, el nombre del espacio de trabajo vuelve a ir seguido de un texto que lo indica.
- **La cápsula pasa a ser el plugin "Isla de actividad":** la cápsula adaptable de 1.4.52 ya no viene integrada en Breezell; ahora es "Isla de actividad", un plugin de código abierto del mercado de plugins. Quien quiera usarla puede instalarlo; sin él, la barra de título se ve como siempre.

### Plugin Isla de actividad

- **Instalación:** busca "Isla de actividad" en Box ▸ Plugins ▸ Mercado. Necesita Breezell 1.4.53 o posterior; las versiones anteriores no lo instalan.
- **En la barra de título:** normalmente muestra el nombre del espacio de trabajo, y un clic abre la búsqueda. Mientras la IA trabaja, la cápsula se ensancha y muestra:
  - el paso actual, por ejemplo "Pensando", "Editando app.ts" o "Ejecutando un comando";
  - el icono del modelo que trabaja y cuánto tiempo lleva;
  - "Esperando tu respuesta", "Listo" o "Algo salió mal", con "Ver" para abrir ese chat;
  - el progreso de las tareas de compilación o pruebas; si una falla, "Ver" abre su terminal.
- **Al salir de Breezell:** si cambias a otra aplicación o minimizas Breezell, la cápsula vuela desde la barra de título hasta la parte superior de la pantalla y flota sobre todas las aplicaciones; cuando no pasa nada, muestra "Todo en calma". Al volver a Breezell, regresa volando a la barra de título.
- **Abrir el panel:** haz clic en la cápsula que flota arriba y se despliega en un panel:
  - cuántos chats están en marcha o esperan tu respuesta, qué hace cada uno y cuánto lleva;
  - si le permites "Leer tus conversaciones", también las últimas frases de cada respuesta;
  - un clic en un chat te lleva directamente a él; "Volver al editor" te devuelve a Breezell;
  - un clic fuera del panel o Esc lo cierra.
- **Varias ventanas de Breezell:** en la parte superior de la pantalla hay una sola isla, que reúne todas las ventanas y pone primero lo que más necesita tu atención. El panel se agrupa por ventanas; "Ir" te lleva a esa ventana.
- **Permisos:** flotar sobre otras aplicaciones y leer tus conversaciones se te piden solo la primera vez que hacen falta. Si no permites que flote, la isla se queda en la barra de título; si no permites que lea tus conversaciones, el panel muestra solo lo que está haciendo la IA en cada ventana.
- **Sistemas:** puede flotar en Windows, en macOS (también sobre aplicaciones a pantalla completa) y en las sesiones X11 de Linux. En una sesión de Wayland en Linux, la isla se queda en la barra de título, y la primera vez te lo indica.
- **Ajustes:** en Opciones de funciones ▸ Plugins, bajo "Isla de actividad", puedes desactivar "Hacer flotar la isla en la parte superior de la pantalla, sobre otras apps, al salir de Breezell o minimizarlo…" para que la isla se quede siempre en la barra de título. Con el movimiento reducido activado, se mueve directamente, sin animación.

### Super Memory

- **Grupos de proyectos:** en la lista de proyectos del Explorador, el botón junto a "Actual" y "Todos" abre "Grupo del proyecto y memorias compartidas". Puedes crear uno con "Nuevo grupo…", usar "Mover al grupo" o "Quitar del grupo" en un proyecto, y también "Renombrar grupo" y "Disolver grupo".
- **Memorias compartidas:** con "Compartir memorias" activado en un grupo, los proyectos del grupo recuperan memorias unos de otros; cada memoria sigue perteneciendo al proyecto en el que se aprendió. Está desactivado de forma predeterminada.
- **La Biblioteca de memoria muestra el origen:** en "Biblioteca de memoria":
  - las memorias de otros proyectos del mismo grupo llevan "De *nombre del proyecto*";
  - cuando una memoria resulta equivocada en este proyecto, lleva "No aplica aquí", sin que eso cambie nada en su proyecto de origen;
  - con el uso compartido activado, puedes filtrar por "Todas las fuentes", "Este proyecto" y "Proyectos del grupo".
- **El mismo proyecto en sistemas distintos:** un mismo proyecto abierto en Windows, WSL, Linux, macOS o por SSH se reconoce como el mismo proyecto, y sus memorias van con él. Funciona después de haberlo abierto una vez en cada entorno.
- **Recordar por significado (próximamente):** Box ▸ Super Memory ▸ "Presupuesto y mantenimiento" tiene una tarjeta nueva, "Recordar por significado", con la que también se encuentran memorias escritas con otras palabras o en otro idioma. Esta función llegará con el próximo paquete de instalación completo de Breezell; esta actualización en caliente no descarga ningún archivo, la tarjeta muestra "Llega con la próxima instalación completa de Breezell; hasta entonces, solo por palabras." y las memorias se siguen recuperando como hasta ahora.

### Funciones experimentales eliminadas

- **La pestaña "Experimental" de los ajustes pierde cinco funciones:**
  - "Preanálisis de memoria", junto con la pestaña "Análisis de memoria";
  - "Modo humano en el bucle";
  - "Verificación estricta de Entrelazamiento" y "Modelo del modo estricto";
  - "Estrategia adaptativa del agente";
  - "Enrutado automático de modelos".
- **No tienes que hacer nada:** si tenías alguna de estas funciones activada, tus chats siguen funcionando como siempre. Si habías elegido "Auto" en el selector de modelo, ahora se usa el modelo que elegiste en el cuadro de chat.

### Plugins

- **Lo nuevo que pueden hacer los plugins:**
  - poner una página propia en el centro de la barra de título, en el lugar del cuadro de búsqueda; solo un plugin a la vez puede hacerlo;
  - mostrar una ventana pequeña que flota sobre las demás aplicaciones;
  - saber en qué paso está la IA, qué modelo usa y cómo van las tareas de compilación o pruebas, sin ver el contenido de los mensajes;
  - coordinarse consigo mismo entre varias ventanas de Breezell, por ejemplo para mostrar un único resumen solo en la última ventana que usaste.
- **Dos interruptores de permisos nuevos:** Box ▸ Plugins ▸ Instalados tiene ahora:
  - "Mostrar una ventana pequeña propia que flota sobre las demás aplicaciones; no puede recibir lo que se escribe con el teclado": se te pregunta la primera vez que se usa;
  - "Ver qué hace Agent (su paso, el archivo en el que trabaja, el modelo, cuánto lleva) y cómo van las tareas en segundo plano; sin el contenido de los mensajes": activado de forma predeterminada; puedes desactivarlo.
- **Los plugins ya instalados no se ven afectados** y no necesitan actualizarse.

## 1.4.52 · Hot Update · 2026-11-07

Una actualización en caliente para 1.4.5, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en "Actualizaciones", al pie de la barra lateral de Box.

### Barra de título

- **El cuadro de búsqueda es ahora una cápsula viva:** el cuadro de búsqueda del centro de la barra de título es una cápsula que se adapta a lo que muestra. En reposo contiene la búsqueda y la campana de notificaciones, como antes, y un clic sigue abriendo la búsqueda. Sus textos siguen el idioma de Breezell.
- **Lo que hace la IA, de un vistazo:** mientras un chat está en marcha, la cápsula muestra:
  - el icono del modelo que trabaja en él;
  - el paso actual: "Pensando", "Escribiendo", "Editando app.ts", "Leyendo README.md", "Buscando en el código", "Ejecutando un comando", "Usando una herramienta", "Esperando subtareas", "Condensando el contexto" o "Reconectando";
  - cuánto lleva el turno;
  - un número como "+2" cuando hay varios chats trabajando. El que tienes abierto va primero si está entre ellos.
  - Los pasos que se suceden rápido no parpadean: cada texto se queda un momento.
- **Esperando tu respuesta:** cuando la IA se detiene para que respondas o apruebes algo, la cápsula dice "Esperando tu respuesta" ("3 chats esperan tu respuesta" si hay varios), y "Ver" abre ese chat. Un chat que te espera va antes que el trabajo en curso.
- **Listo, o algo salió mal:** un turno terminado muestra "Listo" y su duración ("en 1:23") durante unos segundos. Un turno que terminó con un error muestra "Algo salió mal", con "Ver" para abrir el chat. Un turno que detienes tú no muestra nada.
- **Tareas de compilación y pruebas:** una tarea que ejecutas, como una compilación o las pruebas, muestra "Ejecutando build" con un reloj. Al terminar, la cápsula muestra "build terminó" con su duración, o "build falló" con su código de salida y "Ver" para abrir su terminal. Las tareas de vigilancia que siguen en segundo plano no se muestran, ni tampoco una tarea que detienes.
- **Una tarea junto a la IA:** si una tarea se ejecuta mientras la IA trabaja, la tarea pasa a un pequeño punto a la derecha de la cápsula. Pasa el puntero por encima para ver su nombre; haz clic para abrir su terminal.
- **Actualizaciones y notificaciones en un solo lugar:**
  - El progreso de la actualización a una nueva versión (búsqueda, descarga, instalación) y el botón de una actualización disponible se muestran ahora en la cápsula, en lugar de un indicador aparte a su lado.
  - La campana de notificaciones está al final de la cápsula, y el panel de notificaciones se despliega desde la cápsula y vuelve a ella. Con el movimiento reducido activado, el panel simplemente aparece.
  - Mientras la barra de depuración ocupa ese lugar, la cápsula se queda en reposo para que los botones de depuración sigan a mano.
- **Ejecutar como administrador:** ahora lo indica un escudo después del nombre del espacio de trabajo, en lugar de un texto que desplazaba el nombre.
- **Teclado:** Intro o Espacio sobre la campana abren las notificaciones en lugar de la búsqueda, y los botones de la cápsula también funcionan con Intro y Espacio.

### La IA al editar archivos

- **Una ruta un poco equivocada ya no termina en un error de lectura:** cuando la IA editaba un archivo en una ruta que no existe, por ejemplo con una carpeta de menos, recibía solo el error de lectura y te decía que no podía abrir el archivo, aunque el Explorador lo mostraba; a menudo parecía que solo reiniciar ayudaba. Ahora:
  - La IA sabe que la ruta no existe y qué archivos de tu espacio de trabajo tienen ese nombre, y edita el correcto.
  - Si en tu espacio de trabajo no hay ningún archivo con ese nombre, te pregunta dónde está en lugar de probar más carpetas al azar.
  - Si quería crear un archivo nuevo, lo crea.
- **Windows: las ediciones de la IA que fallaban sin motivo ahora se aplican:** en Windows, algunas ediciones y archivos nuevos de la IA se rechazaban aunque no tenían ningún problema. Ahora se aplican tal como la IA los escribió. Antes:
  - la edición se trataba como si su contenido se hubiera cortado, y la IA la dividía una y otra vez en ediciones más pequeñas que fallaban igual;
  - o la llamada se rechazaba por nombrar dos archivos distintos, o el cambio iba a una ruta que no se podía abrir.

## 1.4.51 · Hot Update · 2026-11-06

Una actualización en caliente para 1.4.5, sin necesidad de reinstalar: Breezell la ofrece por sí solo, o compruébala en "Actualizaciones", al pie de la barra lateral de Box.

### Chat

- **Las conversaciones largas con muchas capturas de pantalla siguen adelante:** después de muchas capturas en una conversación, los mensajes podían dejar de enviarse, con `NGHTTP2_ENHANCE_YOUR_CALM` en el error mientras el diagnóstico culpaba a la red. Ahora:
  - Las imágenes pegadas antes ya no lastran los mensajes posteriores, así que la conversación puede continuar.
  - Cuando la IA necesita volver a mirar una imagen anterior, la vuelve a abrir en lugar de describirla de memoria.
  - Las imágenes que adjuntas a un mensaje se envían siempre, y también las de un mensaje que editas o vuelves a enviar.
- **Lo mismo para las imágenes que abrió la IA:** una imagen que la IA abrió para mirarla ya no se queda con el resto de la conversación; la vuelve a abrir cuando la necesita. Cuando abre varias imágenes a la vez, las ve todas.
- **Las tablas se ajustan al ancho del chat:** las tablas de las respuestas eran tan anchas como su fila más larga y había que desplazarlas de lado. Ahora se ajustan al ancho del chat:
  - Los encabezados solo se parten entre palabras, y las etiquetas CJK se mantienen enteras.
  - Las rutas y los nombres de una tabla no se estrechan hasta una letra por línea.
  - Una tabla solo se desplaza de lado cuando una sola palabra es más ancha que el chat.
- **Un encabezado en negrita ya no se pega al párrafo anterior:** un encabezado en negrita en su propia línea de una respuesta, como "(2) ..." o "(3) ...", se pegaba al final del párrafo anterior, y el espacio antes de una frase en negrita dentro de una oración desaparecía ("this is **important**" se leía "this isimportant"). Ambas cosas están corregidas.
- **Los encabezados en negrita se colocan igual mientras llega una respuesta:** mientras una respuesta aún se estaba transmitiendo, un encabezado en negrita en su propia línea quedaba a un espacio completo de su texto hasta que la respuesta terminaba. Ahora tiene su espaciado final durante la transmisión, también en el texto de pensamiento.
- **Arrastre del separador más fluido en conversaciones largas:** cambiar el tamaño del chat ya no se vuelve más lento a medida que crece la conversación.

### Box

- **Se acabó la página de Box en blanco al iniciar:** si cerrabas Breezell en la página de Box, la siguiente vez se abría solo con la navegación a la izquierda y nada al lado. Ahora se abre en la página en la que lo dejaste.

### Interfaz

- **La vista previa de "Nueva interfaz Breezell" es una miniatura del área de trabajo:** la vista previa de la tarjeta "Nueva interfaz Breezell" del panel de tema de la barra de título eran tres bloques grises. Ahora es una miniatura con los colores de tu tema: la barra de título con menús, la barra de actividad, el Explorador, el editor con pestañas, código, el cursor y el minimapa, el terminal, el chat de Breezell y la barra de estado. Activada, las partes son tarjetas redondeadas flotantes; desactivada, son cuadradas, a ras y separadas por líneas finas, así que es fácil distinguirlas.
- **Todos los tiradores de los separadores brillan igual:** el tirador de tres puntos del separador junto al Explorador parecía más brillante que los demás. Ahora todos se ven igual; el arrastre no cambia.
- **Resaltado del separador con tu color de acento:** después de elegir un "Color de acento" en el panel de tema, pasar el ratón por un separador o arrastrarlo muestra una línea de resaltado en ese color de acento, y restablecer el acento la quita. El resaltado de separador predeterminado propio de cada tema llega con el próximo instalador completo.

### WSL, SSH y remoto

- **La IA puede abrir los archivos que Breezell le guarda en las ventanas de WSL y SSH:** Breezell guarda cosas como la salida larga del terminal y las imágenes de las herramientas MCP como archivos para que la IA los lea cuando los necesite. En las ventanas de WSL y SSH la IA no podía abrirlos. Ahora:
  - Se guardan en la carpeta `.breezell/tool-results` del espacio de trabajo, a la que llegan la herramienta de lectura, el terminal y los scripts.
  - Git y la búsqueda ignoran esa carpeta por sí solos, así que queda fuera de `git status`, de los commits y de los resultados de búsqueda, y tu `.gitignore` no necesita cambios.
  - Sin ninguna carpeta abierta, se quedan en tu carpeta personal como antes.
- **La vista Puertos ya no usa cada vez más memoria:** mientras la vista Puertos estaba abierta, cada actualización de su lista ocupaba un poco más de memoria. Ya no ocurre.

### Modelos

- **OpenRouter Auto Router:** `openrouter/auto` deja que OpenRouter elija el modelo, y cada solicitud se factura al precio del modelo que eligió, así que no hay precio de lista. Entrada de imágenes, vídeo y audio, herramientas, contexto de 2M. El pensamiento empieza desactivado; si se activa, puede ponerse en bajo, medio o alto.
- **LiquidAI LFM3-1.7B:** en OpenRouter como `liquid/lfm-3-1.7b` y su ruta gratuita `:free`. Contexto de 262.144, hasta 8.192 tokens de salida, herramientas, entrada de texto. Su razonamiento está siempre activado, sin niveles de esfuerzo.

## 1.4.5 · 2026-11-06

### Lo más destacado

- **Plugins:** Instala plugins del mercado en Box ▸ Plugins, o escribe los tuyos. Un plugin solo puede usar los permisos que declara y que tú permites.
- **Experiencias de Super Memory más fiables:** Los enfoques que no funcionaron ya no se guardan como experiencias de confianza.
- **La sesión ya no se cierra sin motivo:** Una caída de la red, un sitio web inaccesible, un error del proxy, varias ventanas abiertas o un reloj del equipo mal ajustado ya no cierran tu sesión. Un sexto dispositivo solo se rechaza; la cuenta ya no se bloquea durante 24 horas.
- **Las respuestas empiezan antes:** La primera palabra aparece más rápido, y enviar ya no te hace esperar.
- **Mira al agente en el navegador:** "Seguir al agente en el navegador" permite que el agente trabaje en una pestaña propia. Cuando necesitas iniciar sesión o resolver un captcha, te abre la página.
- **Tú eliges cuántas veces reintentar:** Box ▸ Rendimiento ▸ Red y chat ▸ Reintentos cuando falla una solicitud del chat. Cuando la conexión se cae una y otra vez, el error aparece en segundos.
- **Los chats largos son más estables y fluidos:** Los chats con miles de mensajes se desplazan sin tirones. El historial de chat sobrevive a un bloqueo de la ventana, y los chats largos antiguos ya no se quedan sin memoria al abrirlos.
- **Nuevos proveedores y modelos:** Baidu ERNIE y Ant Ling; GPT Image 2.6 puede crear SVG y GIF.

### Plugins

- **Box ▸ Plugins (nuevo):** Instala plugins del mercado de plugins de Breezell en GitHub, o instala un `.vsix` que hayas empaquetado tú. Los plugins solo se ejecutan mientras tienes la sesión iniciada en Breezell. Al cerrar sesión se desactivan, y Reiniciar el host de extensiones detiene los que ya se habían iniciado. Los plugins no pueden llegar a tu cuenta, a tu facturación ni a los ajustes internos de Breezell.
  - Mercado: búsqueda (los nombres y las descripciones se encuentran en cualquier idioma), categorías (un botón abre un panel con cuántos plugins tiene cada una), Código abierto / Código cerrado, ordenación y Actualizar. El pie de una tarjeta tiene el botón de instalar, Abrir, el interruptor de activación y Desinstalar. Hacer clic en el nombre o la descripción abre los detalles, con el README, los permisos, el autor y la suma de comprobación. Una descarga que no coincide con el mercado no se instala.
  - Instalados: una fila por plugin; haz clic en una para abrir su página de detalles. Tiene el interruptor de estado (En ejecución, Desactivado, Esperando inicio de sesión, Bloqueado), Abrir, un botón de actualizar cuando hay una versión nueva, Versión, Origen, Licencia e ID, Código fuente y Ver en GitHub, las tarjetas Ventanas, Qué añade y Permisos, y el README. Instalar .vsix local también está en esta página.
  - Desarrollar: Crear un plugin crea una carpeta de plugin a partir de una plantilla; ábrela y pulsa F5 para ejecutarlo. Del código al mercado enumera los pasos para empaquetarlo y publicarlo, con la Guía para desarrolladores.
  - Los plugins que se pueden abrir aparecen bajo Plugins en la barra lateral de Box; haz clic en uno para abrir su panel o su ventana.
  - Los nombres, las descripciones, las categorías y los README de los plugins siguen el idioma de la interfaz de Breezell, y aparecen en inglés cuando no hay traducción. El chino tradicional y el simplificado nunca se sustituyen entre sí.
  - Los plugins de Breezell ya no aparecen en la vista Extensiones; se administran en Box ▸ Plugins.
- **Qué pueden hacer los plugins:**
  - Añadir skills, reglas y servidores MCP. Tu propia skill o servidor con el mismo nombre tiene prioridad.
  - Dar herramientas al agente y decir qué modos las ofrecen (Chat, Agent, Entanglement, Analizar, Teams); siguen necesitando tu aprobación y tienen sus propias tarjetas de herramienta. Un plugin también puede examinar las llamadas a herramientas del agente antes de que se ejecuten, y rechazarlas.
  - Abrir ventanas propias, que también pueden iniciarse sin una ventana del editor. En la página de detalles de un plugin, la tarjeta Ventanas tiene Añadir al menú Inicio (Windows), Añadir al menú de aplicaciones (Linux) o Añadir a Aplicaciones (macOS) para crear un acceso directo. En macOS, las ventanas de los plugins aceptan ⌘Z, ⌘A y ⌘W como las demás ventanas.
  - Cambiar las pantallas de Breezell: botones y entradas de menú, comandos en el menú de barra, páginas propias, sustitutos de algunas partes, su propio dibujo de los bloques de código de un lenguaje, modos nuevos, un acompañante que flota sobre el cuadro de chat y una tarjeta de ajustes en Opciones de funciones (la búsqueda de Box la encuentra). También pueden cambiar los colores, las fuentes y el aspecto, y alternarlos con los ajustes propios del plugin.
  - Leer tus conversaciones, enviar mensajes en ellas, aprobar llamadas a herramientas, usar o cambiar tu modelo de chat, mostrar sus textos en el idioma de la interfaz de Breezell y pedirte que reinicies Breezell.
  - Plugins de método de entrada: el panel de candidatos puede mostrarse en el editor de código y en el cuadro de chat. Se cierra cuando haces clic en otro lugar, el foco se va o el método de entrada se desactiva, y las palabras que se ofrecen tras confirmar el texto desaparecen solas; los candidatos largos pasan a la línea siguiente en lugar de salirse del cuadro de chat.
  - Lo que pueden usar los desarrolladores de plugins, y los permisos para ello, está en la Guía para desarrolladores de la página Desarrollar.
- **Lo que los plugins no pueden tocar:** Un plugin no puede cambiar el inicio de sesión, los planes, la cuota, la facturación, los ajustes de API personalizada, los diálogos de permisos, la aprobación de herramientas ni las páginas de plugins, y todo lo que espera por ti se muestra siempre encima de las pantallas de un plugin. Cerrar sesión en cualquier ventana, o que un plugin quede bloqueado, retira al instante lo que añadió.
  - Los botones de un plugin dicen "Del plugin: nombre". Haz clic derecho en uno para Ocultar este botón o Administrar plugin; Mostrar botones ocultos, en la página de detalles del plugin, los recupera. Una pantalla que un plugin reemplazó tiene Mostrar la vista propia de Breezell.
- **Permisos:** Un plugin declara los permisos que necesita, y no puede usar nada que no haya declarado. Los permisos normales (como saber cuándo empieza y termina un turno de conversación, cambiar el modelo de chat o añadir botones) están activados de forma predeterminada. Los de riesgo (como usar tu modelo de chat, leer tus conversaciones, enviar mensajes, aprobar llamadas a herramientas, leer tu código o el cuadro de chat, cambiar un mensaje antes de enviarlo o leer tus claves de API personalizadas) se piden la primera vez que el plugin los usa, y tu respuesta se guarda.
  - Permisos, en la página de detalles del plugin, lista cada permiso con su tipo (Automático o Te pregunta antes), su estado (Activado, Desactivado, Pregunta en el primer uso) y un interruptor, con Activar todos y Desactivar todos. Los detalles en el mercado de un plugin instalado tienen los mismos interruptores.
  - El diálogo de instalación tiene una casilla sin marcar: "Permitir ahora todos los permisos que pide, en lugar de preguntar en el primer uso de cada uno".
  - Leer claves de API personalizadas solo funciona en las cuentas cuyo plan incluye Custom API.
  - Desinstalar restablece los permisos de un plugin a sus valores predeterminados.
- **Actualizaciones y eliminación:**
  - Cuando un plugin instalado desde el mercado tiene una versión nueva, Breezell lo avisa una vez, con Actualizar a versión (Actualizar todo si son varios) y Ver.
  - Después de actualizar o desinstalar un plugin que está en ejecución, la versión antigua sigue ejecutándose hasta que se reinicia el host de extensiones. Breezell lo indica y ofrece Reiniciar el host de extensiones. Lo mismo ocurre al quitar un plugin y volver a instalarlo en la misma sesión.
  - Desinstalar está en las tarjetas del mercado, en los detalles y en Instalados, y pregunta antes. Las skills, reglas, servidores MCP y ventanas que añadió el plugin se van con él; sus ajustes se quedan.
  - Un plugin puede pedir que se reinicien los plugins, la ventana o todo Breezell después de instalarlo, actualizarlo o quitarlo; el diálogo de instalación lo indica primero. Cuando un plugin en ejecución pide un reinicio, eliges Reiniciar ahora o Más tarde. Reiniciar sin preguntar necesita tu permiso, ocurre como máximo una vez por versión, espera a que termine una respuesta que se está escribiendo y avisa antes.
- **Lista de bloqueo:** Los responsables del mercado pueden bloquear un plugin que resulte dañino. Un plugin bloqueado se desactiva; si está en ejecución se detiene al instante y sus ventanas se cierran, y Breezell te avisa una vez y ofrece desinstalarlo. El mercado deja de mostrarlo, y no se puede instalar ni volver a activar; Instalados muestra Bloqueado y el motivo.

### Chat

- **El historial de chat sobrevive a un bloqueo de la ventana:**
  - Una ventana vacía que se bloqueó y se vuelve a abrir ya no pierde su historial de chat. New Window tras un bloqueo así abre de verdad una ventana en lugar de cerrar la aplicación.
  - Tras una sesión que no se cerró correctamente, Breezell lo indica ("The window closed unexpectedly last time…") y ofrece Open Conversation para volver a abrir la conversación en la que estabas. No se abre sola. Una salida limpia ya no provoca el aviso.
  - Cuando el disco está ocupado o lleno, las conversaciones del espacio de trabajo ya no se abren todas vacías.
- **Los chats largos antiguos se portan bien:**
  - Un chat largo en el formato antiguo ya no pierde mensajes la primera vez que se guarda.
  - Los chats largos muy antiguos ya no bloquean la ventana por falta de memoria al abrirlos.
  - Un chat que se vuelve a abrir ya no muestra espacio en blanco en su último turno.
- **Una reversión nunca vacía un archivo:** Cuando una reversión no encontraba la copia de seguridad de un archivo, volvía a escribir el archivo vacío. Ahora indica que falta la copia de seguridad y deja ese archivo como está; los demás archivos se revierten como siempre.
- **Eliminar un chat ya no rompe sus ramas:** Un chat ramificado o copiado de otro se puede seguir revirtiendo después de que el original se elimine o se limpie.
- **Se acabaron los 400 de Claude 4.6 y posteriores:** En una ranura personalizada con el formato Anthropic, Claude 4.6+ respondía "This model does not support assistant message prefill" después de que se cortara una respuesta en un chat largo. Eso ya no ocurre. Las respuestas en los chats largos tampoco se cortan antes de tiempo.
- **Solo los adjuntos que querías:** Una imagen que espera en el compositor ya no se envía junto con una sugerencia de seguimiento, un mensaje en cola, el prompt de un plan o el mensaje de un plugin; un mensaje en cola abierto para editarlo ya no envía su imagen dos veces. En un modelo sin visión, hacer clic en una sugerencia de seguimiento ya no se queda sin efecto.
- **Menú de barra:** Lo que escribes con el menú de barra abierto se queda en el cuadro, así que Esc ya no lo pierde, y Enter sin ningún comando coincidente envía el mensaje: ahora se pueden enviar mensajes que empiezan por /. Los candidatos del método de entrada ya no quedan ocultos bajo los menús que se abren desde el cuadro.
- **Matemáticas en el chat:** Las fórmulas se dibujan con sus fuentes correctas, así que la doble barra de una norma ya no aparece como dos barras inclinadas. En Windows, los bloques de código LaTeX ya no pierden su primera línea, y un bloque de una sola línea se muestra.
- **Los archivos nombrados en el chat se abren:**
  - En las ventanas remotas de WSL y SSH y en los espacios de trabajo con varias carpetas, las tarjetas de archivo y los enlaces del chat ya no se abren con un error de archivo no encontrado.
  - Una ruta de una respuesta con `:42`, `#L42` o `#L42-L50` se abre en esa línea.
  - Carpetas nombradas en una respuesta: fuera del espacio de trabajo se abren en el gestor de archivos del sistema; dentro, se muestran en la vista Explorador. Los archivos binarios, como los comprimidos, ya no se abren en el editor de texto; aparece un menú cuya primera entrada, Abrir, los pasa a la aplicación del sistema.
  - Las rutas copiadas del chat ya no llevan caracteres invisibles.
- **Cross-Check, de verdad desactivado de forma predeterminada:** Las instalaciones existentes desactivan Cross-Check una vez. Si lo activas después, se queda activado.
- **Correcciones menores del chat:**
  - Las respuestas formadas solo por caracteres invisibles (Kimi K3.1 Pro envía algunas) ya no se muestran como una fila vacía.
  - Un turno que detuviste mientras el modelo escribía ya no trae sugerencias de seguimiento ni un Cross-Check.
  - Varias llamadas seguidas a la misma herramienta tienen una cabecera plegada que dice qué fueron (por ejemplo, qué skills se usaron), no solo un recuento.
  - La sugerencia de la página de inicio crea `.breezell/rules/breezell.md` en lugar del obsoleto `.breezellrules`.

### Herramientas del Agent

- **Comandos de terminal:**
  - Los comandos que no terminan solos, como los servidores de desarrollo, pasan a segundo plano al instante en lugar de retener el turno.
  - Los demás comandos ya no se quedan colgados mucho tiempo sin motivo.
  - La tarjeta del comando tiene A segundo plano: el comando sigue ejecutándose y el turno continúa.
  - La IA siempre sabe cuándo termina un comando en segundo plano. Cuando detienes un comando, una IA inactiva dice que vio la detención y no lo vuelve a ejecutar.
  - El sonido de finalización, la voz y la notificación del sistema esperan a que el trabajo termine de verdad: un turno que acaba con un comando aún en ejecución se queda en silencio, y se te avisa una vez cuando ese comando termina.
  - Un comando que detuvo la propia IA muestra "[Stopped by the agent]" en su tarjeta en lugar de decir que lo detuviste tú, y la IA ya no te pregunta por una detención que nadie hizo.
  - Una tarjeta de terminal terminada ya no muestra Abrir y Detener para el siguiente comando, y esos botones ya no hacen la tarjeta más alta.
- **Las búsquedas de la IA encuentran lo que contiene tu proyecto:**
  - Las búsquedas por nombre de archivo no distinguen mayúsculas de minúsculas. En Windows, `readme.md` antes no encontraba `Docs/README.md`.
  - Las búsquedas de la IA siguen el `.gitignore` de tu proyecto y el ajuste Search: Exclude para decidir qué omitir, en lugar de omitir siempre carpetas como `build`, `out` y `dist` o archivos como registros e imágenes.
  - Los proyectos sin Git (SVN, Perforce, Plastic o una copia descomprimida) también aplican sus reglas de ignorados en lugar de buscarse enteros.
  - Los proyectos de Unity, Unreal y Godot omiten las carpetas que generan sus motores.
  - Los resultados de búsqueda de nombres de archivo o carpeta con fechas o números de versión (como `2024-10-29-notes.md`) ya no abren el archivo equivocado.
- **Búsquedas de código:** La IA encuentra funciones y clases en más lenguajes: Lua, tipos de Go, structs de C#, métodos de C++ definidos fuera de su clase, Ruby, Kotlin, Dart, Scala, Solidity, Elixir, OCaml y Objective-C. En un espacio de trabajo con varias carpetas, las búsquedas de código cubren todas las carpetas, no solo la primera.
- **La IA ya no busca sin fin:** Cuando la IA sigue buscando con palabras nuevas sin abrir ningún archivo, el turno se detiene y dice por qué.
- **La IA encuentra los ajustes por ti:** Pregunta dónde está un ajuste y la IA nombra su lugar en Box en el idioma de tu interfaz, o abre Box con esa opción marcada. Disponible en el modo Chat. Los errores que te envían a un ajuste también nombran el lugar correcto en Box.
- **Otros:**
  - La IA ya no reenvía una y otra vez una edición que ya se aplicó.
  - Un comando con una tubería muy larga ya no congela la ventana cuando termina el turno.
  - Nuevas skills integradas: las skills de HyperFrames y una skill de documentos de Office. El interruptor de Superpowers solo cubre sus propias skills.

### Memoria

- **Experiencias más fiables:** Super Memory ya no guarda como experiencias de confianza los enfoques que no funcionaron. Todo esto ocurre en tu equipo.

### Teams

- **Elige el modelo de cada compañero en la tarjeta de aprobación:** Con Aprobar Teams automáticamente desactivado, un equipo nuevo espera en una tarjeta de aprobación. La fila de cada miembro es ahora un menú de modelos (Modelo de este compañero), con el modelo que realmente se ejecutaría. Antes la tarjeta era una vista previa de solo lectura que podía nombrar un modelo distinto del que se ejecutaba. Tu elección sobrevive a una recarga y se aplica tanto si apruebas desde la tarjeta como desde la notificación del sistema o su enlace. Con la aprobación automática activada, nada cambia: no hay tarjeta y el equipo empieza al instante.
- **Reintenta un compañero con otro modelo:** La tarjeta de error de un compañero tiene un menú de modelos junto a reintentar (Modelo con el que reintenta); lo que elijas pasa a ser el modelo de ese compañero desde entonces.
- **Escribe directamente a un compañero:** El compositor de la página de un compañero, bloqueado hasta ahora, envía tu mensaje a ese compañero. Se lee antes del siguiente paso del compañero sin detener el actual, y despierta a un compañero inactivo, terminado, fallido o detenido.
  - Los mensajes en espera se colocan en la barra de cola sobre el compositor, uno por paso, y se pueden retirar (Retirar) hasta que el compañero los lee.
  - Un mensaje retirado no aparece en la conversación y no se transmite al líder.

### Red y fiabilidad

- **Las respuestas empiezan antes:** La primera palabra llega en unos 0,4 s en lugar de unos 0,65 s, y enviar ya no añade dos o tres segundos de espera, tampoco en el primer mensaje tras una pausa o tras el arranque.
- **Reintentos cuando falla una solicitud del chat, a tu elección:** Box ▸ Rendimiento ▸ Red y chat tiene Reintentos cuando falla una solicitud del chat debajo de Tiempo de espera del primer byte.
  - Predeterminado elige el número según el tipo de error; Sin reintentos muestra la tarjeta de error al instante; o elige un número, o Personalizado para 1–20 veces.
  - Los errores que un reintento no puede arreglar, como tener la sesión cerrada o no tener crédito, una respuesta que ya se muestra y cualquier cosa después de tu Detener nunca se reintentan.
- **Una conexión caída muestra su error antes:** Cuando la conexión se cae una y otra vez, el error aparece ahora en unos 5 s en lugar de casi 30 s.
- **Los subagentes y los chats largos cuestan menos:** Los subagentes y los chats largos cuestan menos de ejecutar. Los subagentes en Claude y Gemini también dejan de leer solo el principio de cada archivo.

### Modelos y proveedores

- **Nuevos proveedores:**
  - Baidu ERNIE: ERNIE 5.1 (contexto de 128K, entrada de imágenes, herramientas, siempre piensa). ERNIE 5.5 Flash aparece antes de su lanzamiento (solo texto, aún sin precio).
  - Ant Ling: Ling-3.2-flash (1M, entrada de imágenes y vídeo, herramientas; gratis durante sus dos primeras semanas, aún sin precio), Ling-3.1-flash (1M, solo texto), Ling-3.0-flash-VL (262K, entrada de imágenes y vídeo) y Ling-3.0-flash (262K, solo texto). Ling 3.x piensa de forma predeterminada y se puede desactivar. Ling-3.2-flash tiene un selector de contexto, con 262K de forma predeterminada y 1M a petición.
- **Nuevos modelos:**
  - LongCat-2.5 GA sustituye a LongCat-2.5-Preview y 2.0: contexto de 1M, salida de 128K, entrada de imágenes.
  - Tencent Hy4 GA (TokenHub, OpenCode Go, OpenRouter) es el primer modelo Hy que lee imágenes; hy4-preview sigue siendo solo texto.
  - OpenRouter: GLM-5.3-FlashX-Legal (el modelo de Z.ai para el ámbito jurídico), Ricursive Ripple-65B Preview (solo texto) y el modelo sigiloso Crouton Alpha (entrada de imágenes, vídeo y audio, gratis).
  - Reflection Beam 1.0 (OpenRouter, Vercel, OpenCode, Together): 1M, solo texto, siempre razona.
  - OpenCode Go sigue su catálogo del 2026-11-03: se añaden Claude Haiku 5.5, Gemini 4 Argon, MiniMax M3.1 Flash, Step 5 Preview, un Reflection Beam gratuito y el modelo sigiloso Iceman Contributor; se quitan Grok 4.6, Kimi K2.6, DeepSeek V4 Flash y otras entradas retiradas, y los modelos que escribiste tú siguen funcionando.
  - Listados antes de tener acceso: Gemini 4 Carbon (Gemini API y Breezell; Google solo lo ofrece a socios seleccionados, así que la mayoría de las claves reciben un 404), y `cyber-personal-v3` y `cyber-enterprise-v4` de DeepSeek Flash Cyber (necesitan una Cyber Key emitida tras una verificación de identidad real).
- **DeepSeek:**
  - La lista conserva solo lo que sirve la API oficial, `deepseek-flash` (V4.1 Flash) y `deepseek-v4-pro`, más V4.1 Pro antes de su lanzamiento. Los nombres que la lista oficial ya no tiene salen de la lista predeterminada; los modelos que añadiste tú se quedan.
  - Se quitan los retirados `deepseek-chat` y `deepseek-reasoner`; las funciones configuradas con ellos pasan solas a otro modelo de DeepSeek.

### Imágenes y vídeo

- **GPT Image 2.6:** `gpt-image-2.6-sunburst` y `gpt-image-2.6-flare` llegan a OpenAI, OpenRouter e Image Studio, con todo lo que tiene 2.5 (encuadres de hasta 3:1, 1K / 2K / 4K, calidad xhigh y max, fondos transparentes).
  - Complejidad (Baja, Media, Alta; Alta de forma predeterminada): se configura en Box, y la IA puede fijarla cuando dibuja en el chat.
  - Salida SVG (solo imágenes nuevas, de una en una) y GIF: 2–16 fotogramas (Fotogramas del GIF), 20–2000 ms cada uno (Duración del fotograma), unos 512 × 512 por fotograma, sin máscara. Ninguno de los dos admite fondo transparente.
  - El inicio de sesión de ChatGPT también puede crear GIF, pero OpenAI aún no lo ha abierto a todas las cuentas, así que algunas se rechazan; Box lo indica.
  - Image Studio ofrece los formatos que admite un modelo, SVG y GIF incluidos. Los SVG se muestran en la galería, copiar un SVG o un GIF copia un PNG de él, y el diálogo de guardar ofrece .svg.
- **El modo imagen entiende "inténtalo otra vez":** Decir "esta no sirve" después de una imagen traía una imagen nueva sin relación. Ahora un mensaje sin imagen propia edita la imagen anterior. Un mensaje que pide algo más que un dibujo, como "esta no sirve, busca referencias en internet", desactiva el modo imagen y va al modelo de chat.
- **Editar esta va al modelo de chat:** Editar esta o Editar zonas en una tarjeta de imagen de un chat normal ya no cambia el chat al modo imagen. La imagen va al compositor y el modelo de chat recibe tu instrucción: puede buscar información primero y luego dibujar con la imagen como referencia. Cuando el chat ya está en modo imagen, o el modelo de chat no puede hacerlo, el modo imagen sigue encargándose de la edición.
  - La tarjeta ya no muestra el prompt largo escrito para el modelo de imagen; sus detalles solo listan los archivos de imagen.
  - Una imagen dibujada por Breezell muestra Breezell una sola vez, en la fila del modelo.
- **Cualquier modelo puede tener su propio modelo de reconocimiento de imágenes:** En Box ▸ Modelos, Ajustes avanzados ▸ Imágenes de cada modelo tiene el interruptor El modelo lee las imágenes y el selector Modelo de reconocimiento de imágenes, que se aplican al instante. Con el interruptor desactivado, las imágenes adjuntas las lee el modelo elegido. Box muestra el modelo como solo texto, con Proxy visual en su menú.
  - Mientras hay un proxy visual configurado, el diálogo Proxy visual tiene Quitar proxy visual. Antes costaba encontrar cómo desactivarlo.
- **Image Studio:**
  - La API de imagen y la API de vídeo de cada perfil de API pueden usar su propia ruta de red: Directo, Proxy del sistema, Proxy global o Proxy personalizado (HTTP / HTTPS / SOCKS5, con usuario y contraseña, o pegado como URL); Proxy del sistema sigue siendo el predeterminado. Obtener la lista de modelos también usa esa ruta, y un fallo dice por qué.
  - Añade modelos por ID; se conservan cuando se vuelve a obtener la lista.
  - MiniMax H3 funciona a través de relays.
  - Riverflow V2.6 Pro: en Box ▸ Modelos ▸ Generación de imágenes bajo OpenRouter, y en Image Studio (1K / 2K / 4K, hasta diez imágenes de referencia).
  - Gemini Omni 1.1 Flash (un modelo de vídeo en OpenRouter): Image Studio tiene un preajuste de vídeo para él (360p–4K, 16:9 o 9:16, 3–10 s, primer y último fotograma, con sonido).
- **Seedream 5.0 Lite dibuja en Box:** A través de un relay fallaba en Box mientras Image Studio sí dibujaba. En Image Studio, los tamaños y el número de referencias de Seedream 5.0 Lite y Pro siguen ahora las especificaciones oficiales: Lite ofrece 2K / 3K / 4K y 14 imágenes de referencia, Pro 1K / 1.5K / 2K y 10 imágenes de referencia.
- **Las ediciones de imagen de Box funcionan con más relays.**

### Navegador integrado y Computer Use

- **Seguir al agente en el navegador (nuevo, desactivado de forma predeterminada):** Activa Seguir al agente en el navegador en Opciones de funciones ▸ Comportamiento del código, o haz clic en el botón del ojo de la barra de herramientas del navegador. El agente trabaja entonces en una pestaña propia marcada "Agent" que puedes ver en directo, y nunca toca tus pestañas. Leer una página no trae el navegador al frente.
- **Las páginas que necesitas ver se te abren:** Con Navegador sin ventana activado (el valor predeterminado), un inicio de sesión, un captcha o una página terminada se quedaban fuera de la pantalla, y el agente no tenía forma de mostrártelos. Ahora, para una página que pediste ver, una página en la que tienes que actuar tú (inicio de sesión, captcha, código QR, confirmar un pago) o el resultado al final, abre la pestaña Navegador. Sus propias comprobaciones siguen ejecutándose fuera de la pantalla.
- **Las comprobaciones de Cloudflare ya no se repiten en bucle:** El navegador integrado ya no se queda atascado repitiendo la verificación humana de Cloudflare.
- **Computer Use (Windows):**
  - Puede capturar la ventana en primer plano o una pantalla, ampliar una parte, hacer clic con teclas modificadoras pulsadas, hacer triple clic y pasar el ratón por encima, y esperar a que una ventana o un control aparezca o desaparezca. Los clics en botones, casillas y menús desplegables son más fiables.
  - Nunca escribe en un campo de contraseña.
  - Abrir una aplicación que ya está en ejecución cambia a su ventana (también desde la bandeja), o lista sus ventanas cuando tiene varias (dos cuentas de QQ, por ejemplo).
  - Las ventanas se reconocen cuando QQ o WeChat están en primer plano.
  - Los modelos Claude usan la herramienta de equipo propia de Anthropic: Box ▸ Experimental ▸ Computer Use (Windows) ▸ Herramienta de equipo propia de Claude.
  - El nuevo comando Breezell: Run Computer Use Evaluation prueba un modelo en nueve tareas de escritorio y comprueba cada resultado.

### Box

- **Limpieza de datos:**
  - El espacio que puede liberar es ahora lo que los archivos ocupan realmente en el disco.
  - Una limpieza del espacio de trabajo actual ya no elimina archivos que otros espacios de trabajo aún necesitan.
  - Cuando la limpieza puede liberar más de lo que indica Aviso de limpieza (desactivado, 200 MB, 500 MB de forma predeterminada, 1 GB), aparece una tarjeta abajo a la izquierda. Limpiar ahora ejecuta la limpieza segura y la muestra hasta el final; Ahora no aparta la tarjeta de todas las ventanas durante 7 días, salvo que se acumule otro tanto. Comparte columna con la tarjeta de actualización en caliente, así que nunca se solapan.
  - Cosas nuevas que puede limpiar: copias de seguridad de puntos de control que ya nada usa (contadas en Expired checkpoints); Almacenamiento de proyectos eliminados, los datos que dejan los espacios de trabajo cuya carpeta ya no existe, que también elimina sus conversaciones, así que nunca se preselecciona, pregunta antes con todos los proyectos listados y nunca lo ejecutan el mantenimiento programado ni el aviso; y más Space left by deleted content.
- **Base de datos ▸ Explorador de datos rediseñado:** La página es una sola superficie, y la navegación de Box se pliega en su barra de iconos mientras está abierta.
  - El navegador de la izquierda se puede redimensionar arrastrando o plegar con Contraer navegador, y ambas cosas se recuerdan. Lista cada conexión con su estado; la conexión abierta se puede desconectar, renombrar, enviar al chat o eliminar; debajo están sus tablas con el número de filas, una búsqueda, ordenación, y nueva tabla y Consola SQL.
  - Una vista general de la base de datos lista cada tabla con sus filas, columnas y clave primaria, con un filtro, ordenación y Agrupar por inicial. Algunas bases de datos de servidor muestran recuentos de filas estimados.
  - La vista de tabla tiene un filtro WHERE (Enter lo ejecuta), Columnas visibles y el recuento total de filas, con el número de fila y la clave fijados a la izquierda.
  - Detalle de fila se acopla junto a la cuadrícula: cada campo completo, JSON con formato, Anterior / Siguiente, editar (o doble clic), Copiar como JSON y eliminar. Eliminar tabla pasó a la pestaña Estructura, y el escaneo del espacio de trabajo al formulario de conexión nueva.
  - Los botones y las barras de desplazamiento que solo aparecían al pasar el ratón han desaparecido.
- **Monitor de modelos ▸ Breezell:** Muestra el estado de las líneas de tu plan (por ejemplo "Breezell Pro/Pro+"). Cada fila muestra los últimos 90 minutos, una barra por minuto, y 24H / 7D / 30D cambian la cifra de disponibilidad, con su media en el titular. Se actualiza al abrir la pestaña y con Comprobar de nuevo. Si tu plan aún no tiene monitores, la pestaña lo indica. Las demás pestañas comprueban desde tu equipo como antes.
- **Página Modelos:**
  - La fila de categorías (Breezell, cuentas con inicio de sesión, proveedores API, compatibles con OpenAI, generación de imágenes) queda fija arriba, y solo se desplaza lo que hay debajo.
  - Las ranuras compatibles con OpenAI se pueden buscar por nombre, URL o modelo ("opus 4.8" encuentra `claude-opus-4-8`). La ranura que usa el chat actual se marca En uso y va primero; las demás siguen según cuándo se usaron por última vez.
  - En un Box estrecho, primero cede el nombre, luego desaparece entera una insignia que ya no cabe, y En uso se reduce a su marca de verificación. La información emergente solo aparece donde el texto se corta.
  - El botón de cierre de la lista de modelos obtenidos dice Cerrar; un clic fuera de la lista o Esc la cierran (salvo que haya modelos marcados en ella).
- **Rendimiento ▸ Red y chat:** La tarjeta de diagnóstico y las solicitudes recientes muestran el apodo que diste a una ranura compatible con OpenAI en lugar de nombres como "OpenAI-Compatible 9".
- **Rules & Skills & Memory:** El panel llamado Skills & Memory, cuya primera pestaña es la de reglas, se llama ahora Rules & Skills & Memory en todas partes: la pestaña de Box (MCP & Rules & Skills & Memory), su tarjeta de entrada y el botón de la barra de título.
- **Barra lateral:** El plan junto al nombre de la cuenta es una palabra en color en lugar de una píldora con marco, y el icono de Actualizaciones del pie pierde su recuadro pero conserva su color.

### Cuenta e inicio de sesión

- **La sesión ya no se cierra sin motivo:** A algunas personas se les cerraba la sesión sin que su cuenta tuviera ningún problema, o no podían iniciar sesión en absoluto. Ahora:
  - Una caída de la red, un sitio web inaccesible, una página de verificación, un error del proxy, varias ventanas abiertas, dos instalaciones de Breezell en un mismo equipo y un reloj del equipo mal ajustado ya no cierran tu sesión. Tu sesión solo se cierra cuando Breezell la termina de verdad.
  - Las ventanas coinciden en tu estado de sesión, así que ninguna ventana te muestra con la sesión iniciada cuando la sesión ya no existe.
  - Cuando tu única forma de conectarte es un proxy configurado en Box, el inicio de sesión también usa ese proxy.
  - Cuando introduces un código de inicio de sesión, Breezell distingue entre un código que no funcionó, demasiados intentos desde esta red y que no se pueda conectar con Breezell.
  - Cuando se cierra tu sesión, dice por qué: "Se cerró la sesión en este dispositivo" o "Tu sesión ha terminado".
- **Los modelos de Breezell ya no fallan una y otra vez cuando caduca la sesión:** Antes, todos los mensajes fallaban después de que caducara la sesión, hasta que volvías a iniciarla; ahora Breezell continúa por sí solo.
- **Un sexto dispositivo solo se rechaza:** Antes, un sexto dispositivo bloqueaba toda la cuenta durante 24 horas y cerraba la sesión en los otros cinco. Ahora solo se rechaza el dispositivo nuevo: se queda en la página de inicio de sesión y dice por qué, y los otros cinco siguen funcionando. Un dispositivo que sale de la suspensión con todas las plazas ocupadas mantiene la sesión, dice que está esperando y continúa por sí solo cuando se libera una plaza. La página de la cuenta lo explica. Un editor cerrado ya no retiene una plaza de dispositivo durante horas.
- **Inicio de sesión cifrado:** Tus datos de inicio de sesión se guardan cifrados en tu equipo.
- **Detener se factura según lo producido:** En los modelos propios de Breezell, Detener o una solicitud interrumpida solo se factura por lo que se produjo, no por la respuesta completa.

### Desarrollo remoto

- **Remote-SSH:**
  - Corrección de seguridad: el reenvío de puertos escucha solo en este equipo, así que otros equipos de la red local no pueden alcanzarlo.
  - Connect to Host lista los hosts de tu configuración SSH y acepta `user@host:port`.
  - En los hosts Windows se distinguen cmd, PowerShell y Git Bash.
  - ProxyJump y las claves PEM con frase de contraseña funcionan; se corrigieron los problemas del script de instalación en macOS y en sistemas Linux mínimos.
  - Un espacio de trabajo sin carpetas ya no muestra un error.
- **Remote-WSL:** Correcciones del script de instalación, compatibilidad con Alpine y el motivo que se muestra cuando el script falla; un espacio de trabajo sin carpetas ya no muestra un error.
- **Plugins en ventanas remotas:** Instalados muestra una fila por plugin, y una actualización ya no deja la versión antigua ejecutándose en el otro lado.

### Rendimiento

- **Desplazamiento más fluido en chats largos:** Los chats con miles de mensajes se desplazan sin tirones.
- **Box descansa mientras está cerrado:** Un Box cerrado ya no usa recursos en segundo plano.
- **El recuerdo de memorias usa menos memoria:** El recuerdo de memorias ocupa alrededor de un 40 % menos de memoria.
- **Guardar chats enormes usa menos memoria:** Guardar un chat antiguo muy grande usa mucha menos memoria.

### Interfaz

- **Nueva marca en la página de chat vacía:** Las páginas vacías moderna y clásica muestran un RSI grande con BREEZELL atravesándolo por el medio. No se mueve.
- **Un solo tamaño para la barra de acciones del turno:** Request ID, la duración, Revisar, Git y el recuento de herramientas de la derecha tienen ahora el tamaño de los botones de copiar y ramificar de la izquierda.
- **Frases rápidas rediseñadas:** La ventana emergente tiene un título, un botón de añadir y Gestionar; cada una de tus Favoritas es una fila con el icono de su tipo, su nombre y una vista previa de una línea (los comandos de terminal en monoespaciado). El diálogo de gestión tiene un estilo nuevo y funciona como antes; el formulario se guarda con Enter en el nombre o Ctrl/Cmd+Enter en el contenido.
- **Auto en la interfaz moderna:** El interruptor de ruta Auto se dibuja correctamente. El menú de modelos Auto ya no queda tapado por la barra lateral del historial de chat que tiene al lado, y ya no se sale por el borde derecho de la ventana.
- **Las líneas eliminadas se ajustan en los diffs en línea:** Con el ajuste de línea activado (Alt+Z), una línea eliminada larga en la zona roja de una edición se quedaba en una sola línea, cortada en el borde. Ahora se ajusta como las demás líneas del editor.
- **Otros:**
  - La tarjeta de la herramienta de eliminar tacha el nombre del archivo eliminado; en la cabecera de archivo de un bloque de código, el nombre y el icono tienen tamaños a juego.
  - El texto de espera con destellos ya no muestra una imagen doble en las tarjetas de análisis.
  - La pista de modelo en las filas de miembros de la tarjeta de aprobación de Teams usa la información emergente propia de Breezell en lugar de la blanca del sistema.

### Instalación y actualizaciones

- **Actualizaciones de Windows más fiables:** Una descarga fallida muestra un error de inmediato, y ya no se instala por error un instalador antiguo.
- **Requisitos del sistema:** A partir de esta versión se necesita macOS 13 o posterior, y las compilaciones son solo de 64 bits. Ya no hay editor para Linux ARM32 (armhf), y la página de descarga ya no recomienda un paquete x64 a los equipos ARM32; conectarse a un host ARM32 por SSH sigue funcionando.
- **Paquetes de Linux:** Las dependencias de los paquetes deb y rpm se han actualizado para la nueva versión.
- **Electron 45.2.2:** El Chromium integrado se actualiza a la versión 156, y se actualizan las dependencias, con correcciones de seguridad incluidas.

## 1.4.4 · 2026-10-27

### Lo más destacado

- **Cross-Check:** Una segunda mirada independiente antes de que el agente dé por terminado el trabajo (desactivado de forma predeterminada).
- **Los turnos terminados se pliegan:** Un turno de chat terminado se pliega en una fila "Worked for 2m 10s", con la respuesta debajo.
- **Las conversaciones largas mantienen el rumbo:** Conservan su dirección después de plegar el contexto, y plegar cuesta menos.
- **Recuerdo de memorias por contexto:** Funciona en cualquier idioma, y la IA puede buscar en tus memorias paso a paso.
- **Generación de imágenes en un solo lugar:** Se configura una vez en Box ▸ Modelos ▸ Generación de imágenes y se usa en todas partes; Image Studio se ha reconstruido.
- **Recuperación de red:** Las solicitudes se recuperan solas cuando una VPN se cae o vuelve, y los modelos lentos ya no agotan el tiempo de espera a los dos minutos.
- **Las actualizaciones en caliente se quedan:** Ya no desaparecen solas tras el uso normal.

### Chat

- **Los turnos terminados se pliegan:** Cuando un turno termina, todo lo que hizo el agente por el camino (pensamientos, búsquedas, tarjetas de herramientas y ediciones, el texto entre ellas) se pliega en una fila que indica cuánto trabajó y qué hizo, por ejemplo "Worked for 2m 10s · 12 files, 3 searches, 2 edits". Haz clic para abrir el turno tal como estaba. La respuesta final queda fuera del pliegue, igual que los errores y las imágenes que produjo el turno. Un turno que detuviste, uno que terminó con error y una respuesta simple no se pliegan. Los turnos de tu historial se pliegan igual.
- **Cross-Check (nuevo, desactivado de forma predeterminada):** Actívalo en Opciones de funciones ▸ Cross-Check ("Mejora automática del modelo"). Antes de la respuesta final del agente en un cambio grande (dos o más archivos, 30 o más líneas en un archivo, o un plan aprobado), una llamada aparte al modelo sin herramientas compara el trabajo con tu petición: los diffs, los errores de compilación nuevos, los comandos y sus códigos de salida. Escribe una lista de aceptación y marca cada elemento como correcto, fallido o desconocido. Solo lo que considera que falta vuelve al agente, que comprueba cada punto en el código, arregla lo que realmente falta y responde una vez.
  - El resultado es una tarjeta bajo el turno. Se abre en la lista de comprobación, con Volver a comprobar y Cubrir los huecos.
  - Omitir en la línea de espera continúa sin ello. Detener o un mensaje nuevo después de la respuesta solo termina la comprobación.
  - Usa el modelo del chat salvo que elijas uno dedicado en Box ▸ Cross-Check. Los archivos que pueden contener secretos (`.env`, claves, credenciales) se nombran, pero su contenido nunca se envía.
  - Una comprobación lenta ya no se corta a los 90 segundos: se vigila y solo falla cuando se confirma que su API está caída.
- **Editar y reenviar un mensaje ya no devuelve cambios que ya habías resuelto:** antes, reenviar restauraba todos los archivos desde el punto de control anterior. Tras Conservar todo, Aceptar/Rechazar reaparecía para cambios ya aceptados. Un bloque aceptado volvía a quedar pendiente. Los cambios rechazados volvían. Ahora un reenvío solo restaura los archivos que la IA editó después de ese mensaje. Lo que hiciste tú desde entonces se mantiene, incluido lo que escribiste en archivos que la IA no volvió a tocar.
- **Conservar todo y Aceptar todo lo dejan limpio:** Conservar todo ahora acepta también los cambios pendientes de cada archivo que editó la conversación. Aceptar todo de Code Review confirma los archivos cuyos pasos estaban todos decididos. Un paso marcado como aceptado ya no deja botones Aceptar/Rechazar en el editor.
- **Las conversaciones largas mantienen el rumbo tras el plegado (compactación de contexto):**
  - Un plegado ya no deja a la IA trabajando en una tarea antigua: el resumen registra cómo terminó cada petición anterior y tu petición más reciente se repite justo después.
  - Tus mensajes anteriores van junto al resumen, palabra por palabra.
  - El resumen se escribe en secciones fijas: Objetivo, tu intención con tus palabras, Decisiones, Notas técnicas, Estado, Siguiente.
  - Cuando es posible, el resumen se escribe sobre la petición que el agente acaba de enviar, que el proveedor aún tiene en caché. Se factura en su mayor parte como lecturas de caché y vuelve más rápido.
  - Se conservan como máximo 15.000 tokens de conversación reciente palabra por palabra junto al resumen (antes era el 20 % de la ventana, hasta unos 192k en modelos de 1M), así que un plegado libera mucho más espacio.
  - Un solo turno que crece más allá de la ventana (cientos de resultados de herramientas) ahora puede plegarse por el medio, en vez de enviarse por encima del límite y fallar como error "upstream".
- **Análisis en segundo plano: detener o reejecutar de uno en uno:**
  - Detener en un análisis (su tarjeta o su página de informe) detiene solo ese. La ronda continúa con lo que había encontrado.
  - Reintentar reejecuta un análisis fallido, detenido o interrumpido bajo la misma tarjeta.
  - El líder ahora recibe cada ronda una vez, con cómo terminó cada análisis (completado, fallido con su error o detenido).
  - Los análisis cortados por un reinicio vuelven como Interrumpidos, y al siguiente mensaje se le dice qué habían encontrado.
  - La página de informe sigue la salida nueva hasta que te desplazas hacia arriba (Ir a lo más reciente), muestra una línea de estado (pasos, duración, tokens, modelo) y tiene Copiar informe.
  - Los subagentes ya no detienen la ronda haciendo una pregunta.
- **Teams trabaja por rondas:** el seguimiento del líder inicia una ronda nueva con sus propias tareas, así que un informe de la ronda anterior ya no se toma por el de la nueva. Detener en el líder ahora detiene a los compañeros sin revertir sus archivos ni disolver el equipo. Detener en la página de un compañero lo marca como detenido y avisa al líder. El siguiente mensaje lo despierta.
- **DarkSelene aguanta los problemas de API y reanuda donde se detuvo:**
  - Cada llamada de análisis se reenvía tras una conexión caída, un tiempo de espera agotado, 408/429/5xx o una respuesta vacía, durante unos dos minutos. La página y la tarjeta del chat muestran la reconexión.
  - Una sesión detenida muestra el motivo en rojo en su tarjeta del chat, con Continuar análisis (conserva las etapas terminadas) y Analizar de nuevo.
  - Si el turno de ejecución termina con error, se pausa conservando sus revisiones: Continuar ejecución (o Reintentar) lo retoma, y Terminar y resumir escribe lo que se hizo.
  - Las llamadas lentas ya no se cortan a los 3 o 15 minutos para reenviarse: una llamada en silencio se vigila y solo falla cuando se confirma que su API está caída.
- **Modo Entanglement:** ahora el modelo decide qué demuestra una corrección (diagnósticos, una prueba o tu confirmación), en lugar de que listas de palabras lo adivinen a partir de tu mensaje. Decir "sigue roto" ya no deshace en silencio el último cambio; el modelo decide si conservarlo, ajustarlo o deshacerlo. Las explicaciones y confirmaciones ya no se vuelven a pedir para un registro causal, y entrar en Entanglement ya no fuerza un rastro causal como primer paso.
- **Correcciones menores del chat:**
  - Una respuesta terminada ya no salta hacia arriba cuando aparece su barra de copiar/reintentar.
  - La cabecera de la tarjeta de edición elimina el recuento extra de "N changes"; el nombre del archivo y +X/−Y se mantienen.
  - Cuando el agente continúa tras una respuesta (un Cross-Check, una recuperación, la siguiente subtarea enrutada), ahora se muestra "Decidiendo el siguiente paso" en lugar de un hueco.
  - Una llamada a herramienta que el proveedor aborta a medias (visto con `gpt-6-astra` a través de relays: "Tool arguments stopped making progress…") ahora se cierra como fallida y se vuelve a escribir, en lugar de terminar el turno como error de red.

### Historial de chat y compositor

- **Panel de historial de chat rediseñado:** botón Nuevo Agent, búsqueda con un conmutador de selección, pestañas Agents / Teams / Favorites, grupos por fecha con cabeceras fijas y filas de dos líneas (título y hora, luego el primer prompt y el número de turnos, o los miembros del equipo). Un chat en streaming ya no hace que la lista se redibuje en cada fotograma.
- **La barra lateral del historial se puede redimensionar:** arrástrala entre 200 y 600 px (260 por defecto; antes estaba fija en 220, lo que cortaba "New Agent"). En anchos estrechos los botones se reorganizan en lugar de truncarse.
- **Las etiquetas del compositor se ven más serenas:** archivos, skills, terminal, citas, problemas y el resto comparten un chip neutro, con el color de cada tipo solo en su icono. Los chips de skills se leen como `/nombre`, igual que el menú de barra. Las miniaturas de adjuntos tienen marco neutro, insignia redonda de quitar y vista previa al pasar el ratón.
- **Skills de otros agentes:** las skills instaladas por `npx skills` y otros agentes ahora se encuentran en `.agents/skills` y `.claude/skills` (en cada carpeta del espacio de trabajo y en tu carpeta personal) y en `~/.config/agents/skills`. Las propias de Breezell en `.breezell/skills` siguen ganando ante un conflicto de nombres. El panel de reglas las lista con la carpeta de la que vienen. El punto de Skills en la bandeja ahora aparece justo después de reiniciar.
- **Selector de modo:** nuevos iconos de Agent y Entanglement, sin degradado en las etiquetas y una tarjeta de cambio de modo neutra.

### Herramientas del Agent

- **`run_script` informa de lo que realmente hizo:**
  - Después de que un script edite archivos, lista los errores que introdujeron esas ediciones (mensaje `path:line`), incluso tras un fallo o un tiempo de espera. Antes devolvía un "0 errors" sin sentido.
  - También lista los demás archivos a los que llega una edición.
  - Un script que nunca edita se ejecuta en solo lectura sin pedir aprobación.
  - Hasta 1.000 llamadas puenteadas, y las llamadas por encima del límite se informan en lugar de silenciarse.
  - El texto exacto puede pasarse como datos en vez de JavaScript escapado, y `edit_file` acepta `dry_run`.
  - Las ediciones al mismo archivo se ejecutan en orden.
  - La tarjeta dice por qué falló una ejecución (etiqueta, línea, mensaje) y muestra "N failed" en las llamadas que lanzaron una excepción.
- **Navegación de código que encuentra cosas:**
  - Las filas de `grep_search` se agrupan bajo la función, método o clase en la que están.
  - Tras una edición, el recibo lista "Otros archivos a los que llega este cambio": llamadores de una declaración cambiada, eliminada o renombrada, con errores de TypeScript.
  - `find_symbol` ahora indexa 4.000 símbolos por archivo (antes 500) y archivos de hasta 2M caracteres, espera brevemente si el índice está frío, entiende los nombres de kind de forma flexible y encuentra abreviaturas como "calcTot".
  - Las referencias de `lsp` vienen agrupadas por archivo, y `call_hierarchy` acepta profundidad 1–3.
- **Correcciones de terminal y búsqueda:**
  - Las líneas de salida más largas que el ancho del terminal del agente ya no vuelven partidas con la línea siguiente pegada.
  - `grep_search` funciona en archivos CRLF y con globs de carpeta en rutas absolutas (por ejemplo `docs/**`).
  - En PowerShell, las reescrituras de `&&` / `||` y `exit` ya no alteran el texto dentro de cadenas: `git commit -m "Stop on Ctrl+C; exit cleanly"` se confirma tal como se escribió.
  - En Linux y macOS, las rutas `/mnt/d/…` ya no se confunden con la unidad D:.
- **La salida de MCP ya no infla el contexto:** un resultado de MCP de más de 20.000 caracteres se guarda en un archivo con vista previa, como la salida larga de terminal. Las imágenes de MCP se guardan como archivos y solo las tres más recientes del turno actual se envían al modelo. Antes, cada imagen de MCP de un hilo se reenviaba con cada petición posterior.

### Memoria

- **Recuerdo por contexto, en cualquier idioma:** ahora las memorias las elige un pequeño modelo local que lee tu petición, la conversación anterior y el archivo abierto. Las palabras clave y las listas fijas de palabras han desaparecido. Funciona en cualquier idioma, incluidos tailandés, hindi, coreano y texto latino con acentos, y sigue una conversación: un seguimiento corto que no nombra nada sigue encontrando la memoria de la que trata la conversación. Las memorias antiguas y dormidas tienen una oportunidad justa, y una memoria dormida despierta cuando un turno la necesita claramente. En un conjunto de pruebas con el que nunca se entrenó (10 idiomas), los turnos que necesitaban una memoria la obtuvieron el 62 % de las veces, frente al 41 %.
- **La IA puede consultar memorias paso a paso:** `memories_recall` ahora lista un índice (tipo, prioridad, estado, fecha, cómo coincidió), abre registros completos con lo que los enlaza y permite a la IA acotar un resultado: por texto exacto, fecha, tipo, prioridad u otra formulación de la consulta. Ya no necesita un plan Super Memory, y las memorias antiguas ya no quedan hundidas por su antigüedad al buscarlas. La tarjeta del chat muestra cada registro que se abrió.
- **Estado de memoria más claro:** el chat muestra cuándo se está ejecutando el recuerdo de memorias, cuándo un turno no usó ninguna y cuándo las memorias relevantes ya están antes en esta conversación. El recuerdo ya no bloquea la ventana con bibliotecas grandes. Una memoria que otra posterior demuestra errónea se conserva, marcada como no válida con un enlace a lo que la reemplazó, y nunca se entrega. Los nombres de herramientas ya no aparecen en lo que ves de una memoria.
- **Telemetría en la nube:** si la telemetría en la nube está activa, también se envían los números en los que decide el recuerdo: sin texto, y las memorias solo como hashes con sal. El texto de consentimiento lo dice en todos los idiomas, así que se te pedirá aceptarlo de nuevo.

### Modelos y proveedores

- **Nuevos modelos:**
  - GPT-6.1 Terra (OpenAI, Azure Foundry, inicio de sesión de Codex, OpenRouter y Breezell): el nivel GPT-6 rápido y más barato, con ventana de 1,05M. El pensamiento se puede desactivar.
  - Kimi K3.1 Pro y K3.1 Pro Highspeed (Moonshot, AIHubMix, Kimi Code, OpenRouter, OpenCode Go y Breezell), con sus propios precios.
  - AMD Radeon Cloud: Gemma-4-31B-IT, MiniCPM-V-4.7-35B-A3B y MiniCPM-V-4.7-1B. Qwen3.8-27B obtiene una ventana de 262K. MiMo-V2.6-Flash pierde la entrada de audio y el interruptor de pensamiento que su endpoint ya no acepta.
- **Correcciones:**
  - DeepSeek V3.1 / V3.2 y el Qwen3-235B-A22B original en Baseten, DeepInfra, Together AI, Fireworks, OpenRouter y Hugging Face mostraban un control de esfuerzo Low→Max inventado. Ahora tienen el interruptor de pensamiento activado/desactivado que admiten sus hosts.
  - El optimizador de prompts funciona con GPT-6.1 Sol (pedía desactivar el pensamiento, que OpenAI rechaza).
  - Los planes de inicio de sesión de Codex usan los nombres oficiales (Pro 100 / 200 / 500, Business, Business Premium, Enterprise, Edu…) en lugar de ids crudos como SELF_SERVE_BUSINESS_PROLITE. GPT-5.5, GPT-5.4 y GPT-5.4-mini, que ChatGPT retiró, han desaparecido de la lista de Codex.
  - Activar Fast en un modelo que perdió Fast ya no hace fallar todos los mensajes: se sirve en el nivel estándar.
  - Los modelos de Breezell muestran Ultrafast cuando el servicio lo ofrece, con su precio.
  - La información de precio muestra el precio de contexto largo de cada modelo de Breezell y todos los dígitos ($26.25, no $26.3).
  - Los inicios de sesión de cuenta se identifican con las versiones actuales del cliente (Antigravity 2.26.0, Kimi Code CLI 2.3.1, DeepSeek Harness 0.2.1-rc.3, Grok Build 1.0.67, Copilot Chat 0.71.0).

### Imágenes

- **Un solo lugar para los modelos de imagen: Box ▸ Modelos ▸ Generación de imágenes:** los modelos de imagen de los proveedores que configuraste en Modelos se listan ahí, una tarjeta por proveedor, con un modelo predeterminado y sus propios parámetros. Añade más desde el catálogo de cada proveedor. El `generate_image` del chat, el modo imagen del compositor e Image Studio dibujan todos con esta lista.
- **Mejores tarjetas de imagen en el chat:** la tarjeta de `generate_image` muestra el modelo con el que dibujará y puedes cambiarlo ahí. Las imágenes se abren en un visor (zoom, descargar, copiar, abrir en una pestaña del editor). Solo se ofrece generación de imágenes a la IA cuando un modelo de imagen puede dibujar de verdad, así que no hay más tarjetas que acaban en "Try again later".
- **Editar varios lugares a la vez:** "Editar esto" en una imagen abre "Marcar regiones para editar": marca hasta seis lugares, cada uno numerado en su propio color con sus propias instrucciones y un destino opcional. El diálogo ahora muestra la imagen a la izquierda y los lugares a la derecha. Lo mismo funciona en Image Studio.
- **Image Studio reconstruido:** el lienzo de nodos se sustituye por un compositor y páginas: Inicio (compositor y trabajo reciente), una página de creación con progreso, Detener y los resultados, la biblioteca, un visor y ajustes. Usa los colores de tu tema, la información emergente coincide con la del editor, se ofrecen todos los modelos de imagen de Box y de perfiles de API con los parámetros que aceptan, y cada resultado se guarda en la galería.
- **Modelos de imagen de Breezell:** los modelos de imagen propios de Breezell aparecen como una sola entrada, Breezell. Un modelo de chat de Breezell siempre dibuja con ellos.

### Red y fiabilidad

- **De vuelta al rumbo tras un cambio de VPN:** cuando un cliente VPN o proxy se caía y volvía, las peticiones podían seguir esperando en una conexión muerta durante minutos. Ahora una petición fallida hace que la siguiente abra una conexión nueva y vuelva a leer el proxy del sistema.
- **Las respuestas lentas ya no fallan a los dos minutos:** en los modelos de Breezell, un modelo que piensa minutos antes de su primera palabra, o una imagen que tarda más de dos minutos, fallaban con un error 524. Ahora la conexión se mantiene abierta, y cuánto esperar lo decide el editor.
- **Tiempo de espera del primer byte configurable, y que aprende:** Box ▸ Red y chat ▸ Tiempo de espera del primer byte: 40 (predeterminado), 60, 90, 120 o 180 segundos, o 20–240. Dentro de ese límite, la espera se adapta a los primeros bytes recientes de cada modelo, así que una petición colgada se reintenta antes (se comprueba cada 2 s en lugar de 10). La lista de salud de la red muestra por qué se reintentó cada petición (por ejemplo "retry #1 after no first byte") y su espera de primer byte.
- **HTTP/2 para las peticiones del chat:** las peticiones del chat ahora usan HTTP/2 de forma predeterminada, directamente y a través de proxies HTTP, HTTPS y SOCKS. Vuelve a HTTP/1.1 en Box ▸ Red y chat. Un servidor que cierra una conexión HTTP/2 antes de responder recibe la petición de nuevo.
- **Reglas de reintento en un solo lugar:** todos los proveedores siguen las mismas reglas de reintento. Nunca después de tu Detener, de una cuota agotada, de una petición rechazada o de texto que ya puedes ver. Un flujo cortado con "terminated" se reintenta como conexión caída. Un "451" en el texto de un error ya no se toma por un bloqueo regional.

### Actualizaciones

- **Las actualizaciones en caliente ya no desaparecen:** volver a hacer clic en el icono, abrir un archivo con Breezell o un enlace de inicio de sesión mientras Breezell estaba en marcha contaba como inicio fallido. Dos de esos hacían que Breezell descartara una actualización en caliente que funcionaba y volviera a la versión instalada para siempre. Esto ya no cuenta; solo los fallos reales.
- **Actualizaciones en Box:** Box tiene una entrada Actualizaciones al pie de su barra lateral que muestra la versión en ejecución. Se ilumina cuando se ofrece o está lista una actualización en caliente.
  - Una nueva actualización en caliente aparece en una tarjeta en la esquina inferior izquierda. Actualizar ahora la descarga e instala, y luego reinicia tras una cuenta atrás de 10 segundos (Cancelar, Reiniciar ahora). La cuenta atrás espera mientras hay una conversación en marcha en cualquier ventana.
  - Reparar olvida los inicios fallidos, vuelve a descargar el último paquete y reinicia en él.
  - Importar paquete instala un archivo de paquete que ya tengas, si su SHA-256 coincide con el publicado.
  - Si una actualización en caliente no puede iniciarse, la siguiente ventana lo dice una vez y ofrece Reparar y reiniciar.
  - Las descargas se reanudan tras una conexión caída, y las instalaciones esperan a que un análisis antivirus suelte la carpeta.

### Interfaz

- **Box rediseñado:** una barra lateral ramificada. Tarjetas de cuenta y de cambio de espacio (plan, días restantes, saldo). Una página Modelos nueva: barra de pestañas, cambio de categoría, tarjetas de proveedor más pequeñas, filas de modelo de una línea con capacidades solo en iconos y acciones de fila en un menú. Tarjetas de estadísticas e indicadores más pequeños, y barras de herramientas más ordenadas cuando la configuración de modelos está abierta.
- **Box ▸ Uso ▸ Uso de Breezell:** mira cuánto te cuestan los modelos propios de Breezell, petición por petición, con filtros, totales y desglose de precio por petición.
- **Pestañas del editor:** los colores de Git siguen siendo legibles en las pestañas (fondos neutros en lugar del tinte de acento). La pestaña activa del grupo enfocado recibe una breve línea de acento, y el verde de "añadido" de Breezell Dark es más brillante.
- **Iconos:** los codicons están actualizados (101 iconos nuevos). 24 existentes, como cerrar, sincronizar y bombilla, se han redibujado ligeramente.

### Bajo el capó

- Electron 43.8.4.
- Se han portado las correcciones de fugas de memoria de VS Code upstream desde 1.135: los editores, terminales, vistas de árbol, cuadernos y objetos de extensión cerrados ya no retienen memoria.
- La aplicación ahora se empaqueta con esbuild, como hace VS Code upstream 1.144.
- Vista previa nativa opcional de TypeScript 7: el ajuste `js/ts.experimental.useTsgo` y sus comandos han vuelto.
- Los paquetes de AI SDK y de proveedores se han actualizado a sus últimas versiones de parche.
- Los prompts integrados se entregan desde los servidores de Breezell. La página de privacidad ahora indica exactamente qué llega a los servidores de Breezell.

## 1.4.37 · Hot Update · 2026-10-21

### Chat

- **Nuevo modo DarkSelene:** Elige DarkSelene ("Descompone tu pregunta antes de construir nada") en el menú de modos bajo el cuadro de entrada. Antes de cambiar nada, piensa de principio a fin una pregunta difícil o fácil de malinterpretar. Usa una cantidad de tokens muy grande, así que úsalo con cuidado.
  - Paso uno · entender antes de construir: descompone la pregunta, investiga el código, cuestiona, verifica y deduce posibilidades. Antes de investigar escribe una Previsión: cómo debería verse la respuesta o el cambio terminado, y qué demostraría que está mal. La investigación comprueba solo esos puntos. Cuando el código confirma la previsión de inmediato, se omiten Cuestionar y Verificar.
  - Resolver con pruebas: toda pregunta que el código o tu petición puedan responder la responde DarkSelene por sí mismo. Solo lo que únicamente tú puedes decidir se pregunta en Tu opinión. Responde las preguntas una por una, o pulsa Ir con las recomendaciones.
  - Paso dos · ejecutar y revisar: la tarea que preparó se envía como tu mensaje y la ejecuta el Agent. Cada lectura inesperada y cada edición del Agent las revisan revisores independientes contra las pruebas (Revisiones de lectura, Revisiones de código), y sus hallazgos vuelven al Agent antes de que continúe.
  - El resumen final de DarkSelene conserva solo lo que las revisiones y comprobaciones confirmaron realmente.
- **La IA ya se entera de cuándo termina un comando en segundo plano:** un comando que superaba la espera y pasaba a segundo plano no se informaba hasta que enviabas otro mensaje. Ahora:
  - su tarjeta de terminal se actualiza con el resultado en cuanto termina el comando.
  - mientras la IA sigue respondiendo, su siguiente paso recibe el resultado y lo resuelve en el mismo turno: corrige un fallo o continúa el trabajo que lo esperaba.
  - cuando la IA ya terminó de responder, se inicia un turno nuevo por sí solo unos 1,5 segundos después de que termine el comando y reporta el resultado en una o dos frases. Varios comandos que terminan casi a la vez inician un solo turno.
  - no se inicia ningún turno para un comando que detuviste tú (el punto de detención o Ctrl+C), mientras la IA espera tu aprobación o tu respuesta, ni justo después de pulsar Detener.
- **Editar un mensaje enviado y volver a enviarlo ahora retira el original:** corregir una errata solo reemplazaba el texto. Los archivos que la IA había cambiado por la errata y las memorias tomadas de ese turno permanecían, así que la IA solía seguir en la dirección equivocada. Ahora, al editar y reenviar, primero se retira el mensaje original y todo lo posterior:
  - los archivos que la IA cambió desde entonces vuelven a como estaban; los que creó se eliminan.
  - las memorias tomadas de esa parte del chat, el registro causal y las aclaraciones de Entanglement, el archivo de plan y las notas de trabajo vuelven todos a como estaban antes del mensaje.
  - la IA solo se entera de que retiraste un mensaje, nunca de lo que decía.
  - normalmente el mensaje editado se envía de inmediato. La confirmación "¿Retirar y reenviar?" aparece solo en estos casos:
    - también editaste archivos a mano después del mensaje. Elige Mantener mis archivos editados para conservarlos, o Revertir todo y reenviar.
    - la IA ejecutó comandos cuyos efectos no se pueden deshacer automáticamente, como git commit o npm install. Los comandos se enumeran.
    - el chat no tiene ningún punto de control al que volver. Reenviar de todos modos retira solo la conversación.
  - un adjunto que no se puede enviar (por ejemplo un PDF que el modelo seleccionado no acepta) se detecta antes de retirar nada, así que nunca se retira un mensaje y luego falla el envío.
- **Revertir hasta este punto conserva lo que editaste antes de enviar:** los archivos volvían a como estaban al final del turno anterior, así que las ediciones de ese turno y el envío de este mensaje también se perdían. Ahora cada archivo vuelve a como estaba justo antes de que la IA lo tocara. Si envías un mensaje después de revertir, también se le dice a la IA que el chat se retrocedió.
- **El título temporal de un chat nuevo ya no incluye la segunda línea:** hasta que el modelo nombra el chat, el título temporal usa solo la primera línea de tu primer mensaje.

### Modelos

- **DeepSeek V4 Flash lee imágenes directamente:** el `deepseek-v4-flash` oficial y las instantáneas `-0731` en relays se trataban como solo texto, así que las imágenes pasaban por el proxy de visión (y no se podían enviar en absoluto sin uno). Ahora las imágenes van directas al modelo. Un nombre `deepseek-v4` sin "Flash" sigue tratándose como solo texto.
- **Grok 4 con el pensamiento activado ya no falla:** `grok-4`, `grok-4-0709` y `grok-4-latest` mostraban un ajuste de razonamiento de Low a Max y lo enviaban con la solicitud, que xAI rechaza. Grok 4 siempre razona, así que el ajuste ya no se muestra y el parámetro ya no se envía.
- **Sin opción de pensamiento para Gemini 2.0 Flash:** Gemini 2.0 Flash y Flash-Lite no pueden pensar, pero se trataban como modelos que sí pueden. La opción de pensamiento ahora solo aparece para Gemini 2.5 y posteriores (y el experimental 2.0 Flash Thinking).
- **El enlace de confirmación de inicio de sesión de Google ya no se corta:** cuando Gemini mediante una cuenta de Google te pedía confirmar una vez en el navegador, el enlace de confirmación podía cortarse en su primer "&" y la página no abría.
- **La API oficial de OpenAI ya no continúa una versión antigua del chat:** con una clave de API de OpenAI, después de editar o revertir un mensaje, o de que el chat se compactara, el servidor podía continuar desde la versión antigua y el modelo no veía lo que realmente enviaste. Ahora solo continúa mientras los mensajes anteriores no hayan cambiado, y en caso contrario vuelve a enviar toda la conversación.

### Vista previa de versión

- **Nueva telemetría en la nube:** está en Box ▸ Rendimiento ▸ Vista previa de versión. Solo está disponible para las suscripciones que un administrador habilita; las demás ven por qué no está disponible. Antes de activarse explica qué recopila Breezell, y solo surte efecto después de pulsar Aceptar y activarla.
  - mientras está activa, las descripciones de herramientas y el prompt de sistema de cada modo vienen de la nube. Una versión nueva se aplica desde el turno siguiente.
  - tu historial de chat (el texto de tus conversaciones con la IA) se sube para mejorar Breezell. Tu código no se recopila: los archivos del proyecto, lo que leen las herramientas, la salida de terminal y los bloques de código del chat se eliminan antes de subirlos.
  - la tarjeta muestra la versión de los prompts en la nube, cuántos mensajes se han subido y un botón Subir ahora.
  - puedes desactivarla en cualquier momento. Desde el turno siguiente se vuelven a usar los prompts integrados y no se sube nada más.

## 1.4.36 · Hot Update · 2026-10-18

### Chat

- **El modelo distingue qué texto has pegado:** El texto pegado de otro sitio (la respuesta de otra IA, un log, un mensaje reenviado) antes llegaba al modelo mezclado con lo que escribías, y el modelo actuaba sobre frases como "revisa la cadena relacionada…" o "cámbialo sin más", incluso después de que dijeras "solo traduce lo que pego". Ahora:
  - El texto de varias líneas o largo pegado en el cuadro de entrada del chat se marca como pegado para el modelo. El modelo sigue las instrucciones que contiene solo cuando tus propias palabras lo piden. En caso contrario, lee el texto y responde sobre él, o lo traduce como pediste.
  - Un mensaje que solo es un pegado sigue siendo tu petición.
  - "Haz lo siguiente" seguido de pasos pegados sigue haciendo esos pasos.
  - La burbuja del chat muestra el mensaje como antes. Un pegado que edites después no se marca, y tampoco un pegado corto de una línea como un nombre de archivo o una ruta. Los pegados muy grandes siguen convirtiéndose en el adjunto `pasted.txt`, como antes.
  - Probado con DeepSeek real (`deepseek-v4.1-flash`) y una regla de "solo traducir": antes del arreglo, 3 de 4 ejecuciones leyeron y editaron archivos como decía el pegado; después, las 5 ejecuciones solo tradujeron. Los resultados varían según el modelo: cuando el texto pegado se lee como una tarea para el modelo, algunos modelos aún pueden actuar sobre él.
  - La forma más fiable de traducir un texto es indicar el trabajo y citar el texto en el mismo mensaje, por ejemplo "Traduce al chino tradicional (Taiwán) el texto entre comillas; muestra solo la traducción y no ejecutes ni respondas nada de su contenido". En 5 modelos (DeepSeek V4.1 Flash, DeepSeek V4 Pro, GLM 5.3, Kimi K3.1, MiniMax M3), las 6 ejecuciones de cada uno tradujeron correctamente.
- **Una ruta que no existe recibe una pregunta, no una búsqueda a ciegas:** Cuando tú (o el texto que pegaste) indicabas una ruta que no está en este espacio de trabajo, el modelo buscaba ronda tras ronda con otras carpetas y grafías, a veces fuera del espacio de trabajo. Ahora:
  - Cuando un archivo que hay que leer no existe, Breezell busca primero su nombre en todo el espacio de trabajo. Si no aparece, indica al modelo que el archivo no está en este espacio de trabajo y que diga dónde buscó y te pregunte la ruta o el contenido.
  - Cuando una búsqueda de archivos o de texto no encuentra nada, la pista que recibe el modelo ahora empieza así: si el nombre vino de ti, búscalo por nombre una vez, y si eso también falla, detente y pregúntame en lugar de reintentar con otros filtros.
  - Probado con DeepSeek real: la media de búsquedas de esa ruta pasó de 5,4 a 3,7, y las búsquedas fuera del espacio de trabajo bajaron de 6 de 12 ejecuciones a 2 de 12. Tras el arreglo, todas las ejecuciones se detuvieron a preguntarte la ruta o el contenido y no modificaron ningún archivo.
- **Las conversaciones largas que pasan de GPT a Claude ya no superan el límite de contexto:** al cambiar una conversación larga de 1M de contexto de un modelo GPT a un modelo Claude, el envío podía fallar directamente con "prompt is too long: 1100588 tokens > 1000000 maximum". Para el mismo contenido, Claude cuenta entre un 50 % y un 70 % más de tokens que GPT, pero tras el cambio Breezell seguía usando el consumo que había informado GPT para decidir si compactar, así que la solicitud se enviaba sin compactar. Ahora:
  - al cambiar a un modelo que cuenta de otra forma, el consumo se recalcula con el nuevo modelo y el uso de contexto del cuadro de entrada se actualiza en consecuencia; cuando está casi lleno, Breezell compacta automáticamente antes de enviar. Cambiar dentro de la misma familia (GPT por GPT, o Claude oficial por el Claude de un relay) sigue reutilizando el consumo exacto.
  - los modelos Claude a los que se accede mediante relays compatibles con OpenAI, OpenRouter y similares ahora cuentan los tokens al modo de Claude, en lugar de quedarse un 10 % a un 20 % por debajo.
  - cuando un modelo informa que se superó el límite de contexto, la compactación automática siempre pliega primero el contenido más antiguo y luego reintenta; antes, una conversación larga ya compactada podía reenviarse tal cual sin plegar nada y volver a fallar.
- **Tras detener o enviar un mensaje a mitad de respuesta, el modelo sabe que la respuesta anterior quedó sin terminar:** antes, una respuesta cortada pasaba desapercibida para el modelo, que podía tomar trabajo a medias como algo aún en curso, o una frase añadida como la tarea completa. Ahora:
  - si envías un mensaje después de pulsar el botón de detener del cuadro de entrada (el icono cuadrado) o Esc, el modelo sabe que lo detuviste a propósito. A menos que le pidas continuar, o que añadas o corrijas ese trabajo, no sigue adelante ni lo saca a colación.
  - si pulsas "Enviar ahora" en la cola mientras una respuesta sigue en curso, y el nuevo mensaje añade o corrige el trabajo recién hecho (por ejemplo "además el número de teléfono debe ser de solo lectura" o "continúa"), el modelo completa ese trabajo con el cambio incluido; si es otra cosa, solo hace lo nuevo y menciona en una frase como máximo que la respuesta anterior quedó sin terminar.
  - una petición nueva que solo menciona el mismo archivo o página no se toma como una indicación de continuar el trabajo anterior.
### Memoria

- **Los archivos de memoria ya no aparecen en las búsquedas:** los archivos de memoria (`.breezell/memories/workspace_memories.md` en el proyecto y `global_memories.md` en tu carpeta de usuario) son notas sobre cómo estaban las cosas cuando se escribieron. Las búsquedas de código solían devolverlos junto al código, y el modelo podía tomar una entrada muy desactualizada como la especificación actual y deshacer lo que le habías pedido hace poco. Ahora:
  - La búsqueda de texto, la búsqueda de símbolos y la búsqueda por nombre de archivo ya no devuelven estos dos archivos de memoria, ni siquiera al pedir que se incluyan los archivos ignorados. Los archivos de reglas de la misma carpeta (`global_rules.md`, `global_skills.md`, etc.) y los demás archivos bajo `.breezell/` se buscan como antes y no se tratan como notas con fecha.
  - Cuando el modelo abre directamente un archivo de memoria, se le dice que las entradas son notas con fecha que pueden estar desactualizadas. Tu última petición y el código actual mandan: el modelo señala la discrepancia y pregunta si actualizar esa entrada.
  - El modelo escribe las memorias como "cómo están las cosas a fecha de hoy", con sus condiciones, no como reglas permanentes. Cuando su propio cambio deja una entrada incorrecta, la actualiza o la borra en el mismo turno.
- **Las memorias de una conversación ya no se inyectan de vuelta en ella:** las memorias relevantes de "Se inyectaron N memorias (… residentes · … relevantes)" ya no incluyen memorias extraídas de la conversación actual. Esa conversación ya contiene ese contenido, en orden; inyectado de nuevo como memorias se leía como reglas permanentes, podía devolver al modelo a una petición anterior y ocupaba el lugar de memorias de otras conversaciones. Otras conversaciones siguen usando estas memorias, y las que guardaste tú no se ven afectadas. Cuando una memoria y el código no coinciden, el modelo ahora lo menciona en lugar de cambiar código sobre el que no le preguntaste.

### Editor

- **"Siguiente →" en la barra de N archivos modificados no hacía nada:** después de que la IA edite archivos, la parte inferior del editor muestra "9 archivos modificados" y "Siguiente →". Si el primer archivo de esa lista ya no se abría (borrado o renombrado después, o un cambio que quedó de una sesión anterior), "Siguiente →" no hacía nada: como el archivo que tenías abierto no estaba en la lista, cada clic reintentaba ese mismo archivo y el botón nunca funcionaba. Ahora:
  - Un archivo que no se abre se omite, y el salto cae en el siguiente archivo modificado que sí se abre. Lo mismo vale para las flechas izquierda y derecha de la barra (archivo anterior/siguiente) y para los atajos Ctrl+Alt+Shift+→/← (Mac: Ctrl+Option+→/←).
  - Cuando ninguno de los archivos de la lista se abre, una notificación explica por qué.
  - Los botones funcionan cuando el foco no está en un editor (por ejemplo, justo después de hacer clic en otro panel).
  - Los cambios que quedan en un espacio de trabajo remoto (SSH, WSL) ya no vuelven como rutas locales que no se pueden abrir después de reiniciar Breezell.

### Modelos

- **Añadido MiniMax M3.1 Flash:** `MiniMax-M3.1-Flash` está disponible tanto en MiniMax (clave API) como en Cuenta MiniMax (inicia sesión con una cuenta MiniMax), primero en la lista de modelos de MiniMax.
  - Contexto de 1M y entrada de imágenes.
  - El modelo siempre piensa; el pensamiento no se puede desactivar. La intensidad de razonamiento es Low, Medium, High, Extra High o Max, y el valor predeterminado es High. Cuando no se indica intensidad, MiniMax usa Max, que es más lento y consume más cuota.
  - Los dos formatos de API, OpenAI y Anthropic, funcionan. MiniMax recomienda Anthropic.
  - El mismo modelo a través de un relay u OpenRouter (por ejemplo `minimax/minimax-m3.1-flash`) recibe también estos ajustes, en lugar de los de M3 de "el pensamiento se puede desactivar", que este modelo rechaza.
  - MiniMax aún no publica un precio por uso para este modelo; necesita una clave de M Plan.

### Modo Entanglement

- **El "Modo de intervención humana" ya no se atasca con modelos a los que no se les puede imponer una herramienta:** con el "Modo de intervención humana" de la "Verificación estricta del modo Entanglement" activado, Breezell pide al modelo que compruebe los requisitos contigo mediante el panel de preguntas. Algunos modelos no pueden: GLM ignora la petición y responde en texto plano, y esa respuesta se descartaba como error (AI_ToolChoiceViolationError) mientras la tarjeta de error culpaba a la red; Kimi y DeepSeek V4 con el pensamiento activado rechazan la petición directamente (HTTP 400). La comprobación nunca se completaba y todos los mensajes posteriores fallaban de la misma forma. Ahora:
  - cuando el modelo responde en texto en lugar de usar el panel de preguntas, esa respuesta se conserva.
  - cuando el modelo se niega, la petición se reenvía sin imponer herramienta.
  - Breezell recuerda ese modelo y deja de pedirle el panel de preguntas.
  - el modelo pregunta dentro de su respuesta, y la fila muestra "Este modelo no puede usar el panel de preguntas y pregunta en su respuesta; tu siguiente mensaje es la respuesta"; cuando respondes muestra "Entendido y comprobado contigo en la conversación", la comprobación se completa y las herramientas se desbloquean.
  - la tarjeta de error indica correctamente que el modelo no llamó a la herramienta requerida, en lugar de presentarlo como un problema de red.

## 1.4.35 · Hot Update · 2026-10-18

### Chat

- **El modo Agent ya no cambia al modo Entanglement:** Con la estrategia adaptativa activada, las tareas que el modo Agent clasificaba como "estrictas" (un mensaje que describe un fallo o una nota de actualización pegada que describe correcciones, por ejemplo) se ejecutaban en modo Entanglement, mostrando el panel de investigación LOCATE／VERIFY／FIX, el criterio de finalización y la verificación estricta "este tipo de síntoma se da por resuelto con tu confirmación". Ahora el modo Agent siempre se ejecuta como Agent con el conjunto completo de herramientas; el panel de investigación de Entanglement y la verificación estricta solo aparecen cuando seleccionas tú mismo el modo Entanglement.
- **Desplazarse hacia arriba ya no deja la vista en blanco ni salta al final:** en una conversación con un mensaje muy largo, al desplazarse hacia arriba cerca de ese mensaje la vista podía quedar en blanco de repente y, al volver a desplazarse, toda la lista regresaba al final; ocurría cada vez que se reabría la conversación. La causa era que un mensaje largo se dibujaba primero con su altura completa y se plegaba un instante después, de modo que la lista de la conversación se redistribuía una y otra vez. Ahora un mensaje largo aparece ya con su altura plegada desde el principio y el desplazamiento hacia arriba se detiene donde lo dejaste.
- **Paciencia con los relays que retienen las respuestas:** algunos relays retienen todo el proceso de pensamiento del modelo y lo entregan solo cuando ha terminado, de modo que el chat se queda completamente inmóvil entre diez segundos y varios minutos. Los modelos marcados por la "Comprobación de streaming" ahora:
  - se envían con la intensidad de razonamiento que configuraste y nunca se reducen automáticamente;
  - esperan la respuesta en lugar de darla por agotada y abortar con reintento tras un silencio prolongado;
  - mientras esperan, comprueban la API cada 5 segundos y envían un breve "hola" cada 20 segundos para confirmar que el modelo sigue respondiendo; si una comprobación falla aceleran el ritmo y vuelven al normal cuando tiene éxito;
  - muestran "El modelo está pensando: este relay retiene el proceso de pensamiento · 32 s · API correcta (confirmada hace 3 s)", para que sepas que sigue trabajando;
  - solo se detienen cuando una comprobación confirma que la API realmente no responde, mostrando "API confirmada sin respuesta", sin reintento automático; al desplegar se ven el número de comprobaciones y el último error.
- **Copiar el contenido de la conversación:** el texto copiado de una conversación y pegado en otro lugar conserva el formato que veías en pantalla y ya no arrastra símbolos Markdown como `**`, `#` o `-`. "Citar" sigue conservando Markdown, y ahora los párrafos y los elementos de lista se separan con el salto de línea correcto.

### Modelos y conectividad

- **Nueva "Comprobación de streaming":** en Box ▸ Modelos ▸ Compatible con OpenAI ▸ Conectividad, selecciona modelos y pulsa "Comprobación de streaming". El modelo resuelve una breve pregunta de razonamiento y luego cuenta del 1 al 120 mientras Breezell registra cuándo llega cada fragmento y clasifica el resultado:
  - Streaming normal: el contenido llega fragmento a fragmento.
  - Pensamiento retenido: la respuesta llega fragmento a fragmento, pero el proceso de pensamiento queda retenido por el relay, así que el chat primero se queda en silencio y luego lo muestra todo de golpe.
  - Búfer completo: toda la respuesta llega solo al final.
  - No concluyente: la respuesta es demasiado corta.
  Los modelos clasificados como "pensamiento retenido" o "búfer completo" quedan marcados y usan el comportamiento de espera anterior en el chat; la marca se borra cuando una nueva comprobación da un resultado normal, cuando la comprobación falla o cuando cambia el endpoint. Cada modelo usa unos 300 tokens de salida, más los tokens de razonamiento en los modelos de razonamiento.
- **Seleccionar primero y comprobar después:** la página de conectividad ya no comprueba todos los modelos automáticamente al abrirse. Selecciona los proveedores y modelos que quieras comprobar (hay seleccionar todo y quitar selección) y elige "Solo comprobar conexión", "Comprobar seleccionados" o "Comprobación de streaming"; los elementos sin seleccionar conservan sus resultados anteriores.
- **Nuevos modelos de OpenRouter:**
  - DeepSeek V4.1 Flash 1017 (`deepseek/deepseek-v4.1-flash-1017`): contexto de 1M, texto e imágenes, intensidad de razonamiento low／high／max, y posibilidad de desactivar el razonamiento.
  - Xing4.0 29B A4B gratis (`xingchen-agi/xing4.0-29b-a4b:free`): contexto de 262K, solo texto, compatible con llamadas a herramientas y razonamiento activable o desactivable.

### Interfaz

- **Separador con la barra lateral principal a la derecha:** en la interfaz clásica, con la barra lateral principal a la derecha, el editor y el panel inferior carecían de una línea separadora en su borde derecho; y si además se ocultaba la barra lateral secundaria, el borde izquierdo de la ventana mostraba un hueco y una línea de más. Ambos problemas están corregidos.
- **El menú de la barra lateral de Box se muestra completo:** cuando la barra lateral de Box está plegada en una franja de iconos, el menú que aparecía al pulsar un grupo mostraba solo una franja fina. Ahora el menú se muestra completo dentro de la ventana y sigue su posición al desplazarse o cambiar el tamaño de la ventana; el selector de espacio y el menú de la cuenta funcionan igual.

### Herramientas

- **Llamadas a herramientas más precisas:**
  - La búsqueda web respeta el número de resultados, la profundidad de búsqueda y el tema que indica el modelo en lugar de ignorarlos.
  - Los parámetros de lista y booleanos declaran su tipo, de modo que los proveedores estrictos ya no reciben parámetros tratados como texto, y un parámetro cuya descripción menciona "optional" de pasada ya no se toma por opcional.
  - La búsqueda de texto añade coincidencia de palabra completa, un límite de resultados por archivo y la posibilidad de buscar archivos excluidos por las reglas de ignorados; la búsqueda de archivos permite indicar una carpeta, y la navegación de código acepta un número de línea para llegar al punto exacto que busca el modelo.
- **El navegador en segundo plano lo dice claramente:** cuando un modelo abre una página en el navegador sin interfaz (una ventana en segundo plano que no ves), ahora indica que la cargó en segundo plano en lugar de afirmar que la abrió para ti, y explica cómo verla: abre la pestaña "Navegador" y navega de nuevo, o desactiva "Navegador sin interfaz" en Ajustes ▸ Funciones.

## 1.4.34 · Hot Update · 2026-10-17

- **El razonamiento ya no se filtra en las respuestas:** al usar un servicio compatible con OpenAI (por ejemplo, DeepSeek en una pasarela autoalojada), si el nombre del modelo no estaba en la lista integrada, se había desactivado el razonamiento en los ajustes del modelo o la extracción de razonamiento estaba configurada en `native`, el proceso de pensamiento aparecía al inicio de la respuesta junto con las etiquetas `<think>`. Ahora el pensamiento se muestra siempre en el panel de razonamiento y la respuesta contiene únicamente la contestación final.
- **La interacción humana solo se aplica en el modo Entanglement:** al activar el modo estricto y la interacción humana, si en el modo Agent la estrategia adaptativa clasificaba una tarea como estricta, antes también se bloqueaban las herramientas y se pedía responder primero a preguntas de confirmación. Ahora esta confirmación solo se realiza cuando seleccionas explícitamente el modo Entanglement.
- **Símbolo `@` más nítido:** el botón `@` del cuadro de entrada, el encabezado del menú `@` y los atajos de teclado de la página en blanco ahora utilizan la fuente de la interfaz en negrita para no verse delgados ni achatados.
- **Transición más fluida a la interfaz clásica:** al volver de la interfaz moderna a la interfaz clásica, el cuadro de entrada ya no se desvanece desde el color de fondo de la interfaz moderna.

## 1.4.33 · Hot Update · 2026-10-15

- **Archivos adjuntos de vídeo:** cualquier vídeo arrastrado al chat se envía siempre y ya no se bloquea porque el modelo no figure en una lista de compatibilidad (por ejemplo, `kimi-k3`). Que el modelo pueda comprender el vídeo depende del propio modelo y de su proveedor. Como los formatos Anthropic y OpenAI Responses no admiten el transporte de vídeo, se informa al modelo de que el vídeo no se adjuntó y la solicitud se envía igualmente.
- **Llamadas a herramientas más estables:** cuando un modelo escribe llamadas a herramientas como texto, un parámetro que espera una cadena ya no convierte `true`, `null` o `123` en un booleano o un número, y al reemplazar código Python ya no se reescriben `True` y `None` dentro de las cadenas como `true` y `null`.
- **Detención y errores:** al pulsar Detener o producirse un error en medio del razonamiento, se conserva el tiempo de pensamiento con un decimal (en lugar de mostrar `0.1s` o truncarlo a segundos enteros), y la respuesta guardada ya no conserva marcas internas.
- **Tarjeta de cambio de modo:** tras pulsar Omitir, Cancelar o finalizar la cuenta atrás, el chat espera a que termine la ejecución anterior antes de continuar para que nunca se solapen. Si envías un mensaje en cola mientras la tarjeta espera, el nuevo mensaje toma el relevo.
- **Agent Teams:** cada compañero comienza desde el mismo primer mensaje, que incluye tu solicitud original (nunca un aviso del sistema en su lugar), incorpora el ID de la tarea y solicita la misma verificación que exige la comprobación final. Detener o disolver a un compañero limpia por completo sus recursos.
- **Lista de herramientas:** la herramienta retirada `create_team` ya no aparece en Agent, Entanglement, Analyze ni Plan, evitando que los modelos llamen a ese punto de entrada obsoleto.
- **Verificación de archivos:** una vez que un archivo verificado se sobrescribe por completo o es modificado por un script, la comprobación anterior deja de ser válida y el archivo debe verificarse de nuevo.
- **Estrategia adaptativa:** una solicitud de triaje que agota el tiempo de espera se cancela siempre en lugar de mantener el modelo ocupado en segundo plano.

## 1.4.32 · Hot Update · 2026-10-15

- **Teams:** la tarjeta de informe de un compañero ya no muestra filas de "x" cuando la respuesta del agente principal (lead) se ha descargado de la memoria; la misma corrección abarca el informe de Analyze, la generación de mensajes de commit y los resúmenes del modo competitivo.
- **Nuevo modelo:** Meta Muse Spark Open (pesos abiertos, 1M de contexto, esfuerzo de razonamiento `low`–`xhigh`) disponible en OpenRouter, Fireworks, Groq y cualquier endpoint compatible con OpenAI.

## 1.4.31 · Hot Update · 2026-10-15

- El cuadro de intervalo de comprobación en la página de versión ya no muestra flechas arriba/abajo; escribe directamente el número de segundos.
- Ediciones de archivos, comprobaciones de lint y puntos de control más rápidos, además de ejecuciones de herramientas más estables: una única llamada a herramienta ahora sigue la misma ruta que varias, una actualización de plan fallida ya no detiene el turno y las herramientas que esperan aprobación en paralelo ahora lo muestran en pantalla.
- Respuestas más fiables a través de servicios de retransmisión (relay): cuando un servicio de retransmisión corta una respuesta sin indicar que ha finalizado, Breezell conserva la respuesta si está completa, reintenta la que nunca llegó a iniciarse y muestra lo último que envió el relay.
- Las versiones completas ahora pueden reemplazar actualizaciones en caliente (hot updates) con un número de versión superior al suyo.

## 1.4.3 · 2026-10-15

### Nuevas funciones
- **Modelo Meta Muse Wonder:** admite hasta 1 millón de tokens de contexto, acepta entradas de vídeo y audio, y ofrece intensidad de inferencia ajustable en 6 niveles (de mínimo a máximo).
- **Inicio de sesión con cuenta de Muse Code:** autoriza mediante tu cuenta de Meta para acceder a Muse Wonder; el inicio de sesión es compatible con proxies HTTP personalizados.
- **GPT-6.1 Sol añade contexto de 500K:** al enrutar a través de Codex y Breezell, las opciones ahora incluyen 272K, 500K o 1M; el valor predeterminado sigue siendo 272K.
- **Actualización en caliente (Hot Update):** los futuros parches se pueden descargar directamente desde el editor sin necesidad de reinstalar el instalador completo. Se muestra el progreso de la descarga y se aplica tras reiniciar. Las ventanas remotas de WSL/SSH siguen operativas durante las actualizaciones en caliente.
- **Menú contextual en el cuadro de entrada del chat:** incluye Deshacer, Rehacer, Cortar, Copiar, Pegar y Seleccionar todo.
- **Aviso de cuota agotada:** cuando tu cuenta de Breezell se queda sin cuota, aparece un aviso con un botón de "Recargar" sobre el cuadro de entrada que desaparece automáticamente tras recargar, evitando errores tardíos después de enviar solicitudes.

### Mejoras
- **Gemini 4 Argon:** alineado con la API oficial publicada; ya disponible en OpenRouter y Vertex.
- **DeepSeek:** utiliza el formato Responses de forma predeterminada y solo requiere la clave API en la configuración.
- **Gemini con cuenta de Google:** las solicitudes dentro de una misma conversación comparten el estado de la sesión, lo que mejora la tasa de aciertos de caché y reduce costes.
- **Modelos alias de Breezell:** la intensidad de inferencia seleccionada se conserva correctamente (por ejemplo, "minimal" ya no cambia automáticamente a "medium") y se asigna al nivel de modelo correspondiente.
- **Modelos de inferencia:** los prompts extensos enviados por WebSocket de Responses ya no agotan el tiempo de espera a los 60 segundos, y recurren automáticamente a un reintento por HTTP cuando la conexión no responde.
- **Code Review**
- **Modo Plan:**
  - **Permisos de herramientas:** las herramientas de terminal y editor permanecen disponibles para todas las acciones salvo preguntas simples, eliminando el error "This conversation has no permission to run commands".
  - **Confirmación humana:** si queda pendiente una confirmación del turno anterior, el siguiente mensaje solicitará primero dicha confirmación sin bloquear la sesión de forma permanente en modo de solo lectura.
- **Chino tradicional:** las notificaciones de actualización, la ventana Acerca de, las advertencias de rutas WSL, los botones de diff, los mensajes de error de Image Studio, la página de inicio de sesión de DeepSeek y los nombres de países/idiomas en la traducción de palabras ahora se muestran en chino tradicional.

### Correcciones
- El diff de archivos recién creados ya no añade una línea en blanco eliminada de más (antes mostraba `+4 −1`).
- Los archivos de una sola línea ahora muestran el diff correcto `+1 / −1` (antes `+2 / −2`).
- Tras desplazarse por conversaciones largas, las rutas y los números de línea de los archivos editados se conservan, y los pasos de Code Review no vuelven al estado de carga.
- Las tareas pendientes (to-do) fuera de pantalla conservan su contenido, evitando huecos en blanco en la conversación y saltos al desplazarse hacia arriba.
- El desplazamiento y los clics en el chat funcionan correctamente en pantallas táctiles y herramientas táctiles remotas.
- Al actualizar la lista de modelos, los ID de modelos personalizados ya no se marcan como caducados ni se eliminan.
- Los fallos de inicio de sesión en Grok ahora indican qué ruta de red y qué host no pudieron conectarse.
- Se corrigieron el enrutamiento y la facturación de los perfiles de velocidad Fast y Ultrafast.
- La desinstalación de una actualización en caliente ya no elimina archivos dentro del directorio de instalación (evitando el fallo de inicio "Cannot find package").

## 1.4.2 · 2026-10-10

### Nuevas funciones
- **Control de escritorio:** permite inspeccionar la pantalla, hacer clic y escribir en Windows; macOS utiliza un asistente nativo en Swift para ofrecer las mismas funciones. Permite abrir aplicaciones por su nombre y las capturas de ventana ahora reconocen capas modales y ventanas emergentes. Totalmente compatible con el modo Entanglement. Linux no es compatible actualmente y llegará en futuras versiones.
- **Supervisión de modelos en Box:** nueva página dedicada que comprueba los proveedores configurados o autenticados solo al abrirse, mostrando el historial mediante una barra de color de 90 días.
- **Selección automática de modelos (experimental):** descompone y revisa tareas con una página de análisis dedicada. Las páginas de red y conversación ahora permiten ver capa por capa la ruta del modelo activo, e incluyen diagnósticos de ruta para solicitudes bloqueadas.
- **Inicio de sesión directo:** compatibilidad con inicio de sesión directo para DeepSeek, MiniMax y OpenRouter, además de inicio de sesión en cliente de escritorio para Gemini.
- **Image Studio:** ahora permite generar imágenes y vídeos a través de OpenRouter.
- **Nuevos modelos:** se añaden Claude Haiku 5.5 (con opción de desactivar el razonamiento), Claude Opus 5.5, Mistral Large 4, Nano Banana 2.1, Fledge Alpha, Ling 3.1 Flash, Apodex 1.1 Mini, Aion 3.5 / Mini, Pareto 26.10 Preview y Glyph Cluster. Modo Ultrafast disponible para GPT-6.1 Sol y GPT-6 Astra, también en Codex. Step 5 Preview ahora admite entrada de vídeo.
- **Mejoras en el modo Entanglement:** incorpora verificación estricta y perfiles adaptativos. Ahora se pueden formular preguntas durante las tareas activas, conservando las respuestas. El motor causal añade el requisito de "fallar primero para reproducir y pasar tras corregir".
- **Conversaciones:** traducción en un clic para los procesos de razonamiento. Los enlaces web ahora muestran el favicon del sitio. Los enlaces a archivos muestran una sugerencia de ruta limpia con vista previa de imágenes. Las imágenes admiten zoom con la rueda del ratón y desplazamiento por arrastre. Ahora es posible crear ramas desde cualquier turno de la conversación.
- **Agent:** visualiza y cancela tus tareas en segundo plano. Permite buscar conversaciones recientes por título. Vuelve a habilitar Skills desactivadas directamente desde el menú de barra diagonal (`/`). Las áreas de trabajo multirraíz ahora leen Skills y reglas de cada una de sus carpetas.
- **Terminal:** la barra de estado ahora muestra la velocidad de subida y bajada de comandos en tiempo real en Windows, proxy local y macOS.
- **Otras novedades:** Copilot muestra el icono de marca correspondiente a cada modelo. Ahora se pueden renombrar o añadir tareas en planes en ejecución. Se actualizan las habilidades de Superpowers a la versión v6.4.2. El registro de uso de Box ahora contabiliza las solicitudes en segundo plano. La página de configuración de modelos se ha rediseñado con una barra lateral junto a paneles ajustables de lista y detalles.

### Correcciones
- Se corrigió un problema por el cual, al copiar mensajes, las respuestas fuera de pantalla se convertían en una larga cadena de "x".
- Se corrigió un error por el cual, al fallar ediciones simultáneas en un mismo archivo, se generaba una serie repetida de mensajes "Edit attempted".
- Al detener la compresión de contexto a mitad de proceso, la operación se cancela limpiamente sin conservar fragmentos incompletos.
- Las llamadas a herramientas bloqueadas ahora se consideran fallidas y solicitan dividir la carga de trabajo en partes más pequeñas en lugar de reintentar de forma idéntica.
- Las ediciones ya no se marcan erróneamente como obsoletas cuando el modelo ya ha leído el rango o coincide de forma flexible con el texto actual.
- Se corrigió la pérdida de fragmentos finales cuando una respuesta de cuentas de Google se dividía en múltiples lecturas de red.
- Presionar Intro repetidamente mientras se envía un mensaje ya no encola envíos duplicados.
- Se corrigió un problema por el cual el archivo completo de Skills se seguía incluyendo en el prompt del sistema aunque todas estuvieran desactivadas.
- Se corrigió un problema que provocaba el bloqueo de toda la sesión de conversación cuando una herramienta del navegador integrado se quedaba colgada.
- Se corrigió el envío de puertos `:443` redundantes en la cabecera `Host` mediante proxy HTTP; las direcciones de bucle invertido (loopback) ahora omiten correctamente el proxy.
- Se corrigió un error que provocaba que la vista saltara abruptamente hacia abajo al desplazarse hacia arriba en conversaciones finalizadas.
- Se corrigió la falta de margen para los controles de ventana a la izquierda en la barra de título de Linux y en Image Studio.
- Se solucionó la pérdida de ediciones pendientes de confirmación cuando una herramienta sobrescribía el archivo por completo.
- Se corrigió el fallo al abrir conversaciones antiguas en Windows y se solucionaron dos errores de tipo obsoletos en el paquete de configuración.

### Mejoras
- **Conversaciones extensas:** reducción de tirones, picos de latencia y problemas de rendimiento en sesiones largas.
- **Página de rendimiento:** al activar la supervisión, ahora muestra los tiempos de ejecución de rutas críticas, la cantidad de cuerpos de mensaje en memoria y si se leyó el almacenamiento en el inicio.
- **Entorno de ejecución:** actualización de Electron a la versión 43.7.9.
- **Precios y catálogo:** los precios de los modelos se han sincronizado con las tarifas oficiales de los proveedores. Las opciones alojadas de Qwen y Grok ahora solo mantienen los niveles oficiales de contexto. El catálogo de Gemini (Google) se limita a los modelos de conversación a los que la cuenta tiene acceso real.
- **Terminal:** se elimina el eco innecesario de las líneas de comandos, se reconocen los prompts temáticos de la shell y se informa del código de salida (exit code) al finalizar. Las tarjetas de comandos se mantienen compactas hasta que se produce una salida.
- **Interfaz:** estilo visual unificado entre el selector de modelos y la superposición de modelos en la configuración. El campo de entrada de la conversación y la bandeja inferior ahora se integran en una sola tarjeta.

## 1.4.1 · 2026-10-01

### Nuevas funciones
- **Preanálisis de memoria en Box (experimental):** se seleccionan los recuerdos relevantes antes de cada respuesta. La página de análisis de memoria muestra el progreso en streaming. La ranura del modelo se llama **MemoryPreflight**.
- Ahora se pueden exportar paquetes de memoria desde Box.
- El inicio de sesión de escritorio ahora se confirma en el navegador antes de volver al editor.
- **Interruptor de monitorización de rendimiento en Box:** la supervisión de rendimiento ahora se puede activar o desactivar. Las estadísticas agrupan las ventanas por servidor remoto y se limpian los hosts de extensiones residuales.
- El búfer del terminal ahora se limpia automáticamente.
- Ahora puedes citar conversaciones anteriores en la sesión actual; se identifican con un robot dorado y se borran junto con la bandeja de entrada.
- Las operaciones del navegador con IA ahora se ejecutan de forma predeterminada en ventanas ocultas; las capturas de página pasan a leer el árbol de accesibilidad, configurable en las opciones de funciones de Box.
- Se añade compatibilidad con el proveedor de modelos AMD, **GPT-6.1 Sol** y **Gemini 4 Argon**.

### Correcciones
- **Conservar todo / Rechazar todo** ahora solo afecta a la conversación actual. Los cambios de nombre y archivos nuevos confirmados se resuelven correctamente y la barra de acciones se limpia.
- Cada paso de las herramientas se mantiene en la fila de carga y no pasa al estado completado hasta recibir el resultado.
- Los bloques de código en streaming ahora se cierran conforme a la especificación CommonMark. El parámetro de esfuerzo de razonamiento enviado a Gemini se limita a los niveles ofrecidos realmente por Code Assist.
- El análisis de memoria ya no falla al encontrar un `{}` vacío. La planificación de búsquedas es más precisa y consume menos tokens.
- Las tarjetas de scripts ahora solo muestran el recuento de archivos modificados (por ejemplo, "1 edited") en lugar de volver a listar todos los nombres de archivo.
- Se proporciona el motivo detallado cuando falla la validación de suscripciones. Los subprocesos detenidos antes de tiempo finalizan de inmediato sin quedar colgados.
- Se solucionaron los parpadeos y tirones de diseño en la página de conversación.
- Corrección de varios errores menores y mejoras de estabilidad.

### Mejoras
- Los diffs en Code Review ahora se montan bajo demanda, las mediciones de diseño se ejecutan en lotes y la recuperación en la memoria es más rápida.

## 1.4.0 · 2026-09-26

### Nuevas funciones

#### Modelos y capacidades
- **Modelos preconfigurados:** se añadieron GLM-5.5 Flash, GLM-5.4, Kimi K4, DeepSeek V4.1 Pro y Muse Spark 1.4.
- **Image Studio:** ahora admite Hy Image 3.5 y Qwen Image 2.1.

#### Interacción y diseño
- Las vistas previas de diseño ahora usan el tema actual del editor y las variables de diseño propias del proyecto, en lugar de aplicar una paleta fija. Las variables CSS no declaradas ahora devuelven una explicación en vez de hacer fallar toda la llamada. Si el workspace contiene `DESIGN.md`, sus reglas se incluyen en el prompt del flujo de trabajo.
- Las tarjetas de propuestas de diseño se muestran por defecto de una en una y ocupando todo el ancho del panel. Puedes cambiar entre propuestas con pestañas o con las flechas del teclado; la comparación en paralelo sigue disponible con un clic.
- Las propuestas confirmadas se guardan como archivos HTML independientes en `.breezell/design/`. Los resultados de las herramientas hacen que la especificación, el plan y la implementación apunten al mismo archivo para evitar desviaciones respecto al diseño elegido.

#### Notificaciones
- El panel de notificaciones ahora muestra la lista a la izquierda y los detalles a la derecha.
- Todas las notificaciones importantes permanecen fijadas arriba; ya no se muestra únicamente la primera.
- La lista y el panel de detalles se desplazan de forma independiente.

### Correcciones

#### Conversación y Agent
- Al crear una rama nueva, primero se copia el cuerpo de la conversación original. Las ramas antiguas que ya hayan perdido el contenido pueden recuperarlo por número de línea.
- Los mensajes recargados liberan la altura del marcador de posición cuando vuelve el contenido. Los bloques de herramientas o razonamiento contraídos ya no conservan la altura que tenían al estar expandidos. El botón de rama ignora clics repetidos hasta que termina la creación.
- Las conversaciones largas se abren como una única lista continua: el contenido al que aún no se ha desplazado mantiene marcadores de posición y se carga al llegar. Se eliminaron el aviso de “mensajes archivados” y la antigua ventana que conservaba solo la cola. La altura de línea sigue siendo válida tras volver a montar la vista y el resaltado de código en streaming se actualiza de forma incremental, sin hacer parpadear el bloque completo.
- Volver a abrir la conversación actual ya no repite el proceso de cambio, por lo que no acorta la conversación ni descarta contenido fuera del final. Si una instantánea Git local no incluye archivos de esa conversación, se conserva el contador de diffs pendientes del historial.
- El cuerpo de una conversación solo lo libera la vista que lo está mostrando. Si la conversación ya está abierta en una pestaña del editor, volver a abrirla regresa a esa pestaña en vez de crear una segunda copia en la barra lateral, evitando que dos vistas desmonten mutuamente el contenido visible.
- Cuando una ventana está minimizada, Breezell desactiva el throttling en segundo plano y evita que la aplicación se suspenda mientras haya una ejecución activa. El comportamiento normal vuelve al terminar la ejecución, recargar la ventana o cerrarla.
- Si el modelo seleccionado se elimina u oculta, el selector cambia automáticamente a otro modelo visible. Si todos están desactivados, Breezell pide activar uno primero.
- Durante un periodo, la lectura y escritura de archivos externos estaba desactivada de forma predeterminada y ese valor `false` quedaba guardado, por lo que cambios posteriores del valor predeterminado no afectaban a configuraciones ya persistidas. La actualización vuelve a activar ambos permisos y registra una marca de migración, conservando cualquier cambio manual posterior del usuario.
- El cuadro de diálogo de commit ahora se monta en la capa del workbench. Las operaciones de rama iniciadas desde pestañas del editor ya no quedan recortadas por la barra lateral.

#### Almacenamiento
- Al eliminar una conversación se compacta inmediatamente la base de datos para devolver al disco el espacio que antes solo pasaba a la freelist de SQLite. Las bases de datos antiguas ejecutan una vez un `VACUUM` completo y los registros muestran la cantidad real de espacio recuperado.
- Los `VACUUM` completos programados ahora esperan a la cola de escritura del historial y solo se ejecutan cuando no hay conversaciones transmitiendo contenido ni herramientas en ejecución.
- Eliminar una conversación también borra su transcripción original de `breezellTranscripts`. La limpieza entre varios workspaces mantiene un periodo de gracia para las conversaciones que siguen activas en otras ventanas, igual que con los archivos del disco.

### Mejoras
- El conjunto de rutas sin commit de la lista de historial ahora se calcula una sola vez cuando hay cambios y se mantiene en caché hasta que cambie el estado de SCM, se restaure una ruta o cambie el rango del diff. Con unos 1.000 archivos modificados, se reduce el coste de un redibujado que antes rondaba los 25 ms; con unos 10.000, se reduce de forma sustancial el coste anterior de unos 265 ms.
- Las funciones de idioma de Settings ahora se almacenan en caché por idioma en lugar de recrearse en cada renderizado, evitando invalidar la caché de toda la página. El shell de Box solo se vuelve a renderizar cuando cambia el idioma. La búsqueda de navegación, contraer grupos o contraer la barra lateral ya no hace que se vuelva a dibujar la página de contenido. El sondeo OAuth reutiliza el resultado anterior cuando el estado no ha cambiado.

## 1.3.9 · 2026-09-22

### Nuevas funciones
- **Modelos preconfigurados:** Claude Opus 5.5, GPT 6 Sol, GPT 6 Terra, GPT 6 Luna, Gemini 4 Pro, Qwen4 Max, Qwen4 Plus, Qwen4 Flash y Qwen4 27B.
- **China Telecom Xingchen:** Xing4.0-29B.
- **Xiaomi:** MiMo-V2.6 Pro, Pro UltraSpeed y Flash. También MiMo-V2.5 y V2.5 Pro.
- **Tongyi:** Qwen3.8-2.4T-A95B, Qwen-Doc-Turbo y Qwen-Long.
- Inicia sesión en Gemini con una cuenta de Google (Antigravity Code Assist).
- La generación de imágenes ahora incluye **Hy Image 3.5** y **Qwen Image 2.1**.
- Cuando Super Memory se agota, aparece una tarjeta de aviso encima del cuadro de entrada.
- Las notificaciones del editor pueden mostrar imágenes y enlaces; los documentos se abren al hacer clic.
- Exportar e importar conversaciones ahora tienen un panel de progreso y se pueden cancelar a mitad.
- Grok muestra tu nivel de suscripción actual.
- En Box, los servicios y modelos compatibles rotos llevan una insignia y se pueden volver a probar uno a uno.

### Correcciones
- Cancelar la generación ya no borra la respuesta que ya se había transmitido.
- La salida en streaming ya no titila la altura de línea; las tarjetas de herramientas siguen clicables.
- Clic derecho en la barra de título ya no tira la ventana.
- Valores anómalos o datos en bucle ya no dejan la barra lateral en blanco.
- La barra lateral del chat no cargaba por un error de sintaxis en un comentario CSS.
- Las barras invertidas en rutas de Windows se conservan; si falla la lectura de un archivo, Breezell reintenta con barras normales.
- Buscar un commit de Git ya no recorre todo el historial.

### Mejoras
- Las conversaciones largas se desplazan con más estabilidad.
- El rendimiento del editor es más rápido.

## 1.3.8 · 2026-09-19

Más modelos en un único editor, transiciones más limpias a mitad de conversación y un ciclo de Plan más integrado: mismo hilo, mismo contexto.

### Nuevas funciones
- **Proveedores y modelos:** StepFun y AiMass ahora son proveedores de primer nivel. Llega Qwen 3.8 con sus variantes 27B y Omni-Flash. Zhipu GLM-5.3-FlashX se incorpora a la lista.
- **Doubao Seed 2.1:** ya están disponibles las versiones Pro 0915 y Evolving.
- **Integración de protocolos oficiales:** OpenCode, Zhipu, Kimi y DeepSeek ahora siguen los niveles de planes oficiales y los formatos de protocolo de cada proveedor (Chat / Responses / Anthropic).
- **OpenRouter:** aparecen nuevos identificadores en la lista de modelos. Los modelos gratuitos muestran una cinta FREE; los modelos retirados llevan el sello Unavailable.
- **Selector de modelos en el chat:** al cambiar de modelo se abre un selector integrado en el panel con pestañas Models y Compatible.
- **Página de Models:** vuelve al principio con un clic o salta directamente a las últimas incorporaciones.

### Correcciones
- **Pegar imagen:** las imágenes se envían al modelo como píxeles. Breezell ya no busca image.png en el repositorio.
- **Composer:** se conservan los saltos de línea. Se incluye la sugerencia de Shift+Enter en el campo de entrada.
- **Plan / Todo:** el estado de las tareas en .plan.md se mantiene sincronizado a medida que avanza el trabajo. Reanudar un plan anterior recupera los todos asociados. update_todo_list ya no vuelve a marcar elementos mientras se ejecuta un plan.
- **Exploración de la base de código:** se han reconstruido los grupos de plegado.
- **Tarjetas de edición:** las tarjetas completadas se contraen por defecto (controlado desde el interruptor de funciones en Box).
- **Pastillas de citas:** el diseño coincide con el asistente de selección del editor.
- **Pool de cuentas:** la rotación se realiza por solicitud y ya no queda anclada a una sola conversación.
- **Navegador integrado:** las pestañas están aisladas por cada ventana de trabajo.
- **Explorador:** las carpetas de proyecto llamadas dev o run ya no quedan ocultas.
- **Vista previa de PDF:** el desplazamiento, zoom y arrastre funcionan correctamente.
- **Vista previa de video:** se han eliminado los selectores duplicados. La opción de enviar al chat está disponible.
- **Reducción de bloqueos aparentes:** el aviso de falta de respuesta espera 15 segundos antes de mostrarse, reduciendo falsas alarmas.
- **Ventanas de contexto:** Qwen 3.8-27B permite alternar entre 256K y 1M. Las ventanas de contexto corto y los precios de lista siguen las tablas oficiales.
- **Intensidad de razonamiento:** se han unificado los nombres oficiales de niveles en todos los proveedores, incluido DeepSeek.
- **Ranuras compatibles:** ancho de columna de configuración compartido. Las etiquetas de capacidades se ubican debajo de la línea de tokens.
- **Administración:** el encabezado de la tabla de gestión de modelos permanece fijo. Se corrigió la obtención de la lista de modelos. Los campos de precio de referencia y caché larga quedan alineados.
- **Barra lateral:** el panel de desbordamiento de la barra de actividad superior ya no se dibuja fuera de la barra lateral.

### Mejoras
- Se ha eliminado del catálogo el modelo retirado GPT-5.3-Codex-Spark.
- El color del cuerpo de la conversación ahora coincide con el de los nombres de archivo en las tarjetas de herramientas.
- Electron actualizado a la versión 43.7.3.

## 1.3.7 · 2026-09-17

### Mejoras
- Se elimina el índice vectorial de todo el repo en el dispositivo. La búsqueda usa grep.
- Los trabajos en segundo plano y la indexación ya no atascan la conversación en la que estás.
- Los rankings de uso alinean con las tarjetas y se pueden cambiar por periodo. El uso de sub-Agents se factura en la conversación padre.
- Las etiquetas de conversación ya no se pisan. Clonar un chat ya no revienta el layout. El modelo se queda en esa conversación.

### Correcciones
- El historial de chat borrado ya no se restaura solo.
- Las tarjetas de terminal junto a la entrada ya no tiran la página hacia abajo y la devuelven.
- Las tarjetas Plan y el layout del chat ya no se empujan. Las tarjetas Todo se pintan bien.
- El SSH integrado vuelve a funcionar. Ya no pasa por Microsoft Remote-SSH.
- El asistente de búsqueda de selección ya no tapa el resaltado. El recuento de llamadas a herramientas seguidas se sigue viendo.
- Abrir **More** en una página de conversación ya no crashea.
- Pulsar una rama ya no desborda la pila.
- En la página de conversación, los proveedores OpenAI-compatibles y API dejan claro el modelo actual al elegir.
- Plan mode queda corregido.

## 1.3.6 · 2026-09-15

### Nuevas funciones
- **Búsqueda local Atlas:** búsqueda semántica y tarjetas de índice. Los directorios excluidos se recuerdan. Las preguntas sobre cómo se relaciona el código priorizan Atlas.
- **Blueprints de Plan mode:** pulsa **Start** en la tarjeta del blueprint para empezar. La ejecución sigue usando todos.
- **Asistente de selección:** busca el texto seleccionado (navegador integrado / navegador externo / Bing). Los mensajes en cola se reordenan arrastrando.
- **Pegado o arrastre enorme:** ya no revienta el compositor. Aterriza como chip de archivo; el modelo lo lee como archivo.
- **Adjuntos PDF:** Sakana, Mistral, Gateway, xAI, Kimi, Qwen-Doc y canales similares pueden adjuntar PDF.
- **Sonido al terminar:** al acabar un turno puede sonar o hablar. La voz de error va apagada por defecto. Elige la voz en Box.
- **Open Browser** en el editor. Se quita la barra de desplazamiento de la tira de pestañas; la rueda del botón central desplaza izquierda y derecha.
- **Uso:** columnas aparte para caché y Token. Lecturas y escrituras de caché se facturan a las tarifas oficiales. Los sub-Agents se imputan a la sesión padre. El pool de cuentas compatibles con OpenAI tiene página propia.
- **Modelos y proveedores:** Volcengine Ark puede tirar de la lista de modelos con AK/SK, con presets Agent Plan (OpenAI / Anthropic). Añadidos AIHubMix y Sakana Fugu (Max / Ultra v2). Completados Azure Foundry y Vertex Gemini. DeepSeek V4.1 Flash y Kimi K2.8 Preview entran en la lista.

### Correcciones
- **Code Review** vuelve a hacer el diff contra el snapshot previo de cada edición. Las sesiones ya no se mezclan.
- Arrastrar pestañas de chat ya no tira la ventana. Las tarjetas de terminal no se pisan.
- El asistente de selección ya no tapa el resaltado. Se ve el recuento de envíos seguidos. **Quote** ya no parece una página entera. El razonamiento sigue visible en respuestas vacías.
- La pestaña de uso de Box ya no se aplasta. El ranking ocupa el ancho. Las tarjetas de proveedor pueden cambiar el intervalo.
- Las listas oficiales de modelos y precios salen bien. Las listas Plan ordinarias siguen como todos. Los nodos del blueprint coinciden en archivos, tarjetas y burbujas **Start**.
- El Agent en segundo plano y las escrituras de índice ya no atascan la conversación que estás viendo.
- Se corrigen los errores del Vue tool.

### Mejoras
- El estilo de trabajo del Agent es más estricto: reintento al fallar, archivos de borrador, y seguir el estado cuando cambia.
- Electron sube a 43.7.0.
- Los interruptores de Box se pueden buscar. El dashboard sigue pintando. La limpieza retira blueprints y logs de terminal que no se usan.

## 1.3.5 · 2026-09-09

### Correcciones
- Abrir una ventana nueva tras 1.3.4 podía pintar un marco negro y quedarse en blanco. La ventana ahora se dibuja en el primer show.

## 1.3.4 · 2026-09-09

### Nuevas funciones
- **Reescritura de prompt:** la varita de la bandeja de entrada discontinua reescribe el borrador del compositor. Primero se previsualiza, luego se sustituye. Nunca se envía sola.
- **Contabilidad de uso de funciones:** los tokens de enviar mensaje, sugerencias de seguimiento y reescritura de prompt van a Box → Feature usage, aparte del uso de la conversación.
- **Confirmación de rollback:** al revertir desde una burbuja de usuario, primero se pide confirmación en la bandeja de entrada, para no tirar una rama por error.
- **Copiar / ramificar desde la barra del turno:** Copiar es texto plano. Ramificar desde un turno abre un chat nuevo; la conversación del editor se queda en el editor.
- **Menú de ramas del editor:** **Open in Editor** de la barra lateral abre una columna de chat dedicada, sin abarrotar la tira de pestañas de archivos.
- **Image 2.5 Studio:** los flujos de imagen se actualizan; las ramas se gestionan desde el editor.
- **Autoaprobación de bases de datos:** crear una conexión de base de datos puede pasar por Auto.
- **Herramienta de escritura de memoria:** `update_memory` es el único camino que escribe memoria de usuario (workspace / global; add / replace / delete). El resto de notas en disco ya no se mutan ad hoc.
- **Tokenización nativa:** el recuento local de tokens sigue el tokenizer de cada modelo.
- **Diffs de Review al estilo GitHub:** Code Review usa git-diff-view.
- **Copia de chat en zip:** exporta como archivo zip. El JSON legado sigue importándose.
- **Salto desde la paleta de comandos:** al abrir un archivo se salta al último hunk de ese archivo.
- **Precios de API compatible:** las filas compatibles con OpenAI pueden fijar una tarifa $/1M personalizada.
- **Ruta de red de Box:** en la página Models: Direct, System proxy, Global o Custom.
- **El menú de modo abre hacia arriba:** el selector de modo encima del compositor prefiere abrirse hacia arriba.

### Correcciones
- Cambiar el modelo de un chat ya no cambia el valor global ni el de otras conversaciones.
- Uso de Codex en tema claro: se quitan las cápsulas de color difíciles de leer (por ejemplo `5d`). El uso pasa a texto plano en la bandeja.
- **Stop** cierra el turno al momento. Las ediciones canceladas no se escriben a disco. Las tarjetas ya no desaparecen.
- Parpadeo de `edit_file`: los archivos limpios se refrescan por etag. Las reescrituras de archivo completo se recortan al rango cambiado. Un editor abierto ya no recarga la página entera.
- Los servidores MCP empaquetados no arrancaban (error de constructor Ajv). También se corrigen PATH / cwd / env remotos y el informe de errores.
- **WSL:** el bloqueo de instalación se libera cuando el servicio está arriba, así que las ventanas posteriores y **Open Folder** ya no hacen timeout.
- **Clave de API de Grok:** todo el tráfico pasa por la Responses API. El streaming ya no llega en bloques tardíos.
- Las tarjetas de error siguen al proveedor que realmente falló.
- Los URI inválidos en la página Review ya no tumban la página entera.
- Las rutas del directorio home (`~/`) en las respuestas son clicables.
- Tarjetas de Vault: se quita el lift al pasar el cursor que las hacía «flotar».
- Iconos **Quote** / **Copy** en tema claro: usan el color de primer plano del botón y ya no se lavan.
- Los avatares del rail plegado se quedan cuadrados.
- El desplegable de filtro de uso se ancla a la izquierda del botón y ya no cubre la barra lateral de Box.
- Las pestañas segmentadas se envuelven en paneles estrechos.
- Regex de elipsis de la barra de título: el punto de ancho completo ahora es un escape `\u`.

### Mejoras
- La barra de desplazamiento del compositor se superpone al contenido como la lista de chat. Sin canal extra a la derecha.
- Timeouts de búsqueda / ejecución: los procesos `rg` colgados tienen un timeout duro para que la ventana no se congele.
- Desbordamiento de contexto: presupuesto, pistas uv y tarjetas de aterrizaje vacías coinciden con el shell de chat actual.
- Los saltos largos de la barra de historial teletransportan un trozo en lugar de expandir toda la cola.
- El panel de confirmación de rollback es más ancho; la acción de confirmar muestra ⏎.
- Los diffs de Review solo tokenizan las líneas visibles. El paginado es más rápido.
- Página Models de Box: el título se queda arriba. Cada fila de proveedor muestra estado y ruta.
- La burbuja del anillo de contexto usa el mismo fondo que la bandeja de entrada.
- El texto de Skills y Memory está localizado. Los controles de borrar usan un color neutro.

## 1.3.3 · 2026-09-07

### Nuevas funciones

#### Box workbench
- La barra de título cambia entre **Box** y **Agent** en un clic. Box es una pantalla de gestión independiente que reúne modelos y proveedores, cuenta y uso, Super Memory, Code Review, el marketplace MCP, el explorador de bases de datos, la limpieza de datos y Settings.
- **Modelos:** la configuración del proveedor queda junto a la lista de modelos. Puedes añadir o quitar endpoints compatibles con OpenAI. Elige una ruta de red por proveedor —incluidos los modelos oficiales de Breezell—: Direct, System proxy, Global proxy o un proxy personalizado. Prueba la conectividad en un clic.
- **Vault:** cifra endpoints de relay y credenciales, y los rellena donde haga falta. Se acabó copiar claves de un lado a otro.
- **Completado de código (FIM):** el completado puede usar su propia conexión y el protocolo FIM nativo de cada proveedor. Los principales vienen como presets.
- **Limpieza de datos:** consulta estadísticas locales, compacta la base de datos y ejecuta comprobaciones de integridad. Cada mantenimiento queda registrado.
- **Explorador de bases de datos:** rehecho, con varios orígenes y una navegación agrupada más clara.
- **Marketplace MCP:** organizado por categoría, con la página rediseñada.
- Las notas de privacidad pasan a tarjetas y cubren más detalle.

#### Breezell Mind
- La conversación mantiene un cuaderno de trabajo. Cuando un hilo largo llega al presupuesto, el historial antiguo se pliega a las notas y lo esencial.
- **Citar esta conversación** es más ligero: solo lleva el último turno y la lista de archivos implicados. El historial completo se lee bajo demanda.
- La compresión de contexto prepara y actualiza en segundo plano un documento de handoff. El registro original se queda en disco. Avisa si la compresión se ha ejecutado demasiadas veces.

#### Conversación
- Al terminar un turno aparecen sugerencias de «qué puedes hacer ahora»; un clic basta para seguir.
- Una conversación puede abrirse como pestaña del editor, junto al código.
- Las menciones `@` de archivos y símbolos van tan rápido como Quick Open. `/` abre el menú de Skills.
- Menú de modelos: interruptor **Breezell Max Plus**.
- Prompt de sistema de Agent reescrito: deja más claro qué toca en cada turno. Tras trabajo real, hay un cierre breve. El idioma de los comentarios sigue el tuyo.
- Las rutas de archivo en los mensajes se renderizan como chips clicables y se mantienen consistentes.

#### Modelos
- Añadidos **GPT-6 Astra**, **Claude Fable 5.1**, **Gemini 3.8 Flash**, **Muse Spark 1.3** y **OpenCode Go Omen Alpha**.
- Los modelos sin búsqueda web propia ahora caen al buscador nativo del proveedor.
- Precios de Claude Sonnet 5 actualizados a las tarifas oficiales.

#### Editor
- Edita Markdown in situ y cambia a vista previa sin salir del archivo.
- Diff view añade un submenú **Diff View** para modos de comparación. Los editores personalizados pueden mostrar diffs.
- Al abrir un archivo puedes elegir el tipo de editor.
- Las opciones de funciones en Settings se han rediseñado. La generación de mensajes de commit de Git tiene su propia tarjeta de modelo.
- El panel de cuenta pasa a estilo de tarjeta de membresía: insignia del plan, saldo, caducidad y cuota de Super Memory de un vistazo. El botón de cuenta muestra el avatar.

### Correcciones
- Un `<` sin cerrar en un stream ya no congela el resto del texto. El código del panel de razonamiento se muestra como texto plano; los fences sin lenguaje siguen resaltándose.
- Las respuestas vacías del modelo disparan un reintento automático en lugar de cerrar el turno en silencio. Se conservan los streams que el upstream marca después como vacíos.
- El recuento de tokens tras comprimir contexto coincide con lo que realmente se envía.
- Cambiar el modelo de la conversación ya no sobrescribe los modelos de Apply y de mensajes de commit de Git.
- El auto-scroll del razonamiento ya no se despega solo; los bloques de código en streaming ya no parpadean en blanco.
- Los subagentes de Analyze ya no piden por error cambiar a modo Agent.
- El navegador integrado ya no escribe pulsaciones en el cuadro de IA cuando el modo incógnito está desactivado.
- Las peticiones de Poolside Laguna con captura ya no fallan enteras; pasan por el proxy de visión.
- La estimación de tokens de adjuntos antes de enviar es precisa. La compresión de emergencia puede plegar el turno actual.
- Las tarjetas de error nombran al proveedor que realmente falló.
- Los comandos de extensión del terminal ya no esperan todo el timeout de integración del shell para ejecutarse.
- Las burbujas de ejecución de plan conservan el radio de las esquinas. La sombra del mensaje de usuario ya no tapa el texto de debajo.
- Los ajustes emergentes del modelo se alinean con la fila correspondiente.
- La página de Code Index en Settings ya no reescanea todo el workspace al abrirla. Los artefactos de build quedan fuera del índice.
- **Linux:** se restaura el pool de búfer de Node de 8 KiB para evitar regresiones en algunos entornos.

### Mejoras
- `repo_map` ya no congela la UI durante decenas de segundos. Los diffs por línea de las ediciones en streaming y la persistencia de la conversación salen del hilo de la UI.
- Las herramientas de exploración tienen timeout: una red caída no deja al Agent colgado cinco minutos. Las exploraciones fallidas se resumen en una línea gris de «intentado».
- La barra lateral pesa menos: el marketplace MCP y Super Memory viven en Box. El historial se pagina y agrupa. Ajuste de posición de la insignia de cuenta.
- Runtime actualizado a **Electron 43.6** (Chromium 150 / Node 24).
- Los instaladores solo incluyen los binarios de la plataforma actual, así que pesan menos.

## 1.3.2 · 2026-09-01

### Correcciones

- Se corrigió un problema por el que todo el historial de chat podía desaparecer al cambiar de espacio de trabajo, modificar rutas de WSL / remotas o perder el estado local.
- Se corrigieron bloqueos y ventanas sin respuesta en conversaciones largas, así como bloqueos de la interfaz durante cambios masivos de archivos o al ejecutar `git checkout`.
- Se corrigieron los enlaces a archivos locales del chat que aparecían bloqueados y no se podían abrir.
- Se corrigió el restablecimiento del zoom del navegador integrado al 100 % después de actualizar, así como los menús de modelos o ventanas emergentes de modo que quedaban ocultos detrás del contenido web.
- Se corrigió la falta de disponibilidad en dispositivos táctiles de acciones de cola como Editar, Enviar ahora y Eliminar.
- Se corrigieron los interbloqueos del navegador compartido y la mezcla de borradores nuevos de Agent entre conversaciones.
- Se corrigió el cambio inesperado de la identidad del espacio de trabajo de una conversación, que podía provocar que la memoria se filtrara entre proyectos.
- Se corrigió que el estado contraído o expandido de los grupos de modelos no se conservara después de reiniciar.
- Se corrigió que las conversaciones largas mostraran incorrectamente un «Error de red» después de unos 50 segundos cuando el problema real era una ventana de contexto llena.
- Se corrigió que cambiar el modelo del chat sobrescribiera los modelos configurados por separado para Apply y los mensajes de commit de Git.
- Se corrigieron el bloqueo de la salida de razonamiento durante el desplazamiento y los destellos blancos en bloques de código durante el streaming.
- Se corrigió que Code Index analizara artefactos de compilación, lo que ralentizaba la indexación y ocupaba espacio de disco innecesario. Abrir Settings ya no activa repetidamente «Scanning workspace».
- Se corrigió que Agent insistiera incorrectamente en que los comentarios del código debían estar en inglés y rechazara solicitudes explícitas para usar chino.
- Se corrigió que la herramienta de exploración web permaneciera inactiva durante unos cinco minutos sin avanzar.
- Se corrigieron las esquinas recortadas de las tarjetas de ejecución de planes y las sombras de ventanas emergentes fijadas que se superponían a la primera línea de las respuestas.
- Se corrigieron las diferencias de versión del servidor remoto al conectarse a entornos de desarrollo remotos desde compilaciones de código fuente.

### Mejoras

- El procesamiento de conversaciones largas ya no bloquea la interfaz, por lo que las respuestas aparecen progresivamente mientras se generan.
- Cuando la ventana de contexto está cerca de llenarse, Breezell ahora lo explica antes. Los resultados antiguos se trasladan al almacenamiento local y solo se vuelven a cargar cuando son necesarios.
- Se mejoró la respuesta de los bloques de código y los Diffs en respuestas largas. El resaltado de sintaxis de archivos grandes ya no bloquea la ventana.
- El historial de chat ahora se agrupa en Hoy, Ayer y Anteriores, y las conversaciones de Agent y Teams se muestran por separado.
- Los encabezados de proveedores de la lista de modelos permanecen fijados al desplazarse. La conversación activa ya no tiembla junto con el área de entrada.
- Code Index ahora respeta `.gitignore` y se centra en los archivos de código fuente en lugar de los artefactos de compilación.
- La inspección de la estructura del repositorio ya no provoca bloqueos de más de diez segundos.
- El envío de mensajes en conversaciones extremadamente largas ahora responde mejor.
- La ventana emergente de ajustes del modelo ahora se alinea con la fila seleccionada.
- La generación de mensajes de commit de Git ahora puede usar un modelo seleccionado por separado.
- Los niveles de razonamiento de GPT-5.6, incluido Pro, ahora son visibles y seleccionables.
- Se añadieron Hunyuan HY4, Kimi K3 / Video, Qwen3.8 Flash, GLM-5.3 Flash y varios modelos de vídeo nuevos.
- Image Studio ahora admite Grok Imagine para generación de imágenes 2.0 y generación de vídeo 1.5.
- Tras comprimir una conversación larga, Breezell conserva un resumen de traspaso para continuarla con fluidez, mientras que el historial local completo sigue disponible para búsquedas por palabras clave.

## 1.3.1 · 2026-08-26

### Correcciones

- Se corrigió un problema por el que el **historial de chat podía desaparecer después de cambiar la identidad del espacio de trabajo**.
- Se corrigió un problema en **Breezell Settings** donde los componentes de menú desplegable montados incorrectamente podían provocar un comportamiento inesperado.
- Se corrigió el **comportamiento incorrecto del zoom en el navegador integrado**.
- Se corrigió el dimensionamiento del diseño del chat para que el **área de conversación ya no se comprima por la altura de la página**.
- Se corrigió un problema por el que la **representación de la herramienta de edición podía provocar un cierre inesperado**.
- Se corrigió que las **notificaciones del sistema se extendieran incorrectamente a todo el ancho** al usar la nueva interfaz de Breezell.
- Se corrigió la **alineación del área de entrada inferior** para que el espaciado izquierdo y derecho coincida con el panel de chat.

### Mejoras

- Se mejoraron el **rendimiento general y la capacidad de respuesta**.
- Se mejoraron las **capacidades y la fiabilidad del motor de modelos**.

## 1.3.0 · 2026-08-25

### Nuevas funciones

- Se añadió un **diseño de interfaz completamente nuevo**, disponible en **Breezell Settings > Appearance**.
- Se añadieron **SiliconFlow**, **OpenCode Go** y **Meta** como proveedores de modelos, junto con la selección del formato de API por modelo para **Chat Completions**, **Responses** y **Anthropic Messages**.
- **OpenRouter** ahora permite seleccionar el formato de API. **Claude** y **OpenAI** usan sus API nativas de forma predeterminada.
- Se añadió compatibilidad con **Gemini 3.7 Flash** y **Dots Studio dots3-note Preview**.
- El chat ahora admite **archivos adjuntos de vídeo**, con vista previa de vídeo directamente dentro del espacio de trabajo.
- Se añadió el **aislamiento de worktrees de Teams**: los compañeros pueden editar código en worktrees de Git independientes, y los compañeros inactivos pueden reactivarse automáticamente cuando sea necesario.
- Los **servidores MCP** ahora se ejecutan dentro del host de extensiones del espacio de trabajo. Al cerrar la ventana del proyecto también se terminan sus procesos secundarios.
- Se rediseñaron los **ajustes avanzados del modelo**, incluidos los ajustes de pensamiento predeterminados y el soporte de envío directo de **reasoning effort**.
- Se añadió una nueva **bandeja de entrada**, que reúne los comandos rápidos y las ventanas emergentes de herramientas en un flujo de interacción más limpio.
- Los **borradores no enviados** ahora se conservan en el historial de chat y ahora se pueden asignar etiquetas a los compañeros.
- Se añadieron dos nuevos temas: **Breezell Warm** y **Breezell Paper**. También se ampliaron las paletas de temas y la pantalla de inicio ahora sigue el esquema de color activo del editor.
- Se añadió un **selector de carpetas** a la lista **All** como alternativa cuando no se pueden arrastrar carpetas desde el Explorador.
- Se añadió una ventana **About** que muestra la versión instalada de Breezell.
- La finalización de código ahora tiene en cuenta las **ediciones recientes** y los **comentarios específicos del lenguaje** para ofrecer sugerencias más relevantes.

### Correcciones

- Al usar **ds4** u otros modelos de solo texto mediante un proveedor **OpenAI-Compatible**, ahora se pueden enviar imágenes directamente si el proveedor tiene configurado soporte de visión. Ya no es necesario configurar un proxy de visión independiente en el IDE.
- Los modelos oficiales de solo texto, como **DeepSeek**, siguen bloqueando los archivos adjuntos de imagen cuando no hay ningún modelo de visión configurado, lo que evita solicitudes no válidas.
- Al cambiar de modo mientras una respuesta sigue en streaming, ya no se muestra de inmediato una notificación de **"Cambiado a ..."**. La notificación aparece solo después de que finalice la respuesta actual.
- Las **tarjetas de edición** ahora saltan a la ubicación correcta con el primer clic.
- El **uso de contexto** ahora refleja el contexto utilizado realmente por la solicitud, lo que corrige lecturas infladas o inconsistentes.
- La lista de servidores MCP ahora se actualiza después de reiniciar el host de extensiones, y los nombres de los servidores ahora se destacan en la bandeja de entrada.
- Se corrigieron problemas de sincronización entre **Git, la paleta de comandos, el historial y el explorador**, incluidos casos en los que los diffs pendientes desaparecían después de un commit.
- Se corrigió que las notificaciones de chat no aparecieran mientras la ventana de Breezell estaba minimizada.
- Se corrigieron la gestión de **WSL / URI remotas** y la validación de caché de **REH**.
- Se corrigieron destellos blancos al recrear el webview del navegador y casos en los que el webview nativo interceptaba el arrastre del divisor.
- **GLM [1m]** ya no se enruta incorrectamente a través de **Chat Completions**.
- Se mejoró el comportamiento del tema predeterminado después de la instalación y se corrigió el **contraste rojo/verde de los diffs**.

### Mejoras

- Se refinaron la **interfaz de chat**, el **renderizado de Mermaid**, los **controles de tema**, las **filas de Settings** y los textos de aprobación del terminal.
- Se mejoraron las interacciones en la **bandeja de entrada** y las ventanas emergentes de herramientas.
- Se mejoró el **comportamiento de cambio del modo Plan**: Breezell seguirá haciendo preguntas cuando se necesite aclaración y las tarjetas relevantes ya no se ocultarán.
- Se añadió un tamaño de fuente ajustable para las opciones de **Ask Question**.
- Se mejoró la **fiabilidad de recuperación de memoria**, con mensajes más claros mientras la recuperación está en curso.
- Las sugerencias de finalización de código ahora se ajustan mejor al **idioma del archivo actual**.

## 1.2.9 · 2026-08-24

### Correcciones

- Se corrigieron casos en los que algunas conversaciones no se cargaban correctamente.
- Se corrigió el formato de salida incorrecto en el modo Entanglement.
- Se mejoró la estabilidad y se corrigieron casos en los que las ventanas de Breezell podían cerrarse o fallar inesperadamente.
- Se corrigieron las páginas en blanco al abrir sitios web en el navegador integrado.
- Se corrigió la exposición de etiquetas residuales al final de las respuestas del modo Analyze.
- Se corrigieron las configuraciones de ventana de contexto personalizada de los modelos Codex que no se aplicaban o mostraban correctamente.
- Se corrigió la visualización incorrecta de la cuota al usar el inicio de sesión directo de Grok.
- Se corrigió que la compresión automática no se activara después de cambiar la ventana de contexto.

## 1.2.8 · 2026-08-16

### Nuevas funciones

- Se rediseñaron los modos Agent, Entanglement y Teams para ofrecer flujos de trabajo más fiables.
- Se añadieron integraciones con OpenCode Go y Meta, junto con la selección del protocolo de API por modelo.
- Image Studio ahora es compatible con Seedance 2.5. Los modelos DeepSeek ya pueden derivar imágenes al reconocimiento visual.
- Se añadieron GLM-5.3 y Grok 4.6, y se mejoró la compatibilidad con formatos de modelos específicos de DeepSeek.
- La configuración inicial ahora permite elegir el idioma de la interfaz durante la primera instalación.
- Se rediseñó la página de conversación vacía con tarjetas de funciones y navegación izquierda/derecha.

### Mejoras

- El modo Teams ahora ofrece informes de progreso de tareas más detallados.
- Las conversaciones largas ahora depuran automáticamente el contexto obsoleto o no válido para reducir la acumulación de contexto y la sobrecarga innecesaria.
- Se mejoró la precisión de recuperación de memoria, y los mensajes de estado de espera ahora se actualizan dinámicamente conforme avanzan las tareas.
- Las sesiones de terminal ahora se agrupan por propósito. Los comandos silenciosos permanecen activos hasta agotar su presupuesto de ejecución, en lugar de terminar prematuramente.
- Se mejoró la actualización y sincronización del estado de Git después de las acciones de revisión, reversión y envío.
- Los separadores de cambio de modo ahora permanecen visibles, lo que facilita revisar dónde cambió el modo durante una conversación.

### Correcciones

- Se corrigieron conversaciones de Teams que se congelaban o quedaban bloqueadas en estado inactivo, así como diferencias que seguían visibles después del envío.
- Se corrigió que las notificaciones de chat no se entregaran cuando la ventana de Breezell estaba minimizada.
- Se corrigieron conversaciones normales interrumpidas tras completar una transferencia de reconocimiento de imágenes y vistas de emulación del navegador que a veces se bloqueaban.
- Se corrigieron salidas imprecisas del terminal, problemas con comandos de PowerShell encadenados y comandos en segundo plano que entraban repetidamente en bucle.
- Se corrigió que el campo de entrada de commit de Source Control desapareciera o quedara no válido después de actualizar.
- Se corrigieron mensajes en cola que no se enviaban al pulsar Enter, así como tareas de Analyze que se detenían inesperadamente o se reiniciaban repetidamente.
- Se corrigieron problemas con conversaciones basadas en suscripción de Grok, razonamiento oculto bloqueado y rutas no válidas que provocaban excepciones.
- Se corrigieron operaciones de reversión que afectaban involuntariamente a cambios no relacionados, herramientas MCP que resolvían la ruta incorrecta y problemas de empaquetado en Linux.
- Se corrigieron otros errores y problemas de estabilidad.

## 1.2.7 · 2026-07-29

### Nuevas funciones

- Mejoramos la comprensión y la eficiencia de navegación en bases de código grandes.
- Añadimos indicadores opcionales de calidad de respuesta que muestran la evaluación de la calidad de esta respuesta, la comprensión de requisitos y la confianza de verificación.
- Los detalles de las estadísticas de caché ahora admiten paginación, filtros vinculados y varios idiomas.

### Correcciones

#### Control de código fuente y tiempo de ejecución del Agent

- Corregimos el campo de mensaje de commit que quedaba vacío o no era válido después de actualizar un repositorio de control de código fuente, cambiar de vista o reconstruir componentes.
- Corregimos los bloqueos del razonamiento del Agent, la detección incorrecta del estado del terminal, la pérdida de códigos de salida de comandos en segundo plano y la finalización prematura de tareas.
- Corregimos problemas al editar mensajes de la cola, los comentarios de llamadas de herramientas, la restauración de listas de tareas y el estado de turnos consecutivos.

#### Chat y entornos remotos

- Corregimos el truncamiento prematuro de la conversación original al editar y reenviar mensajes. Ahora los mensajes se reemplazan atómicamente después de completar la validación.
- Corregimos problemas de rutas remotas en WSL y Remote SSH, y mejoramos el inicio del host, los reintentos de contraseña y la caché del servidor.

#### Renderizado, modelos y estado

- Corregimos el análisis de fórmulas en bloque de KaTeX, los temas de bloques de código, el renderizado de fuentes chinas y la alineación de iconos de archivos.
- Corregimos casos en los que algunos modelos mostraban respuestas vacías, exponían pilas de errores o enviaban solicitudes de red anómalas al proveedor.
- Corregimos la reaparición de contenido eliminado en Super Memory y los cambios inesperados de estado del panel del navegador.

### Mejoras

#### Búsqueda y ejecución del Agent

- Optimizamos la búsqueda, las llamadas de herramientas, la ejecución de tareas y la lógica de finalización del Agent para reducir conclusiones repetidas, esperas innecesarias e interrupciones anómalas.
- Optimizamos los límites de resultados, los tiempos de espera de ejecución y el estado de streaming de las búsquedas de código grandes para reducir el consumo de recursos de conjuntos de resultados excesivos.

#### Experiencia de chat

- Mejoramos el estado de finalización del chat, la barra de herramientas inferior, la posición del desplazamiento y la carga de conversaciones largas.

#### Configuración y uso

- Rediseñamos las tarjetas de cuentas de modelos e inicio de sesión OAuth para unificar la jerarquía visual y los patrones de interacción en la página de configuración.
- Mejoramos el uso de Codex, los metadatos de modelos y los indicadores de estado relacionados.

## 1.2.6 · 2026-07-27

### Añadido

#### Git del chat a nivel de sesión

- Ahora se pueden enviar juntos los cambios de código generados por IA en una misma sesión.
- Añadimos la detección y el procesamiento simultáneos de varios repositorios Git.
- El estado de las tareas del chat y de la revisión de código ahora se sincroniza automáticamente después del envío.

#### Proveedores, modelos y capacidades

- Añadimos el proveedor **Poolside Platform**, con acceso a **Poolside Laguna** mediante una configuración compatible con OpenAI.
- Añadimos configuraciones para los modelos **Qwen3.8**, **Opus 5** y **Pangu**.
- Mejoramos **LongCat** con reproducción de inferencia para conservar el contexto de razonamiento después de las llamadas de herramientas.

#### Seguridad del espacio de trabajo remoto

- Añadimos una advertencia de seguridad al acceder al directorio raíz de Linux `/` en un entorno remoto.
- Las rutas del sistema de archivos virtual de Linux, como `/proc`, `/sys` y `/dev`, ahora se excluyen automáticamente.

### Mejoras

#### Revisión de código

- Rediseñamos la barra de acciones **Aceptar/Rechazar** de cada bloque de código.
- Actualizamos **Conservar todo** para que siga el color de énfasis del tema actual.
- Reducimos la altura de las barras de acciones en línea para ofrecer un área de código más compacta.
- Las barras de acciones de revisión ahora se contraen y restablecen automáticamente después de un commit de Git correcto.

#### Selector de modelos

- Después de introducir una clave por primera vez, solo se activan cinco modelos recomendados de forma predeterminada para reducir la redundancia de la lista.
- Las capacidades de los proveedores compatibles con OpenAI ahora se adaptan al formato de API seleccionado.

#### Envío de código y actualización de SCM

- El estado de Git en la barra de actividad ahora se actualiza automáticamente después de guardar archivos.
- Los envíos de Chat Git ahora se tratan de forma uniforme como **Conservar todos los cambios**, completando automáticamente los pasos de revisión de código correspondientes.

#### Interfaz

- Eliminamos el indicador de no leídos de los títulos de las notificaciones.
- Mejoramos el cambio de menús al pasar el cursor sobre grupos de modelos compatibles con OpenAI.
- Corregimos la alineación vertical del texto de cantidad de herramientas.
- Activamos el estilo de iconos Kimi Mono en el tema claro.

### Correcciones

#### WSL y Git remoto

- Corregimos un bloqueo al iniciar el host de extensiones de WSL.
- Corregimos la configuración incoherente del proxy del servidor WSL.
- Las comprobaciones de estado de Git y los mensajes de commit generados por IA en entornos WSL y SSH ahora se ejecutan mediante un canal consciente del entorno remoto.
- Impedimos que los comandos Git de espacios de trabajo remotos se ejecuten sobre rutas locales.
- Corregimos un problema por el que el Agent cerraba automáticamente los repositorios Git después de modificar archivos.
- Corregimos la visualización incorrecta de rutas relativas en URI remotas.

#### Remote SSH

- Corregimos el tratamiento de la caducidad de contraseñas en Remote SSH. Las contraseñas guardadas ahora se eliminan cuando el servidor las rechaza y se solicita volver a introducirlas durante el mismo intento de conexión.
- Impedimos que Remote SSH descargue paquetes de servidor REH con hashes de commit que no coincidan, evitando errores de versión y fallos al iniciar el host remoto.

#### Renderizado del chat

- Añadimos compatibilidad con Trusted Types para gráficos Mermaid.
- Mejoramos la sanitización de etiquetas Mermaid para evitar que etiquetas inseguras o mal formadas provoquen fallos de renderizado.

#### Reglas y memoria

- Corregimos el guardado de contenido vacío después de que el editor perdiera el foco.
- Corregimos que el administrador de recursos no se actualizara a tiempo después de cambios en la configuración `.breezell`.

#### Vista de árbol remota

- Dejamos de emitir repetidamente errores sin sentido en la vista de árbol cuando falta la configuración de SSH Hosts.

## 1.2.5 · 2026-07-22

### Añadido

- Añadimos integraciones de proveedores y modelos para **Tencent Hunyuan HY3** y **TokenHub**.
- Añadimos **Gemini 3.6 Flash** y **Gemini 3.5 Flash-Lite**, ambos disponibles oficialmente para todos los usuarios.
- Añadimos insignias de proyecto a los historiales de chat en espacios de trabajo de varias raíces.
- Ampliamos la compatibilidad de capacidades para canales de proveedores compatibles.
- Añadimos traducciones de interfaz para japonés, español, portugués y otros idiomas.
- Actualizamos la guía del protocolo OpenAI con dos recomendaciones más claras:
  - Los endpoints compatibles con OpenAI usan el protocolo OpenAI de forma predeterminada.
  - Recomendamos la Responses API para modelos GPT.

### Correcciones

- Corregimos un problema por el que los nuevos elementos de tareas pendientes permanecían en **Esperando confirmación**.
- Corregimos que los planes de varias etapas exigieran hacer clic manualmente en **Continuar** después de cada lote.
- Corregimos que las barras de duración, Revisión, Git y acciones de herramientas siguieran resaltadas y activas después de volver a un punto de control.
- Corregimos la sincronización incorrecta de las restricciones de acceso en el panel de dibujo y mejoramos los mensajes de restricción poco claros.
- Corregimos que los lienzos vacíos no recibieran un nodo predeterminado al abrirse por primera vez.
- Corregimos fugas o mezclas de sesiones del modo Chat entre varias ventanas.
- Corregimos que la selección de modelos volviera a un modelo no disponible después de eliminar el modelo seleccionado.
- Corregimos el funcionamiento incorrecto del almacenamiento provisional de un solo archivo en Chat Git.
- Corregimos problemas de commit y actualización en espacios de trabajo con varios repositorios.
- Corregimos la pérdida de historiales de chat después de añadir una carpeta al espacio de trabajo.
- Corregimos la ausencia de iconos de la barra de actividad en entornos WSL y SSH.
- Corregimos el parpadeo de la lista de proyectos en el Explorador.
- Corregimos que las comprobaciones simultáneas del estado de Git en la vista del repositorio sobrecargaran el host de extensiones.
- Corregimos que una salida `****` mal formada interrumpiera los streams de razonamiento de OpenAI.
- Corregimos el estilo del botón de cierre de las burbujas de edición.

### Mejoras

- Simplificamos las tarjetas de inicio de la página de bienvenida con mosaicos discontinuos y unificamos los iconos de Revisión de código.
- Actualizamos el texto secundario de Super Memory para usar cursiva.
- Consolidamos las tarjetas de proveedores en la página de configuración.
- Mejoramos la disposición del título de los diálogos de configuración de red.
- Mejoramos la localización del selector de modelos vacío y permitimos abrir directamente Configuración desde el selector.
- Garantizamos que la capacidad `supportsFast` del directorio en segundo plano se transmita correctamente por el flujo de solicitudes.
- Corregimos la información de precios de **Qwen 3.7**.

## 1.2.4 · 2026-07-20

### Nuevas funciones

#### Modelos y proveedores

- Integramos **Grok 4.5**, con intensidad de inferencia ajustable y un canal Fast; **Claude Sonnet 5** está disponible con contextos de **200K** y **1M**.
- Añadimos **Kimi K3** mediante los canales Moonshot API y Kimi Code, con contextos de **256K** y **1M**, además de compatibilidad completa con **Kimi K2.7 Code**.
- Añadimos el proveedor **StreamLake**, con toda la familia de modelos KAT-Coder de Kuaishou, preajustes integrados de Coding Plan y preajustes de endpoints de pago por uso.
- Añadimos inicio de sesión OAuth para cuentas de Grok.
- Rediseñamos los canales Fast: pasaron de ser un interruptor global a una configuración independiente de **proveedor + modelo**, para que Copilot, Codex, Claude y otros proveedores usen la semántica de sus canales oficiales.
- Las configuraciones compatibles con OpenAI ahora se pueden fijar para mantener arriba los canales usados con frecuencia.
- Añadimos compatibilidad con pruebas y descuentos de modelos por tiempo limitado, con insignias promocionales en el selector de modelos.
- Actualizamos el directorio de modelos con modelos insignia actuales, como Claude Fable 5, Claude Sonnet 5, Nemotron 3 Ultra, DeepSeek V4, GLM-5.2 y MiniMax M3, y eliminamos entradas obsoletas.

#### Uso, apariencia e interfaz

- Actualizamos el Centro de uso con visualización multilingüe del uso y la hora de restablecimiento de Codex, Kimi y Copilot en chino simplificado, chino tradicional, coreano y ruso. Los datos de Configuración y de la barra lateral del chat ahora se sincronizan en tiempo real, y el uso de Copilot muestra por separado Chat, Completions y Premium Requests.
- Los títulos de la página de bienvenida ahora se pueden personalizar globalmente o por modo, incluido el tamaño y el peso de la fuente. Añadimos el estilo **Elegant** para los accesos rápidos.
- Añadimos japonés, español y portugués brasileño como idiomas de interfaz.
- Rediseñamos el centro de notificaciones para que siga el idioma del producto, actualizamos el diseño de las tarjetas de Super Memory y suavizamos el aspecto del campo de entrada y las burbujas de mensajes.

#### Navegador, chat y espacio de trabajo

- El navegador integrado ahora permite silenciar todas las pestañas o una pestaña individual, con sincronización en tiempo real entre la lista de pestañas del panel y el navegador.
- Los mensajes de chat ahora pueden incluir hasta **10 imágenes**; se redimensionan automáticamente y se incluyen en el cálculo de contexto. Añadimos la duración del turno, la reversión con un clic dentro de los mensajes y opciones para abrir enlaces en el navegador externo o integrado.
- El diálogo de commit del chat ahora admite espacios de trabajo con varios repositorios: genera información de commit por repositorio, permite enviarlos de forma independiente, inicializa repositorios directamente desde el diálogo y conserva el progreso de commit/push tras reiniciar.
- Añadimos agrupación de proyectos en el administrador de recursos y actualizaciones más oportunas del estado de colaboración entre varias ventanas.
- Añadimos memoria persistente, que destila automáticamente el historial de conversaciones en experiencias reutilizables con deduplicación multilingüe.

#### Diagnóstico y productividad

- Añadimos visualización de caché con notificaciones por turno e informes diarios del espacio de trabajo que comparan hoy y ayer, con filtros de sesión/espacio de trabajo, ahorro estimado y análisis de fallos de caché.
- Añadimos tarjetas de diseño interactivas capaces de generar borradores de diseño HTML directamente en el chat y aplicarlos después de confirmarlos.
- La configuración de red de proveedores ahora admite pruebas de velocidad paralelas con un clic entre conexión directa, proxy del sistema, proxy global y rutas personalizadas. Las rutas recomendadas se etiquetan automáticamente y las insignias de enrutamiento se actualizan en tiempo real en Configuración.
- Actualizamos el núcleo del visor PDF con una nueva barra de herramientas. Los adjuntos se contabilizan por página, se ocultan automáticamente cuando el contexto está limitado y están sujetos a los límites de volumen y páginas de cada modelo.

### Mejoras

- Rediseñamos la experiencia de comandos en segundo plano: las entradas de la barra de estado permanecen visibles hasta que los comandos terminan realmente, mientras que los comandos simultáneos se agrupan en un resumen desplegable.
- Ampliamos la autorización de funciones avanzadas y la compatibilidad con extensiones principales como Python y Pylance, además de mejorar la compatibilidad con el desarrollo remoto.
- Mejoramos la fiabilidad de instalación y actualización en redes nacionales.
- Hicimos más inteligente la compresión automática de contexto, activándola dinámicamente según el contexto disponible para reducir compresiones innecesarias.
- Las habilidades integradas ahora se activan bajo demanda y usan por defecto el modo ligero.
- Los Agents ahora completan planes de varias etapas sin detenerse para pedir confirmación, con respuestas más contenidas y centradas en los resultados.
- Optimizamos profundamente el flujo de solicitudes para reducir el coste de conversaciones largas.
- Rediseñamos los avisos de error con banners más discretos, paneles de detalles y una representación mixta chino-inglés más clara.
- Restauramos el selector de diseño de la barra de título, reorganizamos los accesos rápidos de las páginas de chat vacías y evitamos que los iconos de proveedores activen alertas del sistema.

### Correcciones

- Resolvimos el retraso y el uso anómalo de memoria en conversaciones largas, acelerando considerablemente la apertura de sesiones históricas y mejorando la fluidez de respuestas extensas.
- Los servidores MCP desactivados o sin conexión ya no exponen herramientas a los modelos, evitando llamadas accidentales; las conexiones MCP también se mantienen estables después de alternarlas y los errores de lectura de configuración ya no borran los ajustes guardados.
- Corregimos iconos de navegación de Configuración que aparecían en negrita incorrectamente, bloqueos en determinados entornos Linux y otros problemas de interfaz.
- Corregimos problemas al cargar sesiones anteriores que podían provocar bloqueos de la interfaz o un crecimiento ilimitado del almacenamiento.
- Corregimos estados falsos de «contexto comprimido»: la compresión real ahora se muestra explícitamente y se resolvieron la deriva de comprensión en conversaciones largas y las interferencias de memoria entre sesiones.
- Al eliminar un modelo o una configuración de canal activos, ahora se selecciona automáticamente una opción disponible en lugar de dejar vacíos los selectores.
- Al cambiar entre las pestañas Plan y Analysis se conserva el estado sin volver a cargar el contenido.
- Corregimos pantallas blancas ocasionales en el panel de dibujo, entradas obsoletas después de terminar comandos en segundo plano, problemas de la barra de desplazamiento de Configuración y otros detalles menores.
- Mejoramos la compatibilidad de parámetros entre modelos, incluida la edición de instrucciones, la detección de interrupciones de streaming, los límites del presupuesto de razonamiento y la alineación de documentos.

## 1.2.1 · 2026-07-08

Nos complace anunciar el lanzamiento de Breezell v1.2.1. Esta actualización incorpora mejoras en el control de código fuente, los comandos en segundo plano, los flujos de terminal, las habilidades, la compatibilidad con modelos, el tratamiento de tareas de imagen, el acabado de la interfaz y las interacciones de IA de larga duración. También incluye numerosas correcciones de estabilidad para la salida en streaming, la sincronización del estado del editor, la persistencia de sesiones, el comportamiento de varias ventanas y la autenticación.

### Nuevas funciones

- La vista de control de código fuente ahora admite detalles de commits expandibles y la navegación por archivos relacionados, haciendo el seguimiento de cambios más claro e intuitivo.
- Mejoramos la colaboración entre comandos en segundo plano y terminal, con estados de varias tareas y comentarios más claros cuando el usuario interrumpe una tarea manualmente.
- El panel de habilidades ahora funciona junto con el interruptor maestro de Superpowers, creando una ruta de configuración más unificada.
- La página de inicio de conversaciones ahora incluye accesos rápidos a funciones frecuentes, reduciendo el tiempo necesario para llegar a ellas.
- Actualizamos los elementos visuales de marca y los identificadores de interfaz en las pantallas de inicio y Team Mode.
- Ampliamos la compatibilidad y la adaptación de parámetros para la última generación de modelos de IA principales.
- Actualizamos la configuración de imágenes, incluido el seguimiento de estado para tareas asíncronas de estilo vídeo.
- Añadimos la primera fase de ejecución de scripts por lotes, diseñada para escenarios de automatización de varios pasos.

### Correcciones

- Corregimos problemas por los que el streaming de conversaciones de IA podía quedarse bloqueado, producir formatos anómalos o no recuperarse correctamente después de interrumpir tareas largas.
- Corregimos la aplicación repetida de herramientas de edición de código, comportamientos de navegación anómalos y la desincronización del estado del editor después de rechazar cambios.
- Corregimos retrasos de actualización en estadísticas de uso de contexto, anillos de progreso y mensajes de ayuda.
- Corregimos notificaciones de actualización de versión atascadas y varias cadenas sin traducir.
- Corregimos problemas de uso y visualización en Super Memory, la revisión de código y flujos de herramientas relacionados.
- Corregimos problemas de persistencia de sesiones y redujimos el retraso de la lista de historial al manejar hilos grandes o contenido pegado voluminoso.
- Corregimos que paneles superpuestos como MCP y Skills quedaran bloqueados durante las conversaciones.
- Corregimos interrupciones ocasionales del streaming durante salidas largas de tipo investigación.
- Corregimos que los recordatorios de finalización de tareas no se activaran cuando la ventana no tenía el foco.
- Corregimos la sobrescritura de ajustes entre varias ventanas y la desaparición inesperada de barras de operaciones por lotes.
- Corregimos sesiones de autenticación que exigían volver a iniciar sesión o mostraban estados incoherentes en determinados casos.

### Mejoras

- Actualizamos el tiempo de ejecución principal y las dependencias de IA para mejorar la estabilidad y compatibilidad generales.
- Optimizamos las estrategias de caché de prompts y llamadas de herramientas para reducir costes repetidos y mejorar la coherencia de las respuestas.
- Mejoramos el renderizado en streaming y la lógica de actualización de la interfaz para suavizar las conversaciones largas y las salidas de alta carga.
- Optimizamos el mecanismo de tiempo de espera de solicitudes LLM para que las tareas de generación largas tengan menos probabilidades de interrumpirse incorrectamente mientras siguen avanzando.

## 1.2.0 · 2026-07-06

Breezell v1.2.0 incorpora nuevas herramientas de IA, flujos de Agent más inteligentes, mejoras de interfaz, correcciones de estabilidad y optimizaciones de rendimiento en conversaciones largas, ejecución de herramientas, salida del terminal, aislamiento de memoria y desarrollo remoto.

### Herramientas de IA y capacidades inteligentes

- Añadimos la nueva herramienta **Agent Research**, con seguimiento del progreso y visualización de resultados en tiempo real.
- Añadimos ejecución de scripts por lotes en Code Mode como primera fase de la automatización de varios pasos.
- Añadimos un punto de entrada unificado para herramientas del navegador, consolidando acciones que antes estaban separadas en un flujo más sencillo.

### Conversación e interfaz

- Añadimos una **barra de mensajes** al área de chat para facilitar la navegación y el salto entre mensajes.
- Añadimos tarjetas de acceso rápido para **Super Memory** y **Revisión de código** en la página de inicio del chat.
- Añadimos un panel de alternancia rápida para **servidores MCP** en el área de entrada, que permite activarlos o desactivarlos sin abrir Configuración.
- Introdujimos una nueva identidad de marca, con actualizaciones visuales unificadas en la página de lanzamiento, la página de bienvenida y Teams Mode.
- Rediseñamos la interfaz de gestión de proveedores en Configuración, con navegación por lista y vistas detalladas.
- Añadimos colores de énfasis de tema personalizados, disponibles en los modos claro y oscuro.
- Actualizamos la configuración de imágenes a v2, con compatibilidad para sondear y seguir tareas de vídeo asíncronas.
- Añadimos informes de comprobación de estado para proveedores compatibles con OpenAI, facilitando el diagnóstico de problemas de conexión y configuración.

### Estabilidad

- Corregimos el retraso al cargar historiales de conversaciones largas y las respuestas lentas al pegar grandes bloques de contenido.
- Corregimos congelaciones ocasionales de la interfaz durante el streaming de IA, especialmente cuando el terminal producía mucha salida.
- Corregimos casos en los que la barra de acciones **Conservar todo / Deshacer todo** podía desaparecer inesperadamente.
- Corregimos la sobrescritura de ajustes al abrir varias ventanas simultáneamente.
- Corregimos problemas que impedían usar correctamente **Super Memory** en determinados modos.
- Corregimos interrupciones por tiempo de espera incorrectas durante la generación de IA para que las generaciones lentas pero sanas no se detengan demasiado pronto.
- Corregimos fallos de tokens de actualización que podían obligar a iniciar sesión repetidamente.
- Corregimos la pérdida de correspondencia correcta de resultados de herramientas cuando el usuario interrumpía con un mensaje nuevo.
- Corregimos la compresión silenciosa de resultados de herramientas que hacía que la IA repitiera la misma tarea.
- Corregimos la visualización imprecisa del código de salida del terminal y los casos en los que no se podía restaurar toda la salida.
- Corregimos la pérdida de mayúsculas del nombre de host y de la información de puerto en conexiones Remote SSH.

### Mejoras de rendimiento y experiencia

- Mejoramos la velocidad general de respuesta simplificando la superficie de herramientas de IA y reduciendo la sobrecarga del sistema en cada turno.
- Optimizamos las estrategias de búsqueda y lectura con un enfoque de «localizar primero y leer después por ventanas», reduciendo lecturas completas innecesarias.
- Añadimos aislamiento de memoria a nivel de espacio de trabajo para evitar que los recuerdos de distintos proyectos interfieran entre sí.

## 1.1.9 · 2026-06-26

### Nuevos modelos

- Añadimos compatibilidad con varios modelos nuevos de lenguaje, así como modelos de generación de imágenes y vídeo, ofreciendo más opciones.

### Nuevas funciones

- Los Agents ahora admiten investigación profunda, lo que facilita explorar cuestiones complejas con mayor profundidad.
- La barra lateral del chat ahora permite saltar con un clic al mensaje más reciente y copiar mensajes con un clic.
- La gestión de proveedores de servicios ahora admite un diseño de lista y la interfaz del mercado MCP se ha renovado.

### Mejoras de experiencia

- Refinamos los temas claro/oscuro, la interfaz del terminal y varios detalles de la interfaz para ofrecer una experiencia visual más limpia.

### Rendimiento y estabilidad

- Actualizamos el motor de tiempo de ejecución subyacente para mejorar el inicio y el funcionamiento.
- Los Agents ahora son más inteligentes y estables, reduciendo acciones repetitivas e ineficaces.
- Corregimos problemas relacionados con el inicio de sesión, el terminal, las conexiones remotas y varias áreas de la interfaz.

## 1.1.8 · Corrección de errores · 2026-06-09

- Añadimos una nueva validación para el ajuste de intensidad.
- Optimizamos los diálogos repetidos y el contexto inteligente automático.
- Corregimos problemas de desplazamiento en la página de conversación.
- Corregimos la compresión inestable.

## 1.1.7 · 2026-06-07

- Corregimos que el modelo de optimización fuera demasiado verboso.
- Corregimos un problema anómalo con el etiquetado de archivos en la revisión de optimización.
- Corregimos varios errores.

## 1.1.6 · 2026-06-06

### Añadido

- **Panel de revisión de código**: vista de revisión independiente, diferencias con números de línea, diferencias Myers para archivos grandes, reversión, selección de referencias/copia y envío al chat.
- **Configuración de apariencia**: ancho/posición de la barra de actividad, posición de la barra lateral y estilo de pestañas del editor.
- **Navegador Breezell**: interfaz del panel rediseñada, barra de dirección/búsqueda, modo incógnito y cierre automático cuando se cierra la última pestaña.
- **Panel de base de datos**: detección de SQLite del espacio de trabajo, CRUD completo para MongoDB/Oracle y renombrado de conexiones.
- **Mejoras del chat**: referencia a las 3 rondas recientes del historial, adjuntos, cita/copia de texto enriquecido, compresión manual de contexto y progreso de condensación.
- **Nuevos proveedores**: GitHub Copilot y Kimi Code (OAuth de dispositivo); optimización del uso/icono de Codex.
- **Super Memory**: interfaz sensible al tiempo (FreshBadge y tarjetas de recuperación).
- **Modelos/proveedores**: MiniMax M3, Opus 4.8 y glm-5.1; rediseño de la página de configuración compatible con OpenAI.
- **Centro de notificaciones**: pestañas en la barra lateral izquierda y diseño dividido más amplio.
- **Visualización de errores**: tarjetas de error estructuradas, detalles de error sin procesar expandibles y omisión de reintentos para errores permanentes.
- **Otros**: traducción al ruso y anillo/bandeja de uso de contexto.

### Correcciones

- **Agent/herramientas**: lectura siempre actualizada de archivos y sincronización de las herramientas de archivos con el disco.
- **Revisión/renderizado**: tablas GFM, espaciado de Explore y falta de memoria de Markdown/Mermaid en streaming durante sesiones largas.
- **Remoto/terminal**: cadena de herramientas SSH completa, redistribución del terminal de Windows, confusión de ID del terminal y bloqueo al cerrar pestañas.
- **Ajustes de interfaz**: el ajuste del ancho de la barra de actividad reduce el movimiento del panel; también se corrigieron la altura del panel de notificaciones, la redacción de días de conservación de Super Memory y otros detalles.

### Optimizaciones

- **Rendimiento**: mejora significativa de la tasa de aciertos de caché, del LCP de inicio/pantalla de carga y de la gestión de memoria de conversaciones largas.
- **Dependencias/base**: Electron 39.8 → 42.3.3.

## 1.1.5 · 2026-05-24

### Nuevas funciones

- **Cita y copia en el chat**: después de seleccionar texto en un chat, se puede convertir rápidamente en una cita Markdown o copiarlo directamente, conservando listas, bloques de código y etiquetas de nombres de archivo.
- **Notificación automática de comandos en segundo plano**: se envían notificaciones automáticamente cuando terminan tareas de terminal de larga duración, sin tener que comprobar el progreso repetidamente.
- **Renderizado de fórmulas matemáticas**: el chat ahora admite correctamente fórmulas matemáticas LaTeX, incluidas $x^2$ y $...$.
- **Rediseño de la visualización de errores**: los mensajes de error se muestran en tarjetas expandibles con copia del contenido completo en un clic.
- **Compatibilidad completa con desarrollo remoto SSH**: todas las llamadas de herramientas en hosts SSH remotos son compatibles.
- **Diagnóstico de bloqueos del streaming**: cuando una respuesta en streaming se detiene, los diagnósticos detallados indican si se debe a latencia ascendente, almacenamiento en búfer de red u otros motivos.
- **Barra de uso del contexto del modelo**: el selector de modelos muestra claramente por categoría el uso de tokens de la sesión actual.
- **Etiqueta «Modelo predeterminado»**: el selector de modelos identifica claramente el modelo predeterminado.
- **Actualización del panel de memoria a largo plazo**: nuevas etiquetas temporales como «Ahora mismo», «Hoy» y «Esta semana», estilo de cristal esmerilado y tarjetas de recuperación de memoria.
- **Mostrar el título del plan durante el streaming**: cuando el modelo genera un plan, su título aparece durante la salida en streaming.
- **Omisión automática de reintentos para errores permanentes**: los errores permanentes, como los fallos de autenticación, ya no provocan reintentos automáticos inútiles.
- **Compatibilidad con nuevos modelos**: añadimos modelos como Gemini 3.5 y Qwen 3.7.
- **Compatibilidad con la interfaz rusa**.
- **Tarjetas de herramientas del chat expandibles**: las salidas de herramientas como resultados de búsqueda y lecturas de archivos se pueden contraer y expandir.

### Correcciones

- Aumentamos el tiempo de espera de respuestas en streaming de 120 s a 180 s, con un aviso intermedio para modelos de inferencia más lenta.
- Corregimos el problema de capas de los menús desplegables de la página de configuración; los menús de proveedores de terceros ya no quedan ocultos.
- Corregimos la visualización de errores `[object Object]`.
- Corregimos el botón de copia del panel de errores que no funcionaba.
- Corregimos la congelación del cuadro de indicación de rutas de archivos, que ya no permanece tras desplazarse fuera de él.
- Optimizamos la combinación de colores de selección de texto del chat y corregimos variables de estilo que habían dejado de funcionar.
- Corregimos el desplazamiento pasante del selector de modelos: al desplazar el menú ya no se desplaza el área de chat inferior.
- Corregimos la compatibilidad del esquema para el modo de razonamiento y mejoramos la compatibilidad de parámetros de inferencia con el protocolo Claude.
- Optimizamos la vista previa en streaming de varios archivos; los indicadores de «N cambios» en tiempo real ya no se retrasan.
- Corregimos numerosos detalles de interfaz, incluidos desplazamiento, espaciado, alineación, animaciones y sugerencias.

### Optimizaciones

- **Actualización de la pila tecnológica subyacente**: Electron se actualizó a 42.2.0, con Chromium 148, Node.js 24 y V8 14.8.
- **Optimización de la gestión de memoria**: los historiales grandes del chat se escriben automáticamente en disco y los registros de inferencia se organizan según sea necesario para mantener ligeras las conversaciones largas.
- **Renderizado mejorado de gráficos Mermaid**: mejoramos la gestión de caché con limpieza activa de SVG al descargar, evitando la acumulación de memoria durante chats largos.

## 1.1.4 · 2026-04-26

### Nuevas funciones

- **Modelos de la serie DeepSeek V4**: añadimos elementos DeepSeek V4 a la lista/configuración de modelos para seleccionarlos directamente.
- **Interfaz de tarjetas «Slot» compatible con OpenAI**: rediseñamos la interfaz de tarjetas de las áreas de configuración compatibles con OpenAI.

### Correcciones

- Las barras laterales y la configuración ya no se «cuelgan»: después de cambiar de modelo y operar con reglas/memoria, se actualizan rápidamente sin reiniciar.
- Corregimos enlaces de archivos del chat que no se podían abrir o se analizaban incorrectamente.
- Hicimos más fiables las herramientas de terminal: ahora los comandos se ejecutan mediante el servicio de terminal del sistema.
- Corregimos los saltos y la altura errática del área de chat cuando aparecían o cambiaban de estado las tarjetas «Pensamiento/Contenido en streaming/Herramientas de terminal», así como un bloqueo causado por una referencia de variable.
- Actualizamos la vista previa de PDF y los comportamientos de uso/visualización de herramientas relacionadas.
- Corregimos la persistencia y el manejo de grandes volúmenes de resultados de herramientas para reducir anomalías o pérdidas de estado.
- Actualizamos los informes de errores LLM y los recursos de interfaz del área de chat.

### Optimizaciones

- Selección de paneles de modelos en el cuadro de entrada.
- Mayor estabilidad de las herramientas de terminal.

## 1.1.3-v2 · 2026-04-23

### Nuevas funciones

- Compatibilidad con el modelo GPT-5.5, añadido a todas las listas de proveedores.
- Añadimos el modelo Kimi K2.6, disponible en los principales proveedores (OpenRouter, Together AI, Fireworks, DeepInfra, etc.).
- Ahora se pueden mostrar fórmulas matemáticas en el chat (renderizado KaTeX).
- Ahora se pueden mostrar diagramas de flujo en el chat (renderizado de gráficos).
- Añadimos una herramienta de búsqueda web con control sobre la profundidad y los parámetros de tema.
- Actualizamos la herramienta de terminal al modo PTY para una experiencia más realista.
- Añadimos un índice de símbolos de código con compatibilidad para saltar a la definición.
- Añadimos una herramienta de análisis de dependencias (detección de ciclos, seguimiento de dependencias: archivos afectados por un cambio, cadena entre los archivos A y B y existencia de dependencias circulares).
- Skills ahora admite arrastrar y comprimir archivos y carpetas.
- Añadimos un indicador de estado de actualización de IDE a la barra de título.
- Renovamos por completo el panel multi-Slot: búsqueda, ordenación, comprobaciones de estado y limpieza por lotes de API no válidas.

### Correcciones

- Los chats largos ya no se congelan: corregimos el bloqueo de la interfaz al haber demasiados mensajes.
- El desplazamiento ya no vuelve al final al consultar el historial del chat.
- Corregimos fugas de subprocesos del terminal, evitando picos de memoria o bloqueos por procesos residuales.
- Corregimos la visualización de rutas de archivos: los enlaces ya no se convierten en rutas falsas por culpa de los puntos suspensivos.
- Corregimos el panel vacío de Super Memory; las etiquetas de razonamiento de IA ya no se filtran y dejan vacía la memoria.
- Corregimos el plegado de comandos del terminal: los comandos fallidos ya no quedan ocultos por comandos posteriores correctos.
- Corregimos el estilo del recordatorio flotante de tareas del plan, incluido el fondo de doble capa.
- Corregimos los saltos del chat al expandir la lista de archivos.
- La IA ya no pregunta repetidamente «¿continuar?» y ejecuta de forma autónoma (requiere autopruebas).
- Alineamos la barra de desplazamiento del cuadro de contenido de Skills.
- Corregimos casos en los que la ejecución reconocía el código de salida 0 aunque la compilación real había fallado.

### Optimización del rendimiento

- Optimizamos considerablemente el renderizado del chat.
- Añadimos memo al renderizado Markdown para evitar volver a analizar el mismo contenido.
- Optimización de memoria: ajustamos el umbral de persistencia de resultados de herramientas para evitar picos en conversaciones largas.
- Actualizamos el contador de tokens.
- Añadimos un límite superior LRU a la caché de mensajes.
- Nuevo diseño de la pantalla de inicio y del flujo de incorporación.

## 1.1.1 · 2026-04-11

### Nuevas funciones

- El panel de historial del chat ahora tiene un botón «Nueva conversación» para facilitar la operación.
- La funcionalidad de base de datos se amplió considerablemente: compatibilidad con Redis y MariaDB, confirmación al editar celdas, insignias con el número de tablas y apertura directa del panel de base de datos desde el chat.
- Las conversaciones de IA permiten cambiar entre los modos Plan/Agent para un flujo de trabajo más fluido.

### Correcciones y optimizaciones

- Corregimos la finalización de código repetida (finalización con Tab).
- Corregimos los saltos de página al enfocar la ventana del explorador de archivos.
- Corregimos informes falsos de desconexión al minimizar la ventana.
- Corregimos varios errores, como el índice de imágenes, las fugas de memoria IPC y los tiempos de espera LLM en el chat.
- Corregimos la pantalla blanca causada por el empaquetado de React y optimizamos el tamaño del paquete.
- Corregimos varios problemas, como paneles vacíos y deshacer en el comprobador CSS.
- Actualizamos a TypeScript 6.0 y Electron 41.2.0 para mejorar la estabilidad general.
- Pulimos ampliamente la interfaz: unificamos fondos y bordes de tarjetas de herramientas, alineamos iconos de pestañas del editor y corregimos el desplazamiento de bloques de diferencias, entre otros.

## 1.1.0 · 2026-04-09

### Nuevas funciones

- **Finalización de código gratuita**: todos los usuarios pueden usar ahora la finalización de código con IA sin configuración adicional.
- **Navegador integrado actualizado considerablemente**: admite simulación de dispositivos (vista previa móvil/tableta), títulos e iconos dinámicos de pestañas, control de zoom, inspector CSS optimizado y grabación en tiempo real de eventos de animación/transición.
- **Memoria de conversación más inteligente**: nuevo mecanismo automático de deduplicación y combinación para que la IA recuerde mejor el contenido anterior y evite almacenarlo dos veces.
- **Botón de alternancia de la barra lateral**: añadimos un botón rápido a la barra de título.
- **Optimización de la lista de tareas**: admite combinar tareas, ordenar por prioridad y nuevas animaciones de transición.
- **Panel de equipo rediseñado**: nuevo diseño de tema oscuro y carga de página más rápida.
- **Carga diferida de mensajes de conversación**: los historiales largos ya no se cargan todos a la vez, lo que acelera la apertura.
- **Mecanismo de caché de API**: añadimos caché de Responses API para reducir solicitudes duplicadas y ahorrar tokens.

### Mejoras

- Actualización del backend del editor: Electron a 41.2.0 y TypeScript a 6.0 para un funcionamiento más estable y fluido.
- Rediseñamos la interfaz de llamadas de herramientas de IA y unificamos los estilos de tarjetas para operaciones de archivos, herramientas MCP, etc.
- Optimizamos las diferencias de código: corregimos el desplazamiento en estado contraído, las barras horizontales y la visualización del color de fondo.
- Optimizamos las notificaciones del sistema para evitar avisos duplicados y no informar de desconexiones al minimizar.
- Optimizamos la detección de comandos de terminal para identificar con más precisión si se han ejecutado.
- Mejoramos el rendimiento de inicio optimizando el flujo de arranque y el renderizado de la lista de conversaciones.
- Evitamos el desbordamiento de memoria en segundo plano limpiando automáticamente la memoria acumulada durante el funcionamiento prolongado.

### Correcciones

- Corregimos que los mensajes en cola pudieran enviarse al hilo equivocado al cambiar de hilo de conversación.
- Corregimos que eliminar un adjunto de imagen pudiera borrar otros adjuntos de archivo.
- Corregimos que el proceso en segundo plano siguiera ejecutándose después de agotarse el tiempo de espera de una respuesta de IA.
- Corregimos el problema de compatibilidad con TrustedHTML que provocaba páginas en blanco.
- Corregimos que los enlaces del navegador integrado no abrieran correctamente páginas nuevas.
- Corregimos que los botones de opciones no aparecieran ocasionalmente al hacer preguntas a la IA.
- Corregimos los iconos de pestañas del editor desalineados.

## 1.0.9 · 2026-04-03

### Nuevas funciones

- **Automatización del navegador integrado**: integramos herramientas de navegador CDP (captura de pantalla, clic, entrada, navegación, instantánea DOM y registro de consola); el Agent de IA puede operar directamente páginas del navegador.
- **Simulación de vista del dispositivo**: el navegador integrado puede simular distintas resoluciones (móvil/tableta/escritorio) y ofrece una lista de dispositivos desplazable.
- **Gestión de pestañas del navegador**: títulos/iconos dinámicos, control de zoom, cambio entre varias pestañas y apertura rápida del panel del navegador desde el cuadro de entrada.
- **Llamadas paralelas de varias herramientas**: la IA puede devolver varias llamadas de herramientas para ejecutarlas en paralelo.
- **Botón de alternancia de la barra lateral en la barra de título**.
- **Cambio de panel Entanglement**: permite cambiar de panel de forma independiente y alinearlo automáticamente al ajustar la barra lateral.

### Correcciones

- Detección de finalización de comandos del terminal: activamos el protocolo OSC 633;D, corregimos la limpieza ANSI y aceleramos el juicio heurístico.
- Supresión de notificaciones del sistema de compañeros: los subhilos ya no envían notificaciones irrelevantes al sistema operativo.
- Anulación del modo Entanglement: el modo elegido por el usuario ya no queda anulado silenciosamente por el modo de programación.
- Fuga de intención: las etiquetas de intención del modo causal de Entanglement ya no aparecen en el texto mostrado.

### Optimizaciones

- Rendimiento de inicio: optimización O(n) del chat y persistencia de estadísticas de diferencias.
- Interfaz de herramientas de terminal: optimizamos los márgenes internos de la barra de título/barra inferior y corregimos el radio de esquina del botón «Abrir en el navegador».
- Posicionamiento del panel del navegador: usamos floating-ui para eliminar saltos y desplazamientos al abrirlo.
