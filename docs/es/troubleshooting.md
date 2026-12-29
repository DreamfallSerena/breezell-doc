---
title: Solución de problemas
description: Elige la descarga correcta de Breezell para macOS, Windows o Linux, y soluciona los avisos de macOS «Breezell.app está dañado» y «desarrollador no identificado»; también explica cómo volver a una versión anterior, las conversaciones que no se abren, el inicio de sesión de Gemini y los problemas de proxy y red.
---

# Solución de problemas

Esta página reúne soluciones para problemas habituales de instalación, inicio y uso. Iremos añadiendo más casos a medida que surjan.

::: tip Sobre las pantallas de esta página
Las imágenes de la página de descargas son capturas de breezell.com, que está en inglés. El cuadro de diálogo de macOS y la ventana de Terminal están dibujados para mostrar lo que verás en un Mac.
:::

## Elegir la descarga correcta {#download}

Abre la página de descargas en [breezell.com/download](https://breezell.com/download). En la parte superior te recomienda la compilación para tu equipo; más abajo, elige tu plataforma para ver todas las compilaciones.

<BzJietu ming="web-download" />

| Plataforma | Compilación | Para |
| --- | --- | --- |
| macOS | Apple Silicon | Mac con chip M1, M2, M3, M4 o posterior |
| macOS | Intel | Mac más antiguos con procesador Intel |
| macOS | Universal | Ambos tipos de Mac, como compilación heredada |
| Windows | x64 · System / ARM64 · System | Se instala para todos los usuarios del equipo; requiere permisos de administrador |
| Windows | x64 · User / ARM64 · User | Se instala solo para tu usuario; no requiere permisos de administrador |
| Linux | .deb | Ubuntu, Debian y sus derivadas (x64, ARM64) |
| Linux | .rpm | Fedora, RHEL, CentOS y sus derivadas (x64, ARM64) |

Para comprobar el chip de tu Mac, abre el menú Apple ▸ **Acerca de este Mac** (About This Mac). Las versiones anteriores aparecen en **View past versions**, al final de la página de descargas.

## Instalar Breezell en macOS {#install-macos}

1. Descarga la compilación para tu Mac desde la página de descargas.
2. Abre la imagen descargada y arrastra **Breezell.app** a **Aplicaciones** (Applications). Espera a que termine la copia.
3. Inicia Breezell desde **Finder ▸ Aplicaciones**.

## «Breezell.app está dañado» o «desarrollador no identificado» {#damaged}

macOS marca con un atributo de cuarentena las aplicaciones descargadas fuera de App Store. En algunos Mac, esto hace que macOS se niegue a abrir Breezell con un aviso como este, aunque la aplicación no esté dañada:

<BzXiazai ye="jinggao" />

Haz clic en **Cancelar** (Cancel), no en **Trasladar a la Papelera** (Move to Trash), y sigue una vez los pasos de abajo. Los mismos pasos aparecen en la página de descargas cuando se selecciona macOS:

<BzJietu ming="web-download-mac" />

### 1. Abre Terminal {#open-terminal}

Pulsa **Comando (⌘) + barra espaciadora** (Command + Space) para abrir Spotlight, escribe **Terminal** y pulsa **Retorno** (Return). También puedes encontrarlo en **Aplicaciones ▸ Utilidades ▸ Terminal** (Applications ▸ Utilities ▸ Terminal).

### 2. Elimina el atributo de cuarentena de Breezell {#remove-quarantine}

Pega este comando y pulsa **Retorno**:

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Breezell.app"
```

Terminal te pide la contraseña de administrador del Mac. Escríbela y pulsa **Retorno**; los caracteres no se muestran mientras escribes.

<BzXiazai ye="zhongduan" />

Si no aparece ninguna salida, normalmente el comando ha funcionado. Solo elimina el atributo de cuarentena de **Breezell.app**; Gatekeeper y las comprobaciones de seguridad de las demás aplicaciones siguen como están.

### 3. Abre Breezell de nuevo {#reopen}

Vuelve a **Aplicaciones** e inicia Breezell.

::: warning Seguridad
Haz esto solo con Breezell descargado del sitio web oficial. No elimines el atributo de cuarentena de aplicaciones cuyo origen no sea de confianza.
:::

## «No such file or directory» {#no-such-file}

El comando no encontró la aplicación en `/Applications/Breezell.app`. Mueve Breezell a **Aplicaciones** y comprueba que se llame exactamente **Breezell.app**. Si la guardas en otro lugar, sustituye `/Applications/Breezell.app` en el comando por su ruta real.

## Algo falla tras una actualización y quieres volver a la versión anterior {#rollback}

1. Abre <BzWenben jian="box.updates.title" />, al final de la barra lateral de Box.
2. Pulsa <BzWenben jian="perf.version.check" />.
3. En «<BzWenben jian="perf.version.versions" />», busca la versión que quieres y pulsa <BzWenben jian="perf.version.switch" />.
4. Reinicia Breezell para que se aplique.

Para volver a la versión original del instalador, pulsa <BzWenben jian="perf.version.revert" />. Si después de retroceder vuelve a aparecer el aviso de actualización, basta con pulsar <BzWenben jian="box.updates.card.later" />. Cuéntanos también el problema que has tenido.

## Una conversación no se abre o ha desaparecido su contenido {#conversations}

Actualiza primero a la última versión. Las versiones nuevas corrigen cierres y cargas interminables cuando hay muchas conversaciones, muchas imágenes o imágenes muy grandes.

Una conversación que no se abre indica de qué caso se trata:

| Mensaje en pantalla | Significado | Qué hacer |
| --- | --- | --- |
| <BzWenben jian="chat.loadFailed.title" /> | Los mensajes siguen en este equipo; esta vez no se han podido leer. | Pulsa <BzWenben jian="chat.loadFailed.retry" />. |
| <BzWenben jian="chat.gone.title" /> | Lo más probable es que Breezell se cerrara de forma inesperada antes de guardar; los mensajes no se pueden recuperar. Los archivos modificados no se ven afectados. | Envía un mensaje para continuar, o pulsa <BzWenben jian="chat.gone.remove" />. |

Si se te avisa de que lleva varios minutos sin poder guardar, no cierres Breezell todavía: copia fuera el contenido importante y ponte en contacto con nosotros.

## Ha desaparecido el inicio de sesión de Gemini con la cuenta de Google {#gemini}

Las dos formas de iniciar sesión en Gemini con una cuenta de Google se han eliminado. Usa en su lugar una clave de API de Gemini (consulta [API personalizada](./custom-api)). En las conversaciones que usaban la cuenta de Google, vuelve a elegir un modelo. Si ya usabas una clave de API, no te afecta.

## Un proxy o la red bloquean al proveedor {#network}

Primero diagnostica en qué capa se atasca:

1. Abre Box ▸ <BzWenben jian="box.perf.group" /> ▸ <BzWenben jian="box.perf.network" />.
2. Pulsa <BzWenben jian="netDiag.run" />. Comprueba por orden DNS, proxy, conexión, TLS y HTTP. El diagnóstico no lleva tu clave ni gasta cuota.
3. Si tienes que informar del problema, pulsa <BzWenben jian="netDiag.copy" />.

Después ajusta la ruta de ese proveedor: en el proveedor, pulsa <BzWenben jian="providerNetwork.title" />.

| Modo | Cómo conecta |
| --- | --- |
| <BzWenben jian="providerNetwork.mode.direct" /> | Sin pasar por un proxy. |
| <BzWenben jian="providerNetwork.mode.system" /> | Sigue la configuración de proxy actual del equipo. |
| <BzWenben jian="providerNetwork.mode.global" /> | Siempre por el proxy del sistema. Si no hay un proxy del sistema activo, las solicitudes dan error. |
| <BzWenben jian="providerNetwork.mode.custom" /> | Tú indicas un proxy HTTP o SOCKS5. |

Si no sabes cuál elegir, pulsa <BzWenben jian="providerNetwork.autoDetect" />. Para un proxy propio puedes pulsar <BzWenben jian="providerNetwork.probe.test" />. El chat necesita un túnel HTTPS; si solo funciona HTTP, prueba con SOCKS5 o usa un proxy que admita túneles HTTPS.

## ¿Sigues sin poder resolverlo? {#contact}

Contáctanos a través de la [página de contacto](https://breezell.com/contact) indicando tu sistema operativo, la versión de Breezell y el mensaje exacto que ves.
