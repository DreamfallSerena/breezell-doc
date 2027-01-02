---
title: API personalizada (BYOK)
description: "Conecta a Breezell tu propia clave de IA: una clave oficial, un relay, o entra directamente con tu cuenta de ChatGPT o Copilot. Paso a paso, con imágenes."
---

# API personalizada (BYOK)

¿Ya has comprado un servicio de IA en otro sitio y quieres usarlo en Breezell? Esta página te enseña a conectarlo.

Solo son tres pasos: **pegar la clave, elegir el modelo y empezar a conversar**. Una vez conectado, ese servicio es quien te cobra, y no gastas la cuota de Breezell. Esta función es gratis; solo tienes que iniciar sesión antes con tu cuenta de Breezell.

BYOK son las siglas de Bring Your Own Key, que quiere decir «trae tu propia clave».

## ¿Qué tienes en la mano? {#which-way}

Mira cuál de estos casos es el tuyo y salta a esa sección:

| Lo que tienes | Ejemplos | Ve a |
| --- | --- | --- |
| Una clave que has pedido en la web oficial | Anthropic, OpenAI, DeepSeek, Gemini | [Método 1](#official-key) |
| Una dirección web y una clave | Un relay, la pasarela de tu empresa, un servicio que has montado tú | [Método 2](#relay) |
| Solo una cuenta, sin clave | ChatGPT Plus, GitHub Copilot | [Método 3](#account-sign-in) |
| Nada de lo anterior | Todavía no has comprado ningún servicio | Elige directamente los modelos de Breezell y úsalos; no necesitas leer esta página |

::: tip ¿Ya lo tienes configurado en otra herramienta? No hace falta escribirlo otra vez
Si en este ordenador Claude Code, Codex, CC Switch o Magpie ya tienen proveedores configurados, abre <BzWenben jian="tab.models" /> ▸ <BzWenben jian="settings.accountPool" />, pulsa <BzWenben jian="box.accountPool.import.open" />, marca los que quieras y añádelos.

Las webs de algunos relays también tienen un enlace para «añadir a Breezell». Al pulsarlo, Breezell primero te pregunta. Solo si aceptas, rellena de una vez la dirección, la clave y los modelos.

¿Gestionas un relay? En [Configuración con un clic para relays](./relay-link) se explica cómo poner este enlace en tu web.
:::

## Seis palabras que verás a menudo {#words}

Aparecen todo el rato más abajo. Con leerlas una vez basta:

| Palabra | Qué significa | Cómo es |
| --- | --- | --- |
| <BzWenben jian="settings.apiKey" /> | Una especie de contraseña que te da el servicio. Quien la tenga puede gastar tu dinero, así que no se la envíes a nadie. | `sk-ant-api03-...` |
| <BzWenben jian="settings.baseUrl" /> (Base URL) | La dirección web del servicio. Breezell envía allí tus mensajes. Con una clave oficial no hace falta escribirla. | `https://relay.example.com` |
| ID del modelo | El nombre que tiene el modelo en ese servicio. Tiene que ser exacto, sin cambiar ni una letra. | `claude-opus-5-5` |
| <BzWenben jian="settings.sectionProtocol" /> | El formato que el servicio entiende, como un idioma. Si eliges el que no es, el otro lado no te entiende y la solicitud falla. Con una clave oficial no hace falta elegirlo. | OpenAI, Anthropic |
| Relay | Un servicio de otra empresa que pasa tus solicitudes a Anthropic, OpenAI y otras compañías. | Normalmente te da una dirección web y una clave |
| token | La unidad con la que el modelo mide la longitud de un texto. El precio también se calcula con ella. | 200K son 200 000; 1M es un millón |

## Primero abre los ajustes {#open-settings}

Los tres métodos empiezan aquí.

**1. Pulsa Box, a la izquierda de la barra de título.**

<BzJietu ming="win-box" />

**2. Pulsa <BzWenben jian="tab.models" /> arriba (1 en la imagen) y después <BzWenben jian="box.models.nav.providers" /> a la izquierda (2 en la imagen).**

<BzJietu ming="step2-models" />

Esta página tiene cuatro pestañas. Cada una sirve para un método:

| Pestaña | Para qué sirve |
| --- | --- |
| <BzWenben jian="box.models.group.breezell" /> | Los modelos propios de Breezell. No hay que configurar nada. |
| <BzWenben jian="box.models.group.signin" /> | [Método 3](#account-sign-in): entrar con una cuenta. |
| <BzWenben jian="box.models.group.api" /> | [Método 1](#official-key): clave oficial. |
| <BzWenben jian="box.models.group.compat" /> | [Método 2](#relay): relay. Aunque el nombre diga OpenAI, aquí también se conectan Claude, Gemini, DeepSeek y otros modelos. |

Si la página muestra <BzWenben jian="box.models.gate.signIn" />, inicia sesión antes de seguir.

::: details ¿No encuentras Box, o no ves texto a la izquierda?
- Pulsa el engranaje de arriba a la derecha y elige **Breezell Settings**. Se abre la misma página.
- O abre la paleta de comandos y ejecuta `Breezell: Open Settings`.
- Si la ventana es muy estrecha, la lista de la izquierda solo muestra iconos. Haz la ventana más ancha y aparecerá el texto.

<BzJietu ming="win-gear" />
:::

## Método 1: clave oficial {#official-key}

El ejemplo usa Anthropic (Claude). Con OpenAI, DeepSeek, Gemini y los demás proveedores se hace igual; solo cambia la tarjeta que pulsas.

### 1. Busca el proveedor

1. Pulsa <BzWenben jian="box.models.group.api" /> (1 en la imagen).
2. Escribe el nombre del proveedor en el buscador, por ejemplo `Anthropic` (2 en la imagen).
3. Pulsa su tarjeta (3 en la imagen). Su página aparece deslizándose desde un lado.

<BzJietu ming="a1-anthropic" />

### 2. Pega la clave

1. Pulsa <BzWenben jian="box.models.editConfig" />, arriba a la derecha.
2. Pega la clave en el campo (1 en la imagen).
3. ¿Aún no tienes clave? Pulsa **Get your API Key** (2 en la imagen) y el navegador abrirá la web oficial. Crea allí una clave, cópiala, vuelve y pégala.

<BzJietu ming="a2-key" />

Aquí no hay botón de guardar. En cuanto pegas la clave se guarda sola, y el estado junto al nombre cambia a <BzWenben jian="box.models.configured" />. Si al copiar se han colado espacios o comillas, Breezell los quita.

Algunos proveedores te piden además elegir un plan, por ejemplo Zhipu AI, Moonshot AI, Qwen y OpenCode. Elige el que hayas comprado.

### 3. Activa los modelos que quieras usar {#a3}

La lista de abajo tiene los modelos de este proveedor. Si activas el interruptor de la derecha, el modelo aparece en el menú de modelos de la conversación. Si lo apagas, no aparece. Al principio solo están activados algunos de los más nuevos.

<BzJietu ming="a3-models" />

Debajo del nombre de cada modelo hay una línea en letra pequeña con esto, en este orden:

- **Contexto**: cuánto texto puede leer como máximo de una vez, por ejemplo 1M.
- **Precio**: dólares por cada millón de tokens. Hay un precio para la entrada (lo que tú envías) y otro para la salida (lo que responde el modelo). Lo que de verdad pagas es lo que diga la factura del proveedor.
- **Iconos**: lo que sabe hacer el modelo, como <BzWenben jian="box.models.filter.vision" />, <BzWenben jian="box.models.filter.tools" />, <BzWenben jian="box.models.filter.reasoning" /> y <BzWenben jian="box.models.filter.web" />.

¿El modelo que quieres no está en la lista? Pulsa <BzWenben jian="box.models.fetch" /> y Breezell pedirá al proveedor la lista más reciente.

Ya está configurado. Sigue en [Usarlo en una conversación](#use-claude-in-chat).

## Método 2: relay, pasarela o servicio propio {#relay}

¿La web de tu relay tiene un botón de Breezell? Púlsalo y todo se rellena solo; puedes saltarte esta sección.

Antes de empezar, ten a mano estas tres cosas. Suelen estar en las instrucciones del servicio o en la página de las claves:

- **La dirección web**, por ejemplo `https://relay.example.com`
- **La clave**, por ejemplo `sk-...`
- **Qué modelos tiene**, por ejemplo Claude, GPT o DeepSeek

### 1. Añade una tarjeta

1. Pulsa <BzWenben jian="box.models.group.compat" /> (1 en la imagen).
2. Pulsa <BzWenben jian="box.models.addCompat" /> (2 en la imagen). Se abre directamente el formulario que hay que rellenar.

<BzJietu ming="b1-compat" />

Cada servicio que añades se convierte en una tarjeta (3 en la imagen). Para cambiar algo más tarde, pulsa la tarjeta y después <BzWenben jian="box.models.editConfig" />. Hay una tarjeta por servicio y puedes añadir todas las que necesites.

### 2. Rellena según los números de la imagen

<BzJietu ming="b2-form" />

| N.º | Campo | Qué poner |
| --- | --- | --- |
| 1 | <BzWenben jian="settings.nickname" /> | Un nombre que reconozcas, por ejemplo `Claude Relay`. Máximo 30 caracteres. |
| 2 | <BzWenben jian="settings.baseUrl" /> | La dirección que te da el servicio. Tiene que empezar por `https://` o `http://`. |
| 3 | <BzWenben jian="settings.apiKey" /> | La clave que te da el servicio. |
| 4 | <BzWenben jian="settings.sectionProtocol" /> | Depende del modelo que quieras usar. Mira la tabla de abajo. |
| 5 | <BzWenben jian="settings.requestUrl" /> | No se rellena. Es la dirección completa a la que Breezell se va a conectar. La comprobarás en el paso siguiente. |

Aquí tampoco hay botón de guardar: lo que escribes se guarda solo. Deja <BzWenben jian="settings.endpointPreset" /> como está.

**¿Qué elegir en <BzWenben jian="settings.sectionProtocol" />?** Depende del modelo que quieras usar:

| Modelo que quieres usar | Prueba primero | Si no funciona, cambia a |
| --- | --- | --- |
| Claude | **Anthropic** | OpenAI |
| GPT | **Responses** | OpenAI |
| Gemini | **Gemini** | OpenAI |
| DeepSeek, Kimi, GLM, Qwen y otros modelos | **OpenAI** | El que indiquen las instrucciones del servicio |

Si sigues con dudas, elige **OpenAI**: es el que admiten más servicios.

::: tip ¿Quieres usar Claude y GPT del mismo servicio?
Añade dos tarjetas con la misma dirección y la misma clave, y elige en cada una su <BzWenben jian="settings.sectionProtocol" />.
:::

### 3. Comprueba la dirección de las solicitudes

Mira el número 5 de la imagen. Debe ser igual a la dirección que aparece en las instrucciones del servicio. Da igual si tu dirección termina en `/v1` o no: Breezell la completa correctamente.

| Dirección que escribes | Dirección final (si eliges Anthropic) |
| --- | --- |
| `https://relay.example.com` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/v1` | `https://relay.example.com/v1/messages` |
| `https://relay.example.com/claude` | `https://relay.example.com/claude/v1/messages` |

Con **OpenAI** pasa lo mismo, pero la dirección termina en `/v1/chat/completions`.

Si no coincide con las instrucciones, cambia el campo <BzWenben jian="settings.baseUrl" /> hasta que coincida.

### 4. Añade los modelos

Una tarjeta nueva no tiene modelos todavía. Tienes que añadirlos tú:

1. Pulsa <BzWenben jian="box.models.fetch" /> (1 en la imagen). Breezell preguntará al servicio qué modelos tiene.
2. Marca los que quieras usar.
3. Pulsa <BzWenben jian="box.models.addSelected" /> (2 en la imagen).

<BzJietu ming="b5-fetch" />

Algunos servicios no dan la lista. En ese caso, escribe el ID del modelo en el buscador de la izquierda y pulsa <BzWenben jian="box.models.add" />. El ID tiene que ser idéntico al que indica el servicio. Algunos ponen delante el nombre de la empresa, por ejemplo `anthropic/claude-opus-5-5`.

### 5. Prueba si funciona

Pulsa <BzWenben jian="box.models.health.checkSlot" /> (1 en la imagen). Breezell envía una solicitud muy corta a cada modelo de esta tarjeta.

<BzJietu ming="b6-check" />

- **Sin ninguna marca**: el modelo funciona.
- **<BzWenben jian="box.models.health.ribbonFail" />**: no funciona. Pon el ratón sobre la marca para ver el motivo y búscalo en [¿No ha funcionado?](#not-working).
- **<BzWenben jian="box.models.health.ribbonTimeout" />**: se ha esperado 60 segundos y no ha habido respuesta.

Si el servicio no da la lista de modelos, la prueba marca todos como fallidos, aunque en realidad funcionen. En ese caso, lo más fiable es enviar una frase en una conversación.

Ya está configurado. Sigue en [Usarlo en una conversación](#use-claude-in-chat).

## Método 3: entrar con una cuenta, sin clave {#account-sign-in}

Si ya tienes una suscripción como ChatGPT Plus / Pro o GitHub Copilot, basta con iniciar sesión en esa cuenta. El consumo se descuenta de esa suscripción o del saldo de la cuenta.

### 1. Elige el servicio

Pulsa <BzWenben jian="box.models.group.signin" /> (1 en la imagen) y después la tarjeta del servicio donde tienes cuenta.

<BzJietu ming="signin-tiles" />

### 2. Inicia sesión

Después de pulsar la tarjeta, pulsa <BzWenben jian="box.models.editConfig" />, arriba a la derecha, y luego <BzWenben jian="box.models.group.signin" />. Entonces verás uno de estos dos casos:

**Se abre una web para iniciar sesión (por ejemplo, OpenAI Codex).** El navegador abre la página de inicio de sesión de OpenAI. Entra con tu cuenta de ChatGPT Plus o Pro, vuelve a Breezell y ya está. Las cuentas gratuitas de ChatGPT no pueden usar Codex.

<BzJietu ming="signin-codex" />

**Hay que escribir un código (por ejemplo, GitHub Copilot).** Breezell abre la web de GitHub y muestra un código. Escribe el código en la web y acepta dar el permiso. Si el navegador no se abre solo, pulsa <BzWenben jian="box.subscription.reopen" />, o copia en el navegador la dirección que aparece debajo del código.

<BzJietu ming="signin-copilot-code" />

Cuando hayas entrado, la tarjeta muestra tu cuenta y tu consumo. Para cerrar la sesión, pulsa el icono a la derecha de la cuenta. Para añadir otra cuenta, pulsa <BzWenben jian="box.accounts.add" />.

<BzJietu ming="signin-copilot-done" />

Con los demás servicios se hace igual. Si tienes varias cuentas, consulta [Cuentas y uso](./accounts-and-usage) y [Pool de cuentas](./account-pool).

### 3. Activa los modelos que quieras usar

Igual que en [el paso 3 del método 1](#a3): activa los interruptores en la lista de modelos.

## Usarlo en una conversación {#use-claude-in-chat}

### Elige el modelo

1. Pulsa **Agents** o **IDE** en la barra de título para volver a la conversación.
2. Pulsa el nombre del modelo, debajo del cuadro de texto, para abrir el menú de modelos.
3. Busca tu modelo y púlsalo:

| Método que has usado | Dónde está en el menú |
| --- | --- |
| Método 1: clave oficial | En la pestaña <BzWenben jian="box.models.group.api" />, arriba |
| Método 2: relay | Pulsa primero **OpenAI-Compatible**, abajo del todo, y después busca el nombre que pusiste |
| Método 3: cuenta | En la pestaña <BzWenben jian="settings.providersTabSignIn" />, arriba |

Los modelos de una clave oficial están aquí:

<BzJietu ming="chat-picker-api" />

Para los modelos de un relay, pulsa primero **OpenAI-Compatible**, abajo del todo:

<BzJietu ming="chat-picker-compat" />

Los modelos de una cuenta están aquí:

<BzJietu ming="signin-picker" />

### Envía tu primer mensaje

Escribe «Hola» y envíalo. Si recibes una respuesta, todo está bien configurado.

<BzJietu ming="chat-reply" />

### Context, Reasoning y Fast {#context-reasoning-and-fast}

Pon el ratón sobre un modelo del menú y a su lado aparecerán algunas opciones. **Si tienes dudas, no cambies nada**: los valores que vienen puestos sirven en la mayoría de los casos.

<BzJietu ming="chat-options" />

| Opción | Qué significa | Cuándo cambiarla |
| --- | --- | --- |
| **Context** | Cuánto texto puede leer como máximo de una vez. En Claude viene en `200K` y se puede cambiar a `1M`. | Elige `1M` si la conversación es muy larga o hay que leer muchos archivos. |
| **Reasoning** | El modelo piensa antes de responder. | Apágalo si quieres respuestas más rápidas. Algunos modelos siempre piensan y no se puede apagar. |
| **Effort** | Cuánto piensa. Cuanto más cerca de **Faster**, más rápido; cuanto más cerca de **Smarter**, más a fondo. | Muévelo hacia **Smarter** para problemas difíciles y hacia **Faster** para cosas sencillas. |
| **Fast** | Responde más rápido, pero cuesta más. Claude va unas 2,5 veces más rápido y cuesta el doble. | Cuando tengas prisa. |

Cada modelo tiene sus propias opciones. Si no ves alguna, es que ese modelo no la tiene. Lo que elijas aparece detrás del nombre del modelo, por ejemplo `claude-opus-5-5 200K Medium`, y cada modelo recuerda lo suyo.

## ¿No ha funcionado? {#not-working}

Primero revisa estas tres cosas, por orden. La mayoría de los problemas están aquí:

1. **¿La dirección es correcta?** Mira la línea <BzWenben jian="settings.requestUrl" /> tiene que ser igual a la de las instrucciones del servicio.
2. **¿La clave es correcta?** Cópiala y pégala de nuevo. Comprueba que no haya caducado y que la cuenta todavía tenga saldo.
3. **¿Son correctos el <BzWenben jian="settings.sectionProtocol" /> y el ID del modelo?** Cambia de <BzWenben jian="settings.sectionProtocol" /> y pulsa otra vez <BzWenben jian="box.models.health.checkSlot" />.

Si sigue sin funcionar, busca el mensaje que ves:

| Lo que ves | Qué significa | Qué hacer |
| --- | --- | --- |
| <BzWenben jian="box.models.fetchNeedsEndpoint" /> | Falta la dirección. | Rellena el campo <BzWenben jian="settings.baseUrl" />. |
| <BzWenben jian="box.models.fetchNeedsKey" /> | Falta la clave. | Pega la clave. |
| <BzWenben jian="box.models.fetchAuthFailed" /> | El servicio no acepta esta clave (401 o 403). | Copia la clave otra vez y comprueba que sea de este servicio. Algunos servicios además limitan el plan o la dirección IP. |
| <BzWenben jian="box.models.fetchFailed" /> … | La dirección está mal, o el servicio no da la lista de modelos. | Comprueba primero la línea <BzWenben jian="settings.requestUrl" /> si la dirección está bien, escribe tú el ID del modelo. |
| <BzWenben jian="box.models.fetchAlreadyHaveAll" /> | Ya están añadidos todos los modelos. | No tienes que hacer nada. |
| <BzWenben jian="box.models.health.errTimeout" /> | Se ha esperado demasiado sin respuesta. | Revisa la dirección, la red y el proxy. |
| <BzWenben jian="box.models.health.errConnect" /> | No se puede conectar con esta dirección. | Mira si la dirección está mal escrita y después revisa la red y el proxy. |
| <BzWenben jian="box.models.health.errHttp" /> | Se ha conectado, pero el servicio devuelve un error. | Casi siempre es porque el <BzWenben jian="settings.sectionProtocol" /> elegido no es el correcto, o la dirección está mal. |
| Esperas mucho y la respuesta aparece entera de golpe | El servicio no envía la respuesta poco a poco. | Compruébalo con la [prueba de envío poco a poco](#streaming), o baja **Effort**. |
| Falla cuando el contenido pasa de 200K | El servicio no admite 1M, o necesita una cabecera especial. | Vuelve a poner **Context** en `200K`, o mira las [cabeceras personalizadas](#headers). |

## Avanzado: léelo solo si lo necesitas {#advanced}

Con los pasos anteriores basta para el uso normal. Vuelve a lo que sigue cuando te haga falta.

### El menú de cada modelo {#model-menu}

A la derecha de cada modelo hay un botón **⋯**. En las tarjetas de relay ofrece <BzWenben jian="box.models.useInChat" />, <BzWenben jian="box.models.pin" />, <BzWenben jian="box.models.copyName" />, abrir <BzWenben jian="box.models.advanced" /> o <BzWenben jian="box.models.remove" />.

<BzJietu ming="menu" />

### Poner el precio {#price}

Breezell muestra un precio de referencia que trae incluido, y tu relay puede cobrar otro distinto. Pulsa el precio que hay bajo el nombre del modelo (si no hay precio, pone <BzWenben jian="box.models.editPrice" />) y escribe los dólares por millón de tokens de tu relay. A partir de entonces, <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" /> calcula el gasto con ese precio.

### Cabeceras personalizadas y Claude 1M {#headers}

Una cabecera es un dato extra que se envía con cada solicitud. Solo tienes que rellenar esto si el servicio te lo pide. Si no, deja <BzWenben jian="settings.customHeaders" /> en `{}`.

<BzJietu ming="b4-headers" />

Algunos relays necesitan recibir la cabecera siguiente para aceptar contenidos de más de 200K. Pulsa **Claude 1M**, en la imagen, y se rellena sola:

```json
{
  "anthropic-beta": "context-1m-2025-08-07"
}
```

Si la escribes tú, el nombre y el valor van entre comillas dobles, y no puede haber una coma al final de la última línea. Después, cambia también **Context** a `1M` en el menú de modelos de la conversación.

### Comprobar si la respuesta llega poco a poco {#streaming}

En la pestaña <BzWenben jian="box.models.group.compat" />, pulsa <BzWenben jian="box.models.checkConnectivity" /> para probar varias tarjetas a la vez. El apartado <BzWenben jian="box.models.health.checkStreaming" /> te dice esto:

| Resultado | Qué significa |
| --- | --- |
| <BzWenben jian="box.models.health.stream.streaming" /> | La respuesta aparece trozo a trozo. |
| <BzWenben jian="box.models.health.stream.heldThinking" /> | Mientras el modelo piensa no se ve nada, y después empieza a aparecer. Si bajas **Effort**, esperas menos. |
| <BzWenben jian="box.models.health.stream.buffered" /> | La respuesta aparece entera al final. Esto lo tiene que mejorar el servicio. |

### Ajustes avanzados del modelo {#model-settings}

Breezell conoce los modelos habituales y rellena sus límites solo. La mayoría de la gente no tiene que cambiar nada. Solo hace falta abrir estos ajustes en tres casos:

- El relay ha cambiado el nombre del modelo, por ejemplo a `my-claude`.
- Breezell indica que no conoce el modelo.
- El relay permite menos longitud que el servicio oficial.

Abre <BzWenben jian="box.models.advanced" /> desde el menú **⋯** del modelo. Activa primero <BzWenben jian="models.enableCustomSettings" />; sin eso no puedes cambiar los ajustes de abajo.

<BzJietu ming="advanced" />

Para un modelo Claude con otro nombre, puedes copiar los valores de esta tabla:

| Ajuste | `claude-fable-5-1` | `claude-opus-5-5` | `claude-sonnet-5-5` | `claude-haiku-5-5` |
| --- | --- | --- | --- | --- |
| Ventana de contexto (corta / larga) | 200K / 1M | 200K / 1M | 200K / 1M | 200K / 1M |
| <BzWenben jian="models.outputTokenSpace" /> | 16384 | 16384 | 16384 | 16384 |
| <BzWenben jian="models.reasoningOutputReserve" /> | 64000 | 64000 | 64000 | 64000 |
| <BzWenben jian="models.canTurnOff" /> | No | No | No | **Sí** |
| <BzWenben jian="models.reasoningEffortDefault" /> | High | Medium | High | Medium |
| <BzWenben jian="models.supportsFast" /> | No | **Sí** | No | No |
| <BzWenben jian="models.systemMessage" /> | system-role | system-role | system-role | system-role |
| <BzWenben jian="models.toolFormat" /> | Anthropic Style | Anthropic Style | Anthropic Style | Anthropic Style |

Esta tabla es para tarjetas con **Anthropic** en <BzWenben jian="settings.sectionProtocol" />. Si eliges **OpenAI**, deja <BzWenben jian="models.toolFormat" /> en `OpenAI Style`; además, no hay **Fast**.

Los números se pueden escribir como `128k` o `1m`. No pongas más de lo que permite el relay, porque la solicitud fallará.

## Preguntas frecuentes

**¿Puedo usar a la vez una clave oficial y un relay?**
Sí. No se estorban entre sí. Los dos aparecen en el menú de modelos y en cada conversación puedes elegir un modelo distinto.

**¿Puedo añadir varios relays?**
Sí, una tarjeta por relay, y puedes añadir todas las que necesites. Si tienes varias claves del mismo relay y quieres usarlas por turnos, consulta [Pool de cuentas](./account-pool).

**¿A quién le pago?**
Al servicio que te dio la clave. No se descuenta de la cuota de Breezell. Puedes ver los tokens que has usado en <BzWenben jian="tab.models" /> ▸ <BzWenben jian="box.usage.tab.tokens" />.

**¿Quieres guardar las claves en un lugar seguro?**
En la pestaña <BzWenben jian="box.tabs.box" />, <BzWenben jian="box.vault.group" />, a la izquierda, guarda direcciones y claves en el llavero del sistema. Desde ahí también puedes rellenar las tarjetas automáticamente.
