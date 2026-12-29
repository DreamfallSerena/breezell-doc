---
title: Pool de cuentas
description: Pon claves de API y cuentas con sesión iniciada en un pool, úsalas desde otros agentes y programas y reparte claves con límites y fecha de caducidad.
---

# Pool de cuentas

El pool de cuentas reúne en un solo sitio tus claves de API y tus sesiones de suscripción. Cuando un mismo modelo tiene varios orígenes, si uno falla o se agota se pasa al siguiente. También puede abrir en este equipo una pasarela para que la usen Claude Code, Codex u otras aplicaciones, y repartir claves a otras personas u otros ordenadores.

Abre Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />. No hace falta instalar ningún complemento.

| Pestaña | Para qué sirve |
| --- | --- |
| <BzWenben jian="box.accountPool.tab.start" /> | Pone claves y suscripciones en el pool en unos pocos pasos, y cada paso se puede saltar. |
| <BzWenben jian="box.accountPool.tab.routes" /> | Gestiona canales, claves y rutas. |
| <BzWenben jian="box.accountPool.groups" /> | Hace que varios orígenes se repartan el trabajo o se releven según una estrategia. |
| <BzWenben jian="box.accountPool.tab.connect" /> | Inicia la pasarela y conecta un agente. |
| <BzWenben jian="box.accountPool.tab.share" /> | Reparte claves a otras personas, ordenadores o herramientas. |
| <BzWenben jian="box.models.tab.monitor" /> / <BzWenben jian="box.models.tab.logs" /> | Muestra el estado y el registro de solicitudes. |

## Añadir claves y cuentas {#add}

- Pulsa <BzWenben jian="box.accountPool.newChannel" /> y pega la dirección y la clave del proveedor. La forma básica de añadir un servicio propio se explica en [API personalizada](./custom-api).
- Varias claves de un mismo proveedor se pueden pegar de una vez, una por línea.
- Con <BzWenben jian="box.accountPool.import.open" /> se listan los proveedores configurados en Claude Code, Codex, CC Switch o Magpie de este equipo. No se añade nada hasta que los marques y los añadas.
- Para las cuentas con sesión, inicia sesión primero como se explica en [Cuentas y uso](./accounts-and-usage#add). Las cuentas de Claude no se pueden poner en el pool.

## Grupos de enrutamiento {#groups}

Un grupo de enrutamiento hace que los distintos orígenes de un mismo modelo se usen según la estrategia que elijas, por ejemplo en orden, por turnos, el de menor carga o el que responde antes. También puedes poner un alias a un modelo y fijar el grupo predeterminado. Después de cambiarlo, haz una simulación con <BzWenben jian="box.accountPool.preview" />: no se conecta ni gasta cuota.

## Conectar un agente o un programa {#connect}

1. Abre <BzWenben jian="box.accountPool.tab.connect" /> y pulsa <BzWenben jian="box.accountPool.connect.save" />.
2. Elige la herramienta que usas: Claude Code, Codex, OpenCode, Gemini CLI u otra aplicación en la que se puedan indicar una dirección base OpenAI o Anthropic y una clave.
3. Deja que Breezell modifique el archivo de configuración (antes de escribir te pregunta, el archivo original se conserva y puedes pulsar <BzWenben jian="box.accountPool.agentFiles.restore" />), o copia lo que muestra la pantalla y configúralo tú.

A tener en cuenta:

- La pasarela funciona mientras Breezell está abierto. Si quieres que siga dando servicio al cerrar Breezell, puedes instalar el complemento «Breezell Model Gateway».
- Para los agentes que se ejecutan en WSL o por SSH, copia tú el contenido y configúralos.
- Para que la pasarela ofrezca también los modelos de las cuentas con las que has iniciado sesión en Breezell, activa además «<BzWenben jian="box.accountPool.connect.signIns" />».

## Repartir claves a otros {#share}

En <BzWenben jian="box.accountPool.tab.share" />, crea una clave para cada persona, ordenador o herramienta. La clave solo se muestra al crearla; cópiala en ese momento. Cada clave se puede configurar así:

| Elemento | Descripción |
| --- | --- |
| <BzWenben jian="box.accountPool.share.models" /> | Todos los modelos, o solo los que marques. |
| <BzWenben jian="box.accountPool.share.limits" /> | Solicitudes por minuto y por día, tokens por día y por mes, y el total de solicitudes y de tokens. Vacío significa sin límite. |
| <BzWenben jian="box.accountPool.share.expires" /> | Fecha de caducidad. Vacía significa que vale hasta que la revoques. |
| <BzWenben jian="box.accountPool.share.account" /> | La clave usa solo una cuenta concreta. Si esa cuenta no está disponible, la clave recibe un error en lugar de usar otra. |

Los contadores diarios vuelven a empezar a medianoche y los mensuales el día 1, según la hora de este equipo. Una clave se puede pausar o <BzWenben jian="box.accountPool.sharing.revoke" />; la revocación es inmediata y también interrumpe las respuestas en curso.

Las claves sirven siempre en este equipo. Para que se conecten otros ordenadores hay que activar además una de estas opciones:

- **Red local**: <BzWenben jian="box.accountPool.sharing.title" />. El tráfico no va cifrado; actívalo solo en una red de confianza.
- **Túnel o proxy inverso**: haz que Cloudflare Tunnel, ngrok, frp o nginx apunten a la pasarela. Usa una dirección HTTPS.

## Riesgos que debes conocer antes de usarlo {#risks}

::: warning Quien tiene la clave está usando tus cuentas
- Su consumo y su coste recaen en tus claves y suscripciones. Pon límites y fecha de caducidad, y revoca las claves cuando ya no hagan falta.
- Algunos proveedores no permiten que otras personas usen tu cuenta. Antes de compartir los modelos de una cuenta, lee sus condiciones y actívalo solo cuando esté permitido, por ejemplo solo para tus propios dispositivos.
- Las claves y los archivos de cuentas del pool son datos sensibles; no se los envíes a otras personas.
:::

Con <BzWenben jian="box.accountPool.redact" /> activado, las claves y las direcciones de correo que se reconozcan se sustituyen antes de enviar, pero no se garantiza que se detecten todas.
