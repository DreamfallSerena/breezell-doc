---
title: Aplicación móvil y servidor propio
description: Activa las conexiones del móvil desde Box, usa la red local, el acceso remoto de Breezell, un servidor propio o tu propio túnel, trabaja directamente en el teléfono, deja que la IA lo controle, y consulta la versión web y las soluciones a problemas.
outline: [2, 3]
---

# Aplicación móvil y servidor propio

La aplicación móvil de Breezell se puede usar de dos maneras:

- **Trabajar con los proyectos de un ordenador:** los archivos, el terminal y el Agent se ejecutan en ese ordenador; el teléfono sirve para consultar contenido, enviar mensajes y realizar operaciones. Puedes añadir varios ordenadores y gestionar por separado los proyectos y las conversaciones de cada uno.
- **[Trabajar directamente en el teléfono](#on-phone) (aplicación de Android):** los proyectos, los archivos y las conversaciones se guardan en el teléfono, el Agent trabaja en él y los modelos vienen de tu ordenador.

Si quieres usar tu propio VPS, consulta primero [Servidor propio](#own-server): sirve de intermediario entre el teléfono y un ordenador que ya tienes, por lo que ese ordenador debe permanecer encendido con Breezell en ejecución.

## ¿Dónde están los ajustes del móvil en Box? {#box}

La ruta completa en el ordenador es: **Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" />**.

1. Haz clic en «Box», a la izquierda de la barra de título, o ejecuta `Breezell: Open Settings` desde la paleta de comandos.
2. En el lado izquierdo de Box, despliega <BzWenben jian="box.title" /> y haz clic en <BzWenben jian="tab.phone" />.
3. Activa primero <BzWenben jian="box.phone.allow" />, en la parte superior. Está desactivado de forma predeterminada; al activarlo, el estado debería cambiar a <BzWenben jian="box.phone.status.on" />.

Más abajo en la misma página encontrarás los siguientes ajustes. Las tarjetas solo aparecen cuando las conexiones del móvil están activadas o tu cuenta ofrece el servicio correspondiente.

| Ajuste | Para qué sirve |
| --- | --- |
| <BzWenben jian="box.phone.addresses" /> | Direcciones de la red local y código QR de conexión |
| <BzWenben jian="box.phone.remote" /> | Conectarte a este ordenador a través de un nodo remoto de Breezell |
| <BzWenben jian="box.phone.servers.title" /> | Desplegar y gestionar tus propios servidores de retransmisión remota |
| <BzWenben jian="box.phone.web" /> | Usar la interfaz móvil en el navegador y consultar las URL disponibles |
| <BzWenben jian="box.phone.secrets" /> | Decidir si el teléfono puede solicitar que se muestren y copien las claves guardadas en el ordenador |
| <BzWenben jian="box.phone.account.title" /> | Horas de acceso remoto, saldo, paquetes de horas y consumo |
| <BzWenben jian="box.phone.devices" /> | Teléfonos conectados, sus versiones y botones para desconectarlos |
| <BzWenben jian="box.phone.port" />, <BzWenben jian="box.phone.external" /> | Cambiar el puerto local o introducir la dirección de tu VPN o túnel |

## Instalación, inicio de sesión y selección del modo {#install}

### Aplicación de Android y navegador de iPhone

En Android, instala el APK oficial de Breezell compatible con la versión actual de tu ordenador. Durante la primera instalación o una actualización, si Android te pregunta si permites que Breezell instale aplicaciones, concede el permiso siguiendo las instrucciones del sistema y continúa con la instalación.

En iPhone, iPad o dispositivos en los que no te resulte práctico instalar la aplicación, puedes usar la [versión web](#web) que ofrece el ordenador. Primero actívala en el ordenador y después abre la URL que aparece en la tarjeta. Esta guía no incluye un enlace de descarga de App Store cuya disponibilidad pública no se haya confirmado; la versión web tampoco es una aplicación sin conexión.

La interfaz móvil admite actualmente English, 繁體中文, 简体中文, 日本語 y 한국어. Si usas otro idioma, puedes elegir English; que la documentación esté disponible en ocho idiomas no significa que la interfaz móvil también lo esté.

### Primer inicio de sesión

1. La primera vez que abras la aplicación, elige la apariencia y el idioma y pulsa «Continue».
2. Pulsa «Sign in with browser», inicia sesión en el sitio de Breezell que se abre y vuelve a la aplicación móvil.
3. Si el navegador no vuelve automáticamente, puedes elegir «Reopen sign-in page» o introducir el código de inicio de sesión que ofrece el sitio. El código consta de 8 letras o números y tiene el formato `XXXX-XXXX`; no es el PIN de emparejamiento del ordenador. Si caduca, vuelve a iniciar el proceso de acceso.
4. Después de iniciar sesión, pulsa «Get started», elige una opción en la página de modos (en la aplicación de Android su título es **Where do you want to work?**, «¿Dónde quieres trabajar?») y pulsa «Continue». Marca «Remember my choice» para omitir la selección de modo la próxima vez.

Para conectarte a un ordenador, elige «Remote device mode»; para tener el proyecto en el teléfono, elige [**This phone** («Este teléfono»)](#on-phone).

El otro modo, «GitHub mode», permite explorar y modificar repositorios con tu propio token de GitHub y utilizar GitHub Actions. No se conecta a tu ordenador ni ofrece su terminal o un Agent local.

### Actualizar la aplicación de Android

Después de conectarte, abre «Computer settings ▸ Updates» desde la barra lateral del teléfono. Busca actualizaciones en «This phone» y sigue las indicaciones para descargar el APK y completar el instalador de Android. Si la nueva versión móvil exige actualizar el ordenador, actualízalo primero. Si se deniegan permisos nativos, puedes ajustarlos en la configuración del sistema.

Una versión de prueba y una versión oficial con firmas distintas no se pueden instalar directamente una sobre otra. No desinstales la aplicación solo para volver a intentar una descarga: al desinstalarla se borran el inicio de sesión y los ajustes del teléfono. Las versiones oficiales disponibles y los archivos de instalación son los que Breezell ofrece en ese momento.

## Trabajar directamente en el teléfono {#on-phone}

El propio teléfono es el espacio de trabajo: puedes ver archivos, cambiar código, usar el terminal y Git, y también pedir al Agent que se encargue directamente. Los proyectos, los archivos y las conversaciones se guardan en el teléfono.

| Se necesita | Requisito |
| --- | --- |
| Teléfono | La aplicación de Breezell para Android 8 o posterior (a partir de la 1.0.30). Ni la versión web ni iPhone tienen esta función |
| Ordenador | Breezell 1.4.777 o posterior, que aporta los modelos |
| Interruptor | **Box ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.models" />** en el ordenador, activado de forma predeterminada |

### Primeros pasos {#on-phone-start}

1. Después de iniciar sesión, en **Where do you want to work?** elige **This phone**. Si ya estás trabajando con un ordenador, puedes elegir **This phone** en la lista de ordenadores de la barra lateral.
2. Crea un proyecto o abre una carpeta existente.
3. Di al Agent en la conversación qué quieres que haga.

El Agent usa los modelos configurados en el ordenador, incluidos tus claves API, tus cuentas con sesión iniciada y los modelos de Breezell. Las solicitudes las envía el ordenador, el consumo se registra en él y las claves no se transmiten al teléfono. Por eso, para que el Agent trabaje, el ordenador tiene que estar en línea.

Desde la aplicación móvil 1.0.31 no hace falta cambiar antes al ordenador: al enviar un mensaje se conecta solo, también a través del acceso remoto de Breezell. Si el teléfono todavía no tiene ningún modelo, la primera vez que lo usas también se conecta por sí solo para obtenerlos y muestra **Connecting to the computer…** («Conectando con el ordenador…»). Una conexión remota de Breezell abierta de este modo termina cuando pasa alrededor de un minuto sin usarse, así que no sigue contando tiempo.

En estos casos sigue haciendo falta que intervengas:

- Nunca has elegido un ordenador: conéctate a uno al menos una vez.
- El ordenador no está en línea: enciende el ordenador y abre Breezell.
- Se han agotado las horas de acceso remoto: consulta [Usar el acceso remoto de Breezell](#breezell-remote).
- Ahora mismo hay otro teléfono conectado: sigue las indicaciones de la pantalla.

### ¿Dónde se guardan los proyectos? {#on-phone-files}

| Forma | Descripción |
| --- | --- |
| Creados dentro de Breezell | Otras aplicaciones no los ven. Al desinstalar Breezell se eliminan con él |
| **Phone storage** («Almacenamiento del teléfono») | Abre o crea proyectos en carpetas como Descargas o Documentos y lee y escribe directamente los archivos originales. Hay que permitir a Breezell el acceso a todos los archivos en los ajustes de Android |
| **Import a folder…** / **Import files…** («Importar una carpeta / archivos») | Se trabaja con los archivos copiados; los originales no cambian |

::: warning Antes de desinstalar
Los proyectos guardados dentro de Breezell solo existen en este teléfono. Antes de desinstalar, cópialos al ordenador o sácalos con **Save a copy…** («Guardar una copia») en el menú del archivo.
:::

### Copiar entre el teléfono y el ordenador {#on-phone-copy}

- En el menú de un archivo puedes elegir **Copy to this phone** («Copiar a este teléfono») o **Copy to** un ordenador.
- En el menú de una conversación puedes elegir **Continue on this phone** («Continuar en este teléfono») o continuar en un ordenador.
- No se copian los archivos de más de 20 MB, los que no se pueden leer ni los que se acaban de modificar en el destino; la pantalla muestra sus nombres.

En **Box ▸ This phone ▸ Phone workspace** puedes consultar los modelos y el espacio usado, recuperar archivos recién eliminados y borrar todos los proyectos y conversaciones. **Work while the app is out of view** («Trabajar aunque la aplicación no esté a la vista») decide si el Agent sigue trabajando cuando cambias a otra aplicación; mientras trabaja se muestra una notificación.

## Primera conexión: comprueba primero la conexión en la misma red {#first-connection}

### Preparar el ordenador y el teléfono

- Mantén Breezell en ejecución en el ordenador, inicia sesión en tu cuenta de Breezell y activa <BzWenben jian="box.phone.allow" />.
- En el teléfono, usa la aplicación móvil de Breezell o la [versión web](#web) que se explica más adelante. Inicia sesión en la misma cuenta de Breezell en ambos dispositivos; el plan de la cuenta debe incluir las funciones móviles.
- Para la configuración inicial, conecta el teléfono y el ordenador a la misma red local. El ordenador puede estar conectado por cable y el teléfono por Wi-Fi al mismo router.
- Si Windows pregunta si permites que Breezell acceda a la red, permite las redes privadas. El aislamiento de dispositivos de una red Wi-Fi de invitados puede impedir que el teléfono se conecte al ordenador.

### Escanear el código o introducir la dirección

1. Consulta la dirección en <BzWenben jian="box.phone.addresses" /> en el ordenador, por ejemplo, `192.168.1.20:7421`.
2. Añade un ordenador a la lista de ordenadores del teléfono y elige escanear el código QR o introducir manualmente la dirección que aparece en pantalla.
3. Selecciona ese ordenador e inicia sesión en la misma cuenta. Cuando se establezca la conexión, entra en sus proyectos.
4. Vuelve a <BzWenben jian="box.phone.devices" /> en el ordenador y comprueba que el teléfono aparece como <BzWenben jian="box.phone.signedIn" />.

`7421` es el puerto predeterminado del ordenador para las conexiones del móvil. Si lo has cambiado en Box, usa la nueva dirección. En el teléfono, `localhost` y `127.0.0.1` se refieren al propio teléfono y no sirven para indicar tu ordenador.

::: tip La red local también requiere iniciar sesión en una cuenta
La conexión local lleva las operaciones del proyecto directamente al ordenador, pero el inicio de sesión sigue necesitando el servicio de cuentas de Breezell. El tráfico de la red local no está cifrado; úsalo en una red de confianza.
:::

## ¿Qué opción elegir si no estás en la misma red Wi-Fi? {#connection-options}

| Método | Cuándo conviene | ¿El ordenador original debe seguir en ejecución? | Costes y condiciones |
| --- | --- | --- | --- |
| Red local | El teléfono y el ordenador están en la misma red | Sí | No consume horas de acceso remoto de Breezell |
| Acceso remoto de Breezell | Quieres conectarte directamente a tu ordenador desde fuera | Sí | Depende de los requisitos de tu cuenta, los precios y las horas de acceso remoto vigentes |
| Servidor propio | Ya tienes un VPS Linux y quieres gestionar tu propio nodo de retransmisión | Sí | No consume horas de acceso remoto de Breezell; el VPS se paga aparte |
| VPN o túnel propio | Ya tienes Tailscale, frp o un túnel HTTPS | Sí | Depende del servicio de red que uses; no consume horas de acceso remoto de Breezell |

### Usar el acceso remoto de Breezell {#breezell-remote}

1. Activa <BzWenben jian="box.phone.remote" /> en la misma página de ajustes del móvil del ordenador.
2. Espera a que la pantalla indique que se ha conectado a un nodo remoto. Si se rechaza la conexión, consulta primero los requisitos de la cuenta y el motivo del rechazo; después de corregirlo, desactiva y vuelve a activar la opción para reintentarlo.
3. Inicia sesión en la misma cuenta en el teléfono y selecciona ese ordenador y la ruta «Breezell remote» en la lista de ordenadores.

En <BzWenben jian="box.phone.account.title" /> puedes consultar el sistema de facturación actual, las horas restantes y el saldo. En <BzWenben jian="box.phone.account.packs" /> puedes comprar los paquetes de horas que ofrece la pantalla, y en <BzWenben jian="box.phone.account.detail" /> puedes consultar el consumo y el historial de facturación.

Las conexiones remotas sujetas a facturación acumulan tiempo según el número de teléfonos conectados: dos teléfonos conectados a la vez consumen las horas al doble de velocidad. Si el ordenador solo está en línea y ningún teléfono se ha conectado, no se contabiliza tiempo. La versión web también consume las mismas horas cuando se conecta mediante el acceso remoto de Breezell. Los precios, los plazos de validez y los requisitos de los planes son los que aparecen en la pantalla de tu cuenta.

## Configurar un servidor de retransmisión en tu propio VPS {#own-server}

### ¿Qué se configura?

<BzWenben jian="box.phone.servers.title" /> despliega un servicio de enlace remoto en tu propio servidor Linux a través de SSH para que un teléfono que esté fuera de la red pueda conectarse a este ordenador. Los proyectos, las llamadas a modelos y el terminal siguen ejecutándose en el ordenador. Después de desplegar el VPS, el ordenador original debe seguir encendido, con Breezell en ejecución y las conexiones del móvil permitidas.

Actualmente, este formulario no ofrece una opción para instalar un host independiente del Agent en tu VPS. Tampoco es un sistema de cuentas totalmente sin conexión: el inicio de sesión, la vinculación del servidor, la selección de rutas y la autorización de las conexiones siguen usando los servicios de Breezell.

### Preparación antes del despliegue

- Un servidor Linux con acceso SSH y arquitectura x64 o arm64.
- La dirección del servidor, el puerto SSH y una contraseña o clave privada válida.
- Para instalar automáticamente un servicio del sistema y ajustar el cortafuegos del sistema, se recomienda usar `root` o una cuenta con `sudo` sin contraseña. Tener la contraseña de acceso SSH no implica tener permisos de sudo.
- El servidor debe poder descargar el programa y conectarse a Breezell. Si no puede descargarlo directamente, el programa de despliegue intentará descargarlo en el ordenador y subirlo después.
- Abre los puertos de tráfico que indique la pantalla en los grupos de seguridad de la nube y en el cortafuegos. El ajuste automático del cortafuegos del sistema no modifica los grupos de seguridad de la nube.
- Si vas a usar un dominio, configura primero su DNS para que apunte al servidor y asegúrate de que el puerto TCP 443 sea accesible desde Internet para la conexión cifrada y la validación del certificado.

No necesitas instalar Node manualmente de antemano: el programa de despliegue prepara el entorno de ejecución necesario. Si no hay permisos disponibles para crear un servicio del sistema, puede utilizar un proceso en segundo plano. Comprueba si el resultado del despliegue indica que tendrás que volver a iniciarlo después de reiniciar el servidor.

### Rellenar el formulario para añadir un servidor {#server-form}

En **Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.servers.title" />**, haz clic en <BzWenben jian="box.phone.servers.add" />.

| Campo | Qué introducir |
| --- | --- |
| <BzWenben jian="box.phone.servers.host" /> | Nombre de host o IP, por ejemplo, `server.example.com`; no introduzcas una ruta de sitio web ni una URL completa con `https://` |
| <BzWenben jian="box.phone.servers.sshPort" /> | El valor predeterminado es `22`; introduce el puerto SSH real del servidor |
| <BzWenben jian="box.phone.servers.username" /> | El valor predeterminado es `root`; también puedes usar otra cuenta de Linux que tenga los permisos necesarios |
| <BzWenben jian="box.phone.servers.auth" /> | Elige contraseña o clave privada |
| <BzWenben jian="box.phone.servers.password" /> | La contraseña de acceso SSH si usas autenticación por contraseña |
| <BzWenben jian="box.phone.servers.privateKey" /> | Pega la clave privada completa en formato PEM u OpenSSH; no es la clave pública `.pub` ni una ruta de archivo |
| <BzWenben jian="box.phone.servers.passphrase" /> | Rellénalo solo si la propia clave privada está cifrada |
| <BzWenben jian="box.phone.servers.name" /> | Opcional; sirve para identificar este servidor en la lista |
| <BzWenben jian="box.phone.servers.domain" /> | Opcional, por ejemplo, `relay.example.com`; introduce solo el nombre de dominio |
| <BzWenben jian="box.phone.servers.remember" /> | Está activado de forma predeterminada; si lo desactivas, tendrás que volver a introducir las credenciales para actualizar, cambiar el dominio o desinstalar más adelante |

::: tip No confundas los tres tipos de puerto
SSH suele usar `22`; el ordenador espera las conexiones del móvil en `7421` de forma predeterminada; el nodo de retransmisión del VPS busca automáticamente un puerto libre a partir de `9100`. Abre los puertos que se usen realmente según el resultado del despliegue y no introduzcas `7421` como puerto SSH.
:::

### Desplegar, verificar y conectarse desde el teléfono {#server-connect}

1. Cuando hayas rellenado el formulario, pulsa <BzWenben jian="box.phone.servers.deploy" /> y mantén el ordenador y la conexión de red activos.
2. Consulta la tarjeta de despliegue: el programa inicia sesión por SSH, comprueba las instalaciones existentes, elige un puerto, vincula la cuenta, descarga e inicia el servicio y, por último, comprueba la conectividad y el primer reporte de estado.
3. Si aparece un problema con los puertos, el DNS o el reporte de estado, corrígelo usando las direcciones y los puertos que muestra la pantalla. Que el proceso se haya iniciado no basta para dar por hecho que un teléfono podrá conectarse desde fuera.
4. Al terminar, comprueba que <BzWenben jian="box.phone.servers.use" /> esté activado y que el estado del servidor permita que los teléfonos se conecten a través de él.
5. Inicia sesión en la misma cuenta en el teléfono, elige el ordenador original en la lista y selecciona la ruta «Your server».

El servidor de retransmisión es una ruta de conexión al ordenador original. Selecciónalo desde la lista de ordenadores de tu cuenta; no introduzcas `server.example.com:9100` como si fuera una dirección de conexión directa a un ordenador normal.

Si tienes tanto una ruta propia como una ruta remota de Breezell, el teléfono te permite elegir y recuerda tu elección. Si la ruta elegida deja de funcionar, te pedirá que selecciones otra. No cambiará silenciosamente a otro ordenador ni empezará a usar el acceso remoto oficial sujeto a facturación.

Después de conectar el teléfono a un ordenador de escritorio que permita gestionar servidores, también puedes abrir el mismo formulario en «Computer settings ▸ Phone ▸ Your own servers». Es ese ordenador el que realiza el despliegue por SSH, por lo que debe seguir en línea. El teléfono no tiene un campo general «Server URL» para cambiar el servidor de inicio de sesión de la cuenta de Breezell; la dirección de retransmisión propia tampoco es la dirección del servicio de inicio de sesión.

### Instalaciones existentes y mantenimiento posterior {#server-maintenance}

| Operación o situación | Resultado |
| --- | --- |
| La cuenta actual ya tiene un nodo que funciona correctamente | Se reutiliza la instalación existente; para cambiar el dominio, usa el ajuste de dominio por separado después del despliegue |
| Otra cuenta ya tiene un nodo propio | Si se puede leer la configuración existente, se añade como nodo compartido; si faltan permisos de lectura, el proceso se detiene y debes usar una cuenta SSH con los permisos adecuados |
| Se detecta un nodo remoto oficial | Se pregunta primero si quieres asumir su gestión o desinstalarlo y reemplazarlo; el reemplazo elimina el servicio anterior, así que comprueba el impacto en sus usuarios |
| <BzWenben jian="box.phone.servers.pause" /> / <BzWenben jian="box.phone.servers.resume" /> | Suspende o reanuda el uso por parte de esta cuenta sin desinstalar |
| <BzWenben jian="box.phone.servers.update" /> | Actualiza y reinicia el servicio del nodo; también permite reintentar la reparación después de resolver una avería |
| <BzWenben jian="box.phone.servers.setDomain" /> | Cambia el dominio y reinicia el servicio; si el certificado aún no está listo, consulta el estado real de la conexión |
| <BzWenben jian="box.phone.servers.rename" /> | Solo cambia el nombre que aparece en la lista de la cuenta |
| <BzWenben jian="box.phone.servers.remove" /> | Elimina la vinculación con la cuenta; <BzWenben jian="box.phone.servers.uninstall" /> está activado de forma predeterminada en la pantalla de confirmación, así que comprueba primero si también quieres eliminar el servicio remoto |

Si varias cuentas comparten el nodo, al eliminarlo solo se desvincula tu cuenta y no se desinstala el servicio para las demás. En cambio, las actualizaciones y los cambios de dominio pueden afectar a otras conexiones del nodo compartido. Después de añadir varios servidores, puedes usar <BzWenben jian="box.phone.servers.strategy" /> para elegir una estrategia que priorice la menor latencia, el menor número de conexiones o el orden de la lista.

## Usar tu propia VPN o un túnel HTTPS {#tunnel}

Si ya tienes una VPN o un túnel de acceso a tu red privada, puede que no necesites desplegar otro nodo de retransmisión.

1. Conecta la VPN o el túnel al ordenador que ejecuta Breezell y dirígelo al puerto del móvil que muestra Box, `7421` de forma predeterminada.
2. Vuelve a **Box ▸ <BzWenben jian="tab.phone" /> ▸ <BzWenben jian="box.phone.external" />** e introduce una dirección accesible desde el teléfono.
3. Pulsa <BzWenben jian="box.phone.apply" /> y escanea el código QR actualizado o añade la dirección manualmente en el teléfono.

| Método de red | Ejemplo de dirección externa |
| --- | --- |
| Una VPN como Tailscale | `100.88.1.2:7421` |
| frp o un túnel TCP | `frp.example.com:6000` |
| Túnel HTTPS | `https://phone.example.com` |

El túnel debe admitir WebSocket y dirigir tanto el tráfico de las páginas web como el de la conexión al mismo puerto del móvil. Introduce solo la dirección raíz, sin añadir `/host` ni ninguna otra ruta. El código QR incluye la dirección local y la externa para que el teléfono pruebe primero la red local en casa y use la dirección externa cuando estés fuera.

`host:port` no ofrece cifrado por sí mismo; si usas una VPN, la VPN protege la conexión. Las direcciones HTTPS utilizan transporte cifrado. Estas conexiones no consumen horas de acceso remoto de Breezell, aunque tu proveedor de VPN o túnel puede cobrar por su servicio. Para eliminar la dirección externa, deja el campo vacío y aplica el cambio.

## Usar la versión web en el navegador {#web}

1. Activa primero <BzWenben jian="box.phone.allow" /> en el ordenador y después <BzWenben jian="box.phone.web" />.
2. Espera a que terminen la descarga y el inicio. Este ordenador descarga y ejecuta la versión web; no necesitas instalar Docker por separado.
3. Abre una de las URL que aparecen en la tarjeta en el navegador de un teléfono, una tableta u otro ordenador. Una URL local puede tener el formato `http://192.168.1.20:7421/`.
4. Para acceder desde fuera de la red, usa la URL remota o del servidor propio que muestra la tarjeta, o dirige tu propio túnel HTTPS al mismo puerto.
5. Para buscar una versión nueva, pulsa <BzWenben jian="box.phone.web.check" />. <BzWenben jian="box.phone.web.open" />, junto a la URL, abre la página en el ordenador actual.

La versión web sigue necesitando que el ordenador original esté en ejecución. Al conectarte desde una página HTTPS, también necesitas una ruta de servidor cifrada disponible: el navegador no permite que una página segura se conecte a un WebSocket sin cifrar. Si el certificado aún no está listo, consulta el motivo concreto en la tarjeta, como un problema de DNS, el puerto 443 ocupado o la imposibilidad de acceder desde Internet.

## ¿Qué puedes hacer desde el teléfono? {#using-phone}

La tabla siguiente describe la conexión a un ordenador. En el espacio de trabajo propio del teléfono, el trabajo se hace en el teléfono; consulta [Trabajar directamente en el teléfono](#on-phone).

| Tarea | Operaciones y lugar de ejecución |
| --- | --- |
| Gestionar proyectos | Seleccionar proyectos del equipo conectado, explorar y abrir sus carpetas; el contenido se mantiene separado por equipo al cambiar de ordenador |
| Conversaciones y Agent | Usar los modelos, modos y herramientas de Breezell al conectarte al ordenador de escritorio; el trabajo se ejecuta en el ordenador |
| Archivos y código | Explorar archivos del equipo conectado, abrir código y vistas previas compatibles; los cambios se realizan en los archivos de ese equipo |
| Git | Consultar cambios, diferencias y las operaciones de Git disponibles en el equipo conectado; tanto la sesión de Git como los repositorios pertenecen a ese equipo |
| Terminal | Abrir y utilizar el terminal del equipo conectado; los comandos se ejecutan allí |
| Ajustes del ordenador | Abrir «Computer settings» desde la barra lateral del teléfono para modificar los ajustes de Box que ofrece el equipo conectado; las opciones dependen de sus capacidades y su versión |
| Plugins y vistas previas | Usar los plugins y visores compatibles con el teléfono; por ejemplo, abrir PDF después de instalar un lector de PDF para móvil |

### Elegir un proyecto, una conversación y un modelo

Después de conectarte, elige primero un proyecto. Puedes cambiar entre los proyectos existentes desde la barra lateral o pulsar «Open folder», buscar una carpeta en el equipo conectado y confirmar que quieres abrirla. La primera vez que te conectes a ese equipo se te pedirá que elijas un proyecto; en las conexiones siguientes se recuperarán el proyecto y la conversación recordados para ese equipo, siempre que sigan existiendo.

En «Chat», crea una conversación o abre una existente para continuarla. Los selectores de modo y modelo del cuadro de entrada usan las opciones que ofrece el ordenador; los parámetros compatibles y los modos de plugins también dependen de la versión del ordenador. Si el Agent solicita aprobar una herramienta o responder a una pregunta, puedes hacerlo directamente en la tarjeta del teléfono. Para detenerlo, usa el botón de parada de la conversación.

El clip permite añadir fotos, tomar una foto o adjuntar archivos, y también puedes mencionar archivos del proyecto. Los adjuntos se suben primero al ordenador y debes esperar a que termine la subida para enviar el mensaje. Actualmente se admiten hasta 10 adjuntos por mensaje, con un máximo de 20 MiB por archivo.

### Entrada de voz y cuentas {#voice-accounts}

Toca el micrófono del cuadro de entrada (**Voice input**, «Entrada de voz») para escribir hablando; tu ordenador convierte la voz en texto. La primera vez quizá tengas que esperar a que el ordenador descargue el modelo de voz. El navegador solo puede usar el micrófono en páginas abiertas con `https`.

La página de un proveedor en «Computer settings ▸ Models» puede listar las distintas cuentas con sesión iniciada en el ordenador, con los botones **Use** («Usar»), **Remove** («Quitar») y **Add account** («Añadir cuenta»), y también permite ajustar el nombre, la red y los modelos de cada cuenta. Las cuentas cuya sesión ha dejado de valer aparecen marcadas.

### Archivos de oficina, PDF e imágenes {#office-files}

La aplicación móvil y la versión web (desde la 1.0.28) pueden abrir, editar y guardar directamente Excel, Word, PowerPoint, PDF e imágenes, tanto si los archivos están en el ordenador como en GitHub. La función equivalente en el ordenador es Breezell Office, en el mercado de complementos.

### Editar archivos, usar Git y utilizar el terminal

Explora o busca en la página de archivos. Mantén pulsado un archivo para ver acciones como crear, cambiar el nombre, eliminar, copiar la ruta o añadirlo a una conversación. Después de abrir un archivo de código, pulsa «Edit», realiza los cambios y pulsa «Done» para guardarlos, o «Revert» para descartar el borrador. Si el archivo ha cambiado en el ordenador, vuelve a abrir la versión más reciente antes de editarlo y no fuerces su sobrescritura. Los archivos que no estén en UTF-8 no se pueden editar directamente.

En la página de Git, consulta los cambios y las diferencias, y después usa las operaciones de commit, push, historial y ramas que ofrece el equipo conectado. El teléfono usa el entorno de Git y la sesión de ese equipo; no traslada automáticamente el repositorio al teléfono.

En «Terminal», en la barra lateral, puedes añadir pestañas, elegir un shell disponible e introducir comandos y pulsar «Run». Los comandos pueden seguir ejecutándose cuando sales de la página del terminal, pero los terminales creados por el teléfono se cierran cuando termina la conexión de ese teléfono. Sirve para ejecutar comandos y consultar su salida; no debe tratarse como un TTY completo de un escritorio remoto.

### Distinguir los ajustes del ordenador de los del teléfono

«Computer settings» modifica los ajustes de Box del ordenador conectado, como los modelos, las opciones de funciones, la memoria y las conexiones del móvil. «This phone» gestiona la apariencia, el idioma, las notificaciones, las conexiones, los permisos y los plugins del propio teléfono; estos ajustes se guardan en él.

En «This phone ▸ Plugins» puedes consultar los plugins móviles instalados y los disponibles en el mercado. Los plugins móviles controlan la apariencia y la visualización de archivos del teléfono y son independientes de los plugins del ordenador. Para acceder a Super Memory del ordenador, entra en «Computer settings»; según las capacidades disponibles, puedes buscar, consultar o editar recuerdos. Si el equipo lo permite, también puedes abrir el navegador del ordenador desde la barra lateral; las operaciones se ejecutan en el ordenador.

«Computers», en la barra lateral, permite cambiar de ordenador, escanear un código o añadir la dirección de un ordenador. Puedes conservar varios ordenadores en la lista a la vez; añadir uno no sustituye a los existentes. Tanto la conexión como la reconexión se dirigen al equipo que hayas elegido. Si está desconectado, selecciona otro equipo manualmente.

### Notificaciones, conexión en segundo plano y permisos

En «This phone ▸ Notifications», configura las notificaciones y el sonido de finalización del Agent; ambas opciones están activadas de forma predeterminada. En Android, «This phone ▸ Connection ▸ Stay connected in the background» mantiene la conexión siempre que estés conectado de forma predeterminada. También puedes elegir mantenerla solo mientras trabaja el Agent o no mantenerla. Cuando está activada, aparece una notificación permanente.

En «This phone ▸ Permission center», comprueba los permisos de notificaciones, cámara y, en Android, ejecución en segundo plano. Escanear códigos requiere la cámara. Para elegir fotos y archivos se usa el selector del sistema y solo se accede al contenido que selecciones. Si ya se ha denegado un permiso, sigue las indicaciones en pantalla para ir a los ajustes del sistema.

Las notificaciones de finalización dependen de que el teléfono siga recibiendo eventos del equipo conectado. No se garantiza que lleguen si el teléfono está sin conexión, se ha forzado el cierre de la aplicación o el ordenador está apagado. iPhone y los navegadores tampoco tienen el mismo servicio de mantenimiento de la conexión en segundo plano que Android.

Apagar la pantalla del teléfono, cambiar a otra aplicación, cambiar de red o poner el ordenador en suspensión puede interrumpir la conexión. Al volver a abrir la aplicación, comprueba primero el equipo seleccionado y el estado de la conexión. Que el teléfono se desconecte no significa que el Agent del equipo conectado se haya detenido.

## Dejar que la IA controle la pantalla del teléfono {#screen-control}

Di directamente en la conversación lo que quieres hacer y la IA puede abrir aplicaciones en el teléfono, tocar, deslizar y escribir texto por ti.

### Versiones y permisos {#screen-control-setup}

- **Android:** requiere la aplicación de Breezell en Android 11 o posterior. No funciona en el navegador.
- **iPhone:** solo puede abrirte la aplicación; después la manejas tú.
- Cuando necesita un permiso, el teléfono lo pregunta por sí mismo. También puedes ver los pasos que faltan en **This phone ▸ Screen control** («Este teléfono ▸ Control de pantalla»).
- Lo principal es activar **Breezell screen control** («control de pantalla de Breezell») en los ajustes de Android. Si la aplicación no se instaló desde una tienda, puede que antes tengas que **Allow restricted settings** («Permitir ajustes restringidos»). En algunas versiones de Android también hay que activar el teclado **Breezell typing**.

### Elegir qué pantalla controlar {#screen-target}

Elígelo junto al cuadro de entrada del teléfono; la IA solo toca lo que hayas elegido:

| Opción | Resultado |
| --- | --- |
| **This phone** («Este teléfono») | Maneja las aplicaciones del teléfono, sin tocar el ordenador |
| **The computer** («El ordenador») | Usa el ratón y el teclado del ordenador, sin tocar el teléfono; el control del ordenador se activa a la vez en él |
| **No screen** («Sin pantalla») | Responde y trabaja en el proyecto como siempre |

Al abrir una aplicación, en **How apps open** («Cómo se abren las apps») puedes elegir **Full screen** (pantalla completa) o **Small window** (ventana pequeña). Si no se admiten las ventanas pequeñas, se usa la pantalla completa.

### Control en tiempo real {#live-control}

Con la aplicación móvil 1.0.30 y el ordenador 1.4.777 o posteriores, el Agent puede seguir lo que se mueve en la pantalla, por ejemplo un juego sencillo. Requiere Android 11 o posterior, y antes de empezar el teléfono pregunta si permites capturar la pantalla. Si tocas la pantalla o pulsas detener, lo suelta.

::: warning Ten cuidado al usarlo
- Antes de pagar, eliminar o enviar (incluido deslizar para pagar o para confirmar) te pregunta.
- Mientras trabaja, la imagen de la pantalla y los nombres de los botones y campos se envían al modelo que has elegido; en la parte superior de la pantalla hay siempre un aviso y puedes pulsar **Stop** en cualquier momento.
- Las contraseñas las escribes siempre tú.
:::

## Ajustes habituales y cómo detener las conexiones {#settings}

| Ajuste | Valor predeterminado | Descripción |
| --- | --- | --- |
| <BzWenben jian="box.phone.allow" /> | Desactivado | Determina si el ordenador inicia el servicio de conexión del móvil |
| <BzWenben jian="box.phone.remote" /> | Desactivado | Determina si se esperan conexiones del móvil a través del servicio remoto oficial de Breezell |
| <BzWenben jian="box.phone.web" /> | Desactivado | Determina si se ofrece la versión web en el mismo puerto |
| <BzWenben jian="box.phone.port" /> | `7421` | Puedes cambiarlo por un número entero entre `1024–65535`; pulsa <BzWenben jian="box.phone.apply" /> para guardar |
| <BzWenben jian="box.phone.external" /> | Vacío | Dirección de tu VPN o túnel; no es la dirección de la API de un modelo |
| <BzWenben jian="box.phone.secrets" /> | Desactivado | Permite que el teléfono solicite mostrar o copiar las claves guardadas en el ordenador en cada ocasión; el ordenador muestra una notificación cada vez que las envía |
| <BzWenben jian="box.phone.models" /> | Activado | Si los proyectos del teléfono pueden usar los modelos de este ordenador; al desactivarlo, trabajar desde el teléfono con los proyectos del ordenador no se ve afectado |

Con <BzWenben jian="box.phone.secrets" /> desactivado, para cambiar desde el teléfono la dirección de un servicio de modelos hay que volver a introducir la clave, porque las claves guardadas no se envían a la dirección nueva; para hacer desde el teléfono una copia de seguridad de la configuración también hay que activarlo antes.

En <BzWenben jian="box.phone.devices" /> puedes consultar el estado de inicio de sesión y la versión de los teléfonos y pulsar <BzWenben jian="box.phone.disconnect" /> para desconectar un dispositivo concreto. Cuando termina la sesión del teléfono, o el ordenador cierra sesión o cambia de cuenta, los teléfonos conectados se desconectan automáticamente.

Desactivar <BzWenben jian="box.phone.allow" /> detiene el servicio de conexión del móvil y cierra inmediatamente los terminales que el teléfono haya iniciado en este ordenador y las ventanas abiertas para él. Puedes desactivarlo cuando no necesites las funciones móviles, pero guarda primero tu trabajo.

Si eliges guardar las credenciales SSH, se almacenan cifradas en el ordenador. El servicio de cuentas de Breezell sigue gestionando la vinculación de la cuenta, las direcciones, el estado y las estadísticas de los equipos de las rutas propias. El transporte cifrado no equivale a cifrado de extremo a extremo. Antes de activar <BzWenben jian="box.phone.secrets" />, ten también en cuenta que la propia conexión local no está cifrada.

## Solución de problemas {#troubleshooting}

| Situación | Qué comprobar |
| --- | --- |
| No encuentras los ajustes del móvil | Abre Box, despliega <BzWenben jian="box.title" /> y busca <BzWenben jian="tab.phone" />; actualiza la versión del ordenador si es necesario |
| No aparece ninguna dirección local | Comprueba que el ordenador esté conectado por Wi-Fi o cable y que las interfaces de red funcionen correctamente |
| No puedes conectarte después de escanear | Prueba primero manualmente la dirección local que aparece en pantalla; comprueba el cortafuegos para redes privadas, el aislamiento de la red de invitados y que ambos dispositivos estén realmente en la misma red local |
| No puedes usar la cámara | Permite el acceso a la cámara en el centro de permisos del teléfono o en los ajustes del sistema, o introduce manualmente la dirección del ordenador |
| El navegador no vuelve después de iniciar sesión | Vuelve a la aplicación y abre de nuevo la página de inicio de sesión o introduce el código de 8 caracteres que ofrece el sitio; si ha caducado, inicia el proceso otra vez |
| Se desconecta o no llegan notificaciones al pasar a segundo plano | En Android, comprueba el mantenimiento de la conexión en segundo plano y los permisos de notificaciones y ejecución en segundo plano; iPhone y los navegadores tienen restricciones diferentes |
| El puerto ya está en uso | Cambia <BzWenben jian="box.phone.port" /> por un puerto libre, aplica el cambio y vuelve a escanear o actualiza la dirección guardada en el teléfono |
| Se conecta, pero falla el inicio de sesión | Comprueba que ambos dispositivos usen la misma cuenta, que el servicio de inicio de sesión sea accesible y que la cuenta incluya las funciones móviles |
| El servicio remoto oficial rechaza la conexión | Lee el motivo del rechazo, comprueba los requisitos de acceso remoto, las horas restantes y el saldo y, después de corregirlo, vuelve a activar el interruptor remoto |
| No puedes conectarte al VPS por SSH | Comprueba el host, el puerto SSH, el usuario, la clave privada o contraseña y los grupos de seguridad; no uses el puerto del móvil como puerto SSH |
| El VPS está en ejecución, pero el teléfono no se conecta | Abre el puerto TCP real del nodo según el resultado del despliegue; que el nodo envíe reportes de estado no significa que su puerto de tráfico sea accesible desde fuera |
| El dominio o el cifrado no están listos | Comprueba el DNS, el acceso al puerto TCP 443 desde Internet, los servicios que ya lo ocupen y los mensajes del despliegue; después actualiza el nodo o vuelve a aplicar el dominio |
| Se indica que la clave de host SSH ha cambiado | Comprueba primero si se ha reinstalado o sustituido el servidor; después de confirmarlo, vuelve a introducir las credenciales |
| La versión web no muestra una URL | Espera a que terminen la descarga y la preparación del certificado; sigue las indicaciones de la tarjeta para comprobar la versión, el DNS, el puerto 443 y el estado del nodo remoto |
| Deja de funcionar al apagar el ordenador | La red local, el acceso remoto de Breezell, la retransmisión propia y los túneles dependen de que el ordenador original siga encendido con Breezell en ejecución. En el [espacio de trabajo del teléfono](#on-phone) sigues pudiendo ver archivos y cambiar código, pero el Agent necesita que el ordenador aporte los modelos |
| El espacio de trabajo del teléfono no tiene modelos | Actualiza el ordenador a la 1.4.777 o posterior y mantenlo en línea, comprueba que <BzWenben jian="box.phone.models" /> esté activado y que ambos usen la misma cuenta |
| No aparece un ajuste en el teléfono | El tipo de equipo, la versión del teléfono, la versión del ordenador y las capacidades disponibles pueden variar; consulta primero las actualizaciones |
| No sabes cómo reintentar un despliegue fallido | Para un servidor nuevo, corrige la causa y vuelve a añadirlo; para un nodo existente, pulsa <BzWenben jian="box.phone.servers.update" />. Cerrar la tarjeta del resultado no desinstala el servicio |

Para configurar los modelos y las claves de API, consulta [API personalizada](./custom-api). Para las aprobaciones de herramientas, las notificaciones y el comportamiento del Agent, consulta [Resumen de opciones de funciones](./feature-options-overview).
