---
title: Configuración con un clic para relays
description: "Para quien gestiona un relay: pon un botón de Breezell en tu web y, con un clic, la dirección, la clave y los modelos se rellenan solos. Con new-api y one-hub basta con pegar una línea."
---

# Configuración con un clic para relays

Esta página es para **quien gestiona un relay**.

Para usar tu servicio en Breezell, lo normal es que cada usuario escriba a mano la dirección, la clave y los modelos, y es fácil equivocarse. Con un botón de Breezell en tu web, todo se rellena con un clic.

El botón es simplemente un enlace. Es gratis, no hay que solicitar nada ni instalar nada.

| Tu web | Ve a |
| --- | --- |
| Usa new-api | [Pegar una línea](#new-api) |
| Usa one-hub | [Pegar una línea](#one-hub) |
| Usa otro panel, o la has hecho tú | [Añadir un botón](#own-site) |

::: tip ¿Usas un relay, pero no lo gestionas?
Mira si la web de tu relay tiene un botón de Breezell. Si no lo tiene, rellena los datos tú mismo como se explica en [API personalizada](./custom-api#relay), o envía esta página a quien lo gestiona.
:::

## Qué ven tus usuarios {#what-users-see}

1. Pulsan el botón. El navegador pregunta si quieren abrir Breezell y aceptan.
2. Breezell muestra el nombre, la dirección, el protocolo, la clave (solo el principio y el final) y los modelos, y pregunta si quieren añadirlos.
3. Pulsan **<BzWenben jian="customApiLink.add" />** y tus modelos aparecen en el menú de modelos del chat.

Breezell no guarda nada hasta que aceptan. La función es gratis; tus usuarios solo tienen que iniciar sesión con una cuenta de Breezell.

¿Quieres probarlo antes? Si este ordenador tiene Breezell, pulsa <a href="breezell://custom-api/add?name=Demo%20Relay&amp;baseUrl=https%3A%2F%2Frelay.example.com&amp;apiKey=sk-demo-0000000000&amp;protocol=anthropic&amp;models=claude-opus-5-6" target="_self">este enlace de ejemplo</a>. Los datos son inventados, así que pulsa Cancelar cuando lo hayas visto.

## new-api {#new-api}

Las imágenes son de la versión 1.0. new-api no tiene interfaz en español, por eso los nombres de los menús están en inglés. Si aún usas la 0.x, ve a [Versiones anteriores](#new-api-old).

### 1. Pon la dirección del servidor {#new-api-address}

1. Abre **System Settings ▸ Site & Branding ▸ System Information** (1 en la imagen).
2. En **Server Address** (2), escribe la dirección pública de tu web, por ejemplo `https://relay.example.com`.
3. Pulsa **Save Changes** (3).

<BzJietu ming="panel-address" />

::: warning Es el paso que más se olvida
En una instalación nueva de new-api, aquí pone `http://localhost:3000`. Si no lo cambias, esa es la dirección que reciben tus usuarios, y nunca podrán conectarse.
:::

### 2. Añade un chat predefinido {#new-api-preset}

1. Abre **System Settings ▸ Console Content ▸ Chat Presets** (1 en la imagen).
2. Pulsa **Add chat preset** (2) y rellena la ventanita que se abre, como se explica abajo.
3. De vuelta en esta página, pulsa **Save chat settings** (3). Si no lo haces, no cambia nada.

<BzJietu ming="panel-presets" />

La ventanita solo tiene dos campos:

- **Chat Client Name** (1 en la imagen): escribe `Breezell`.
- **URL** (2): pega la línea de abajo y pulsa **Add** (3).

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={address}&apiKey={key}&autoModels=1
```

<BzJietu ming="panel-add" />

En esta línea solo tienes que cambiar una cosa: pon el nombre de tu web en lugar de `My%20Relay`. Los espacios se escriben `%20`.

Deja `{address}` y `{key}` tal cual. new-api los sustituye por tu dirección y por la clave de cada usuario.

### 3. Di a tus usuarios dónde pulsar {#new-api-users}

En la página **API Keys**, pulsa **⋯** a la derecha de una clave (1 en la imagen) y luego **Chat** (2) ▸ **Breezell** (3). También está en **Chat**, en el menú de la izquierda.

<BzJietu ming="panel-key" />

### Formatos nativos para Claude y GPT (opcional) {#native}

La línea de arriba usa el formato de OpenAI, que sirve para todos los modelos. Si tu web también admite los formatos nativos de Claude y GPT, puedes añadir otros dos chats predefinidos.

Para Claude:

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20Claude&baseUrl={address}&apiKey={key}&protocol=anthropic&models=claude-opus-5-6,claude-sonnet-5-6
```

Para GPT:

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay%20GPT&baseUrl={address}&apiKey={key}&protocol=openai-responses&models=gpt-6-astra
```

Después de `models=`, pon los nombres de los modelos de tu web, separados por comas. Tienen que coincidir exactamente.

### Versiones anteriores (0.x) {#new-api-old}

La línea que pegas es la misma. Solo cambian los nombres de los menús:

1. Abre **System**. En la pestaña **System**, escribe la dirección pública de tu web en **Server Address** y pulsa **Update Server Address**.
2. Ve a la pestaña **Chat** y pulsa **Add chat configuration**.
3. Escribe `Breezell` en **Chat Application Name**, pega la línea en **URL Link**, pulsa **OK** y después **Save chat settings**.

Tus usuarios abren **Token Management**, pulsan la flecha que hay junto a **Chat** y eligen **Breezell**.

## one-hub {#one-hub}

1. Abre **Setting ▸ System Settings**. En **Server Address**, escribe la dirección pública de tu web, con `https://` incluido, y pulsa **Update Server Address**. Aquí el valor inicial también es `http://localhost:3000`, así que hay que cambiarlo.
2. Abre **Setting ▸ Operation Settings**, busca **Chat Link Settings** y pulsa **新增** (añadir).
3. Escribe `Breezell` en **名称** (nombre), pega la línea de abajo en **链接** (enlace) y desmarca **是否显示在playground** (mostrar en playground).
4. Pulsa el icono de guardar que hay al final de la fila y después **Save Chat Link Settings**.

```text:no-line-numbers
breezell://custom-api/add?name=My%20Relay&baseUrl={server}&apiKey={key}&autoModels=1
```

Tus usuarios abren la página **Token**, pulsan la flecha que hay junto a **Chat** y eligen **Breezell**.

::: warning Dos cosas a tener en cuenta
- one-hub usa `{server}` y new-api usa `{address}`. No los confundas.
- En cuanto añades un enlace propio, los cuatro enlaces que trae one-hub dejan de mostrarse. Si quieres conservarlos, añádelos también.
:::

## Otro panel, o tu propia web {#own-site}

Algunos otros paneles también permiten añadir enlaces de chat propios y ponen en ellos la dirección y la clave. En ese caso usa la línea de new-api y cambia `{address}` y `{key}` por lo que use ese panel.

Si la web la has hecho tú, pon un botón junto a la clave del usuario:

```html
<button id="add-to-breezell">Añadir a Breezell</button>
```

```js
document.getElementById("add-to-breezell").onclick = () => {
  const query = new URLSearchParams({
    name: "My Relay",
    baseUrl: "https://relay.example.com",
    apiKey: userKey, // la clave de este usuario
    autoModels: "1",
  });
  location.href = `breezell://custom-api/add?${query}`;
};
```

`URLSearchParams` se ocupa de los espacios, los acentos y los símbolos. Si formas el enlace de otra manera, codifica antes cada valor para URL.

## Qué puede llevar el enlace {#fields}

| Campo | Qué poner |
| --- | --- |
| `baseUrl` | **Obligatorio.** La dirección de tu API, que empieza por `https://` o `http://`. Funciona con `/v1` al final o sin él. |
| `apiKey` | **Obligatorio.** La clave del usuario. |
| `name` | **Recomendado.** El nombre que se ve en Breezell, de hasta 60 caracteres. Si falta, se muestra el dominio de la dirección. |
| `protocol` | **Opcional.** El formato de la API: `openai` (el predeterminado), `openai-responses`, `anthropic` o `gemini`. |
| `models` | **Opcional.** Los nombres de los modelos que se añaden, separados por comas. |
| `autoModels` | **Opcional.** Con `1`, Breezell lee tu lista de modelos y los añade todos. |

¿`autoModels` o `models`?

- **`autoModels=1` es lo más fácil.** Al añadirlo, Breezell lee una vez `/v1/models` con la clave del usuario y añade todos los modelos que esa clave puede usar.
- **`models=` añade solo los modelos que pongas.** Úsalo si tu web no ofrece `/v1/models` o si solo quieres recomendar unos pocos.

Si no pones ninguno de los dos, solo se añaden la dirección y la clave, y el usuario tiene que añadir los modelos. Cuando ofrezcas modelos nuevos, el usuario pulsa <BzWenben jian="box.models.fetch" /> en la tarjeta para añadirlos.

## Conviene saber {#notes}

- **El enlace lleva una clave.** Créalo solo para un usuario que ha iniciado sesión y en su propia página. No lo pongas en avisos, grupos ni páginas públicas.
- **Usa una dirección `https://`.** Con `http://`, Breezell avisa al usuario de que alguien podría leer la clave por el camino.
- **Cada clic añade una tarjeta.** Lo que el usuario ya tiene no cambia nunca. Si vuelve a pulsar, aparece otra tarjeta; la que sobre se puede eliminar.
- **Solo funciona en ordenadores.** Sirve en Windows, macOS y Linux. La app del móvil no lo admite.

## ¿No ha funcionado? {#not-working}

| Qué ves | Qué hacer |
| --- | --- |
| No pasa nada al pulsar | El ordenador necesita Breezell 1.4.750 o posterior, abierto al menos una vez. Cuando el navegador pregunte si quieres abrirlo, acepta. |
| <BzWenben jian="customApiLink.address" /> muestra `localhost` | Todavía no has cambiado la dirección del servidor en tu panel. Mira el [paso 1 de new-api](#new-api-address). |
| El mensaje «<BzWenben jian="customApiLink.problem.baseUrl" />» | La dirección del servidor está vacía, falta `https://` o la línea es del otro panel: new-api usa `{address}` y one-hub usa `{server}`. |
| El mensaje «<BzWenben jian="customApiLink.problem.apiKey" />» | El enlace no lleva ninguna clave. Pide al usuario que cree una en tu web. |
| Se añadió, pero sin ningún modelo | Breezell no puede leer `/v1/models`. Pon los modelos con `models=`. |
| Los modelos están, pero el chat falla | El nombre de un modelo o el formato no es correcto. Prueba otro `protocol` o mira [API personalizada: ¿No ha funcionado?](./custom-api#not-working). |
