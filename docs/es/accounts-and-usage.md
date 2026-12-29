---
title: Cuentas y uso
description: Inicia sesión con varias cuentas en un mismo proveedor, cambia de cuenta a mano o automáticamente, consulta el consumo de cada una y exporta e importa las cuentas.
---

# Cuentas y uso

En los proveedores en los que se inicia sesión con una cuenta (por ejemplo OpenAI Codex o GitHub Copilot) puedes tener varias cuentas a la vez. Cuando una se agota, se pasa a la siguiente, y puedes ver cuánto ha gastado cada una. Para conectar tus propios servicios con una clave de API, consulta [API personalizada](./custom-api).

Todos los proveedores en los que se inicia sesión con una cuenta admiten varias cuentas; la lista está en [API personalizada](./custom-api#account-sign-in).

## Añadir una cuenta {#add}

1. Abre Box ▸ <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.models.nav.providers" /> y entra en el proveedor con inicio de sesión que quieras.
2. En la lista «<BzWenben jian="box.accounts.title" />», pulsa <BzWenben jian="box.accounts.add" />.
3. Completa el inicio de sesión como indique la pantalla: en el navegador, o escribiendo un código en la página que se abre. En algunos proveedores hay que elegir antes <BzWenben jian="box.accounts.region" />.

Las cuentas anteriores se conservan. Si inicias sesión con una cuenta que ya está en la lista, no se añade otra entrada. Los distintos espacios de trabajo de ChatGPT con el mismo correo cuentan como cuentas distintas.

En la aplicación móvil y en la versión web, Box ▸ Modelos también permite ver, cambiar, quitar y añadir cuentas.

## Cambiar y gestionar {#switch}

- Pulsa <BzWenben jian="box.accounts.switch" /> en una cuenta y pasa a estar «<BzWenben jian="box.accounts.inUse" />». La siguiente solicitud de todas las conversaciones la usa.
- Las que no quieras se pueden <BzWenben jian="box.accounts.remove" />; en la cuenta en uso es <BzWenben jian="box.accounts.signOut" />.
- Para tratar varias a la vez, márcalas con <BzWenben jian="box.accountManage.selectMany" /> y pulsa <BzWenben jian="box.accountManage.removeSelected" />. Quitarlas borra sus datos de inicio de sesión de Breezell.

Con <BzWenben jian="box.accountManage.edit" /> puedes configurar cada cuenta por separado:

| Ajuste | Qué hace |
| --- | --- |
| <BzWenben jian="box.accountManage.name" /> | Se muestra en la lista en lugar del correo. Si lo dejas vacío, se muestra el correo. |
| <BzWenben jian="box.accountManage.network" /> | Qué red usa esta cuenta: la misma que la suscripción, conexión directa, el proxy del equipo o una dirección de proxy propia. |
| <BzWenben jian="box.accountManage.models" /> | Esta cuenta no ofrece los modelos que desmarques. También puedes añadir ID de modelos que solo tiene ella. |

Una cuenta cuya sesión ha dejado de valer se conserva, pero no se usa; basta con pulsar <BzWenben jian="box.accountManage.signInAgain" />. Con <BzWenben jian="box.accountManage.alerts" /> activado, se te avisa cuando se cierra la sesión de la cuenta en uso, una sola vez por cuenta.

## Cambio automático al agotarse {#auto-switch}

Cuando la cuenta en uso agota su cuota o sufre un límite de frecuencia, la solicitud pasa automáticamente a la siguiente cuenta y continúa, y un aviso indica a cuál se ha cambiado.

La sección «<BzWenben jian="settings.accountPool" />», debajo de la lista de cuentas, tiene además algunas opciones:

- Si la activas, las solicitudes se reparten entre las cuentas habilitadas y puedes elegir la estrategia de reparto. En ese caso, <BzWenben jian="box.accounts.switch" /> solo cambia la cuenta predeterminada.
- Desactivada, solo se usa la cuenta predeterminada.
- <BzWenben jian="box.accountManage.atOnce" />: limita cuántas cuentas atienden solicitudes a la vez. Vacío o 0 significa sin límite.

Para el pool de cuentas completo y el reparto de claves, consulta [Pool de cuentas](./account-pool).

## Consultar el consumo {#usage}

- **En Box**: la tabla de cuentas de la página del proveedor muestra cuánto ha gastado cada una y cuándo se restablece, y permite cambiar de cuenta directamente.
- **En la conversación**: pulsa el consumo junto al cuadro de entrada y aparecen todas las cuentas. Cuando la actual está a punto de agotarse, se sugiere a cuál cambiar.

| Texto en pantalla | Significado |
| --- | --- |
| <BzWenben jian="box.accounts.usedShare" canshu="…" /> | Cuánto se ha gastado ya de la cuota de este periodo. |
| <BzWenben jian="box.accounts.resetsIn" canshu="…" /> | Cuánto falta para que esta cuota se vuelva a calcular. |
| <BzWenben jian="box.accounts.usedUp" /> | No queda nada de esta cuota. Aun así puedes cambiar a mano a esta cuenta. |
| <BzWenben jian="box.accounts.waitsFor" canshu="…" /> | Qué cuota tiene que recuperarse para poder volver a usar esta cuenta. |
| <BzWenben jian="box.accounts.suggested" /> | La cuenta que se recomienda usar. |

Las cifras que se muestran dependen de lo que comunica el proveedor. La hora de actualización de la lista indica lo recientes que son, y puedes actualizarlas cuando haga falta. Cuando una cuenta agota su cuota, se muestra hacia qué hora se recupera; si se recupera en menos de dos minutos, se espera automáticamente y se continúa.

::: tip Salas compartidas
Cuando dejas que los miembros de una sala compartida usen los modelos de tu cuenta, el consumo cuenta en tu cuenta.
:::

## Exportar e importar {#export-import}

Sirve para llevar las cuentas a otro ordenador o traerlas desde otras herramientas. Los botones están en la sección «<BzWenben jian="settings.accountPool" />» de la página del proveedor.

::: warning Las cuentas de Claude no se pueden exportar ni importar
Las cuentas de Claude con sesión iniciada no admiten exportación ni importación, y tampoco se pueden poner en el pool de cuentas.
:::

### Exportar {#export}

1. Pulsa <BzWenben jian="box.accountPort.export" /> y marca las cuentas.
2. Elige el formato del archivo. El formato propio de Breezell sirve para todos los tipos de cuenta; las cuentas de ChatGPT tienen además los formatos Sub2API y CLIProxyAPI.
3. Si lo necesitas, rellena <BzWenben jian="box.accountPort.passphrase" />. Al importar hay que escribir la misma frase de contraseña.
4. Pulsa <BzWenben jian="box.accountPort.doExport" /> para guardar.

El archivo contiene sesiones válidas. Cualquiera que lo consiga puede entrar como si fuera tu cuenta. Guárdalo con cuidado y bórralo después de importarlo.

### Importar {#import}

Pulsa <BzWenben jian="box.accountPort.import" /> y después <BzWenben jian="box.accountPort.chooseFiles" />. Puedes elegir varios archivos a la vez.

- Para sesiones de ChatGPT se pueden leer el auth.json de Codex, los archivos de codexbar, Sub2API, CLIProxyAPI y Cockpit Tools, y los archivos exportados por Breezell.
- Para los demás tipos solo se leen los archivos que Breezell exportó desde ese mismo tipo de inicio de sesión.
- Una clave de API no es un inicio de sesión; añádela como clave.

::: warning Importar una cuenta de ChatGPT cierra la sesión en la herramienta original
Al importar se renueva la sesión con ChatGPT, y a partir de entonces solo Breezell la tiene. La herramienta de la que procede el archivo (por ejemplo Codex en otro ordenador) se quedará sin sesión. Si no quieres eso, marca «<BzWenben jian="box.accountPort.accessOnlyOption" />»; cuando caduque el token de acceso, la cuenta dejará de servir.
:::

### Pasar una cuenta a Codex {#use-in-codex}

En las cuentas de OpenAI Codex, pulsa <BzWenben jian="box.accountPort.codex" /> y elige una cuenta: la línea de comandos y la extensión de Codex la usarán. Antes se hace una copia de seguridad del archivo de sesión anterior. Una sesión de ChatGPT solo se puede renovar en un sitio: a partir de ahí, el primero que renueve, Breezell o Codex, dejará al otro sin sesión en esa cuenta.
