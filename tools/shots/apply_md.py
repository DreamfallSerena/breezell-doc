import re, sys
FILES = ['custom-api.md','es/custom-api.md','ja/custom-api.md','ko/custom-api.md','pt-br/custom-api.md','ru/custom-api.md','zh-hans/custom-api.md','zh-hant/custom-api.md']
LK = {'custom-api.md':'en','es/custom-api.md':'es','ja/custom-api.md':'ja','ko/custom-api.md':'ko','pt-br/custom-api.md':'pt','ru/custom-api.md':'ru','zh-hans/custom-api.md':'cn','zh-hant/custom-api.md':'tw'}
# mock -> screenshot, in page order
SWAP = [
 (r'<BzHezi gaoliang="moxing" />', 'step2-models'),
 (r'<BzMoxingye fenlei="api" gaoliang="peizhi"[^>]*/>', 'a1-anthropic'),
 (r'<BzMoxingye fenlei="api" gaoliang="miyao"[^>]*/>', 'a2-key'),
 (r'<BzMoxingye fenlei="api" yipeizhi gaoliang="kaiguan"[^>]*/>', 'a3-models'),
 (r'<BzMoxingye fenlei="compat" tigongshang="compat" nicheng=""[^>]*/>', 'b1-compat'),
 (r'<BzJianrongpeizhi duli />', 'b2-form'),
 (r'<BzMoxingye fenlei="compat"[^>]*quede[^>]*/>', 'b5-fetch'),
 (r'<BzMoxingye fenlei="compat"[^>]*gaoliang="jiance"[^>]*/>', 'b6-check'),
 (r'<BzJianrongpeizhi duli xieyi="openai"[^>]*/>', 'c-form'),
 (r'<BzMoxingye fenlei="compat"[^>]*caidan[^>]*/>', 'menu'),
 (r'<BzGaoji />', 'advanced'),
 (r'<BzLiaotian xuanzeqi="api"[^>]*/>', 'chat-picker-api'),
 (r'<BzLiaotian xuanzeqi="compat" gaoliang="fenye"[^>]*/>', 'chat-picker-compat'),
 (r'<BzLiaotian xuanzeqi="compat" xuanxiang[^>]*/>', 'chat-options'),
 (r'<BzLiaotian moxing="claude-opus-5-5" wen=[^>]*/>', 'chat-reply'),
]
TRY = {  # the two sentences that invited the reader to operate the old mocks
 'en': ("Try it below: change the Base URL or the protocol and watch <BzWenben jian=\"settings.requestUrl\" /> update, exactly as it does in Breezell.", "<BzWenben jian=\"settings.requestUrl\" /> under the preset shows the full address the slot calls, and it changes as soon as you edit the Base URL or switch the protocol.",
        "This panel is interactive: try it.", "The panel opens beside the picker:"),
 'es': ("Pruébalo aquí abajo: cambia la URL base o el protocolo y observa cómo se actualiza <BzWenben jian=\"settings.requestUrl\" />, exactamente igual que en Breezell.", "<BzWenben jian=\"settings.requestUrl\" />, bajo el preajuste, muestra la dirección completa a la que llama la ranura y cambia en cuanto editas la URL base o cambias el protocolo.",
        "Este panel es interactivo: pruébalo.", "El panel se abre junto al selector:"),
 'ja': ("下で試してみてください。ベース URL やプロトコルを変えると、Breezell と同じように <BzWenben jian=\"settings.requestUrl\" /> の表示が更新されます。", "プリセットの下の <BzWenben jian=\"settings.requestUrl\" /> は、このスロットが実際に呼び出す完全なアドレスです。ベース URL を編集したりプロトコルを切り替えたりすると、すぐに更新されます。",
        "このパネルは実際に操作できるので、試してみてください。", "パネルは選択メニューの横に開きます。"),
 'ko': ("아래에서 직접 해 보세요. 기본 URL이나 프로토콜을 바꾸면 Breezell에서와 똑같이 <BzWenben jian=\"settings.requestUrl\" /> 항목이 바뀝니다.", "프리셋 아래의 <BzWenben jian=\"settings.requestUrl\" />은 이 슬롯이 실제로 호출하는 전체 주소이며, 기본 URL을 편집하거나 프로토콜을 바꾸면 바로 갱신됩니다.",
        "아래 패널은 직접 조작해 볼 수 있으니 한번 사용해 보세요.", "패널은 선택기 옆에 열립니다."),
 'pt': ("Experimente abaixo: altere a URL Base ou o protocolo e veja o campo <BzWenben jian=\"settings.requestUrl\" /> se atualizar, exatamente como no Breezell.", "O campo <BzWenben jian=\"settings.requestUrl\" />, abaixo da predefinição, mostra o endereço completo que o slot chama e muda assim que você edita a URL Base ou troca o protocolo.",
        "Este painel é interativo: experimente.", "O painel abre ao lado do seletor:"),
 'ru': ("Попробуйте ниже: измените Base URL или протокол и посмотрите, как обновляется строка <BzWenben jian=\"settings.requestUrl\" /> — точно так же, как в Breezell.", "Строка <BzWenben jian=\"settings.requestUrl\" /> под пресетом показывает полный адрес, который вызывает слот, и меняется сразу, как только вы правите Base URL или переключаете протокол.",
        "Эта панель интерактивна — попробуйте.", "Панель открывается рядом с меню:"),
 'cn': ("你可以在下面直接试一试：修改基础地址或协议，<BzWenben jian=\"settings.requestUrl\" /> 会随之更新，与 Breezell 中的表现完全一致。", "预设下方的 <BzWenben jian=\"settings.requestUrl\" /> 就是这个槽位实际调用的完整地址，修改基础地址或切换协议时会立即更新。",
        "下面这个面板可以直接操作，不妨试一试。", "面板会出现在选择器旁边："),
 'tw': ("你可以直接在下方試試：修改 Base URL 或通訊協定，<BzWenben jian=\"settings.requestUrl\" /> 就會跟著更新，和在 Breezell 中完全相同。", "預設下方的 <BzWenben jian=\"settings.requestUrl\" /> 就是這個槽位實際呼叫的完整位址，修改 Base URL 或切換通訊協定時會立即更新。",
        "這個面板可以互動，不妨動手試試。", "面板會出現在選擇器旁邊："),
}
SIGNIN = {
'en': """## Sign in with an account (no API key)

If you already pay for **ChatGPT Plus / Pro** or **GitHub Copilot**, you can use those subscriptions in Breezell without any API key. Requests go to the provider's official endpoint and count against your subscription; there is no separate API bill.

### 1. Open Sign in

On the Models page, click <BzWenben jian="box.models.group.signin" />. It lists every provider that signs in with an account: Codex (ChatGPT), Kimi, Grok, Copilot, Gemini (Google account), DeepSeek, MiniMax, Muse Code and OpenRouter.

<BzJietu ming="signin-tiles" />

### 2. Codex: sign in with ChatGPT

Click **Codex**, then <BzWenben jian="box.models.editConfig" />. The card reads **Not signed in**. Click **Sign in to OpenAI Codex**: your browser opens the OpenAI sign-in page. Sign in with a ChatGPT Plus or Pro account (free accounts can't use Codex) and come back to Breezell. The card changes to **Signed in as** your email.

<BzJietu ming="signin-codex" />

### 3. Copilot: sign in with a device code

Click **Copilot**, then <BzWenben jian="box.models.editConfig" /> and **Sign in to GitHub**. Breezell opens `github.com/login/device` and shows a code. Enter that code on the GitHub page and approve. If the browser didn't open, paste the URL shown under the code into it.

<BzJietu ming="signin-copilot-code" />

Once GitHub approves, the card reads **Signed in as** your GitHub name. **Sign out** on the same card removes the account from Breezell.

<BzJietu ming="signin-copilot-done" />

The other providers in <BzWenben jian="box.models.group.signin" /> work the same way: click the tile, then the sign-in button on its card.

### 4. Pick the model in chat

Turn on the models you want in the provider's list, the same way as in [A3](#a3-turn-on-the-claude-models-you-need). In the chat's model picker they are under **<BzWenben jian="settings.providersTabSignIn" />**, grouped by provider.

<BzJietu ming="signin-picker" />
""",
'cn': """## 账号直登（不需要 API 密钥）

如果你已经订阅了 **ChatGPT Plus / Pro** 或 **GitHub Copilot**，可以直接在 Breezell 中使用这些订阅，不需要任何 API 密钥。请求会发往服务商的官方端点，计入你的订阅额度，不会另外产生 API 账单。

### 1. 打开账号登录

在模型页面点击 <BzWenben jian="box.models.group.signin" />。这里列出所有用账号登录的服务商：Codex（ChatGPT）、Kimi、Grok、Copilot、Gemini（Google 账号）、DeepSeek、MiniMax、Muse Code 和 OpenRouter。

<BzJietu ming="signin-tiles" />

### 2. Codex：用 ChatGPT 账号登录

点击 **Codex**，再点击 <BzWenben jian="box.models.editConfig" />。卡片显示 **Not signed in**。点击 **Sign in to OpenAI Codex**，浏览器会打开 OpenAI 的登录页面。用 ChatGPT Plus 或 Pro 账号登录（免费账号无法使用 Codex），然后回到 Breezell，卡片会变成 **Signed in as** 你的邮箱。

<BzJietu ming="signin-codex" />

### 3. Copilot：用设备验证码登录

点击 **Copilot**，再点击 <BzWenben jian="box.models.editConfig" /> 和 **Sign in to GitHub**。Breezell 会打开 `github.com/login/device`，并显示一串验证码。在 GitHub 页面输入这串验证码并授权。如果浏览器没有自动打开，把验证码下方显示的网址粘贴到浏览器中即可。

<BzJietu ming="signin-copilot-code" />

GitHub 授权后，卡片会显示 **Signed in as** 你的 GitHub 用户名。在同一张卡片上点击 **Sign out**，即可从 Breezell 中移除这个账号。

<BzJietu ming="signin-copilot-done" />

<BzWenben jian="box.models.group.signin" /> 中的其他服务商用法相同：点击卡片，再点击它配置中的登录按钮。

### 4. 在对话中选择模型

在服务商的模型列表中打开需要的模型，方法与 [A3](#a3-启用需要的-claude-模型) 相同。在对话页的模型选择器中，它们位于 **<BzWenben jian="settings.providersTabSignIn" />** 分页下，按服务商分组。

<BzJietu ming="signin-picker" />
""",
'tw': """## 帳號直登（不需要 API 金鑰）

如果你已經訂閱了 **ChatGPT Plus / Pro** 或 **GitHub Copilot**，可以直接在 Breezell 中使用這些訂閱，不需要任何 API 金鑰。請求會送到服務商的官方端點，計入你的訂閱額度，不會另外產生 API 帳單。

### 1. 開啟帳號登入

在模型頁面點選 <BzWenben jian="box.models.group.signin" />。這裡列出所有用帳號登入的服務商：Codex（ChatGPT）、Kimi、Grok、Copilot、Gemini（Google 帳號）、DeepSeek、MiniMax、Muse Code 和 OpenRouter。

<BzJietu ming="signin-tiles" />

### 2. Codex：用 ChatGPT 帳號登入

點選 **Codex**，再點選 <BzWenben jian="box.models.editConfig" />。卡片顯示 **Not signed in**。點選 **Sign in to OpenAI Codex**，瀏覽器會開啟 OpenAI 的登入頁面。用 ChatGPT Plus 或 Pro 帳號登入（免費帳號無法使用 Codex），然後回到 Breezell，卡片會變成 **Signed in as** 你的電子郵件。

<BzJietu ming="signin-codex" />

### 3. Copilot：用裝置驗證碼登入

點選 **Copilot**，再點選 <BzWenben jian="box.models.editConfig" /> 和 **Sign in to GitHub**。Breezell 會開啟 `github.com/login/device`，並顯示一組驗證碼。在 GitHub 頁面輸入這組驗證碼並授權。如果瀏覽器沒有自動開啟，把驗證碼下方顯示的網址貼到瀏覽器中即可。

<BzJietu ming="signin-copilot-code" />

GitHub 授權後，卡片會顯示 **Signed in as** 你的 GitHub 使用者名稱。在同一張卡片上點選 **Sign out**，即可從 Breezell 移除這個帳號。

<BzJietu ming="signin-copilot-done" />

<BzWenben jian="box.models.group.signin" /> 中的其他服務商用法相同：點選卡片，再點選它設定中的登入按鈕。

### 4. 在對話中選擇模型

在服務商的模型清單中開啟需要的模型，方法和 [A3](#a3-啟用需要的-claude-模型) 相同。在對話頁的模型選擇器中，它們位於 **<BzWenben jian="settings.providersTabSignIn" />** 分頁下，依服務商分組。

<BzJietu ming="signin-picker" />
""",
'ja': """## アカウントでサインイン（API キー不要）

**ChatGPT Plus / Pro** や **GitHub Copilot** をすでに契約しているなら、API キーなしでそのサブスクリプションを Breezell で使えます。リクエストはサービスの公式エンドポイントに送られ、サブスクリプションの枠で処理されます。API の請求が別に発生することはありません。

### 1. アカウントログインを開く

モデルページで <BzWenben jian="box.models.group.signin" /> をクリックします。アカウントでサインインするサービスが一覧表示されます：Codex（ChatGPT）、Kimi、Grok、Copilot、Gemini（Google アカウント）、DeepSeek、MiniMax、Muse Code、OpenRouter。

<BzJietu ming="signin-tiles" />

### 2. Codex：ChatGPT アカウントでサインイン

**Codex** をクリックし、<BzWenben jian="box.models.editConfig" /> をクリックします。カードには **Not signed in** と表示されています。**Sign in to OpenAI Codex** をクリックすると、ブラウザーで OpenAI のサインインページが開きます。ChatGPT Plus または Pro のアカウントでサインインし（無料アカウントでは Codex を使えません）、Breezell に戻ると、カードが **Signed in as** とメールアドレスの表示に変わります。

<BzJietu ming="signin-codex" />

### 3. Copilot：デバイスコードでサインイン

**Copilot** をクリックし、<BzWenben jian="box.models.editConfig" /> と **Sign in to GitHub** をクリックします。Breezell が `github.com/login/device` を開き、コードを表示します。GitHub のページでそのコードを入力して承認してください。ブラウザーが開かなかった場合は、コードの下に表示された URL をブラウザーに貼り付けます。

<BzJietu ming="signin-copilot-code" />

GitHub で承認すると、カードに **Signed in as** と GitHub のユーザー名が表示されます。同じカードの **Sign out** で、Breezell からアカウントを外せます。

<BzJietu ming="signin-copilot-done" />

<BzWenben jian="box.models.group.signin" /> のほかのサービスも同じ手順です。カードをクリックし、設定のサインインボタンを押します。

### 4. チャットでモデルを選ぶ

[A3](#a3-必要な-claude-モデルを有効にする) と同じように、サービスのモデル一覧で使うモデルをオンにします。チャットのモデル選択メニューでは **<BzWenben jian="settings.providersTabSignIn" />** タブに、サービスごとにまとめて表示されます。

<BzJietu ming="signin-picker" />
""",
'ko': """## 계정으로 로그인 (API 키 불필요)

이미 **ChatGPT Plus / Pro** 또는 **GitHub Copilot**을 구독하고 있다면 API 키 없이 그 구독을 Breezell에서 쓸 수 있습니다. 요청은 서비스의 공식 엔드포인트로 가며 구독 한도에서 처리되고, API 요금이 따로 청구되지 않습니다.

### 1. 계정 로그인 열기

모델 페이지에서 <BzWenben jian="box.models.group.signin" />을 클릭합니다. 계정으로 로그인하는 서비스가 모두 나옵니다: Codex(ChatGPT), Kimi, Grok, Copilot, Gemini(Google 계정), DeepSeek, MiniMax, Muse Code, OpenRouter.

<BzJietu ming="signin-tiles" />

### 2. Codex: ChatGPT 계정으로 로그인

**Codex**를 클릭한 다음 <BzWenben jian="box.models.editConfig" />을 클릭합니다. 카드에 **Not signed in**이 표시됩니다. **Sign in to OpenAI Codex**를 클릭하면 브라우저에서 OpenAI 로그인 페이지가 열립니다. ChatGPT Plus 또는 Pro 계정으로 로그인하고(무료 계정은 Codex를 쓸 수 없습니다) Breezell로 돌아오면, 카드가 **Signed in as**와 이메일로 바뀝니다.

<BzJietu ming="signin-codex" />

### 3. Copilot: 기기 코드로 로그인

**Copilot**을 클릭하고 <BzWenben jian="box.models.editConfig" />, **Sign in to GitHub**를 차례로 클릭합니다. Breezell이 `github.com/login/device`를 열고 코드를 보여 줍니다. GitHub 페이지에 그 코드를 입력하고 승인합니다. 브라우저가 열리지 않았다면 코드 아래에 표시된 URL을 브라우저에 붙여넣습니다.

<BzJietu ming="signin-copilot-code" />

GitHub에서 승인하면 카드에 **Signed in as**와 GitHub 사용자 이름이 표시됩니다. 같은 카드의 **Sign out**을 누르면 Breezell에서 계정이 제거됩니다.

<BzJietu ming="signin-copilot-done" />

<BzWenben jian="box.models.group.signin" />의 다른 서비스도 같은 방법입니다. 카드를 클릭한 다음 설정의 로그인 버튼을 누릅니다.

### 4. 채팅에서 모델 선택

[A3](#a3-필요한-claude-모델-켜기)와 같은 방법으로 서비스의 모델 목록에서 쓸 모델을 켭니다. 채팅의 모델 선택기에서는 **<BzWenben jian="settings.providersTabSignIn" />** 탭에 서비스별로 묶여 나옵니다.

<BzJietu ming="signin-picker" />
""",
'es': """## Iniciar sesión con una cuenta (sin clave de API)

Si ya pagas **ChatGPT Plus / Pro** o **GitHub Copilot**, puedes usar esas suscripciones en Breezell sin ninguna clave de API. Las solicitudes van al endpoint oficial del proveedor y se descuentan de tu suscripción; no hay una factura de API aparte.

### 1. Abre Inicio de sesión

En la página de modelos, haz clic en <BzWenben jian="box.models.group.signin" />. Ahí aparecen todos los proveedores que se usan con una cuenta: Codex (ChatGPT), Kimi, Grok, Copilot, Gemini (cuenta de Google), DeepSeek, MiniMax, Muse Code y OpenRouter.

<BzJietu ming="signin-tiles" />

### 2. Codex: inicia sesión con ChatGPT

Haz clic en **Codex** y luego en <BzWenben jian="box.models.editConfig" />. La tarjeta dice **Not signed in**. Haz clic en **Sign in to OpenAI Codex**: el navegador abre la página de inicio de sesión de OpenAI. Entra con una cuenta ChatGPT Plus o Pro (las cuentas gratuitas no pueden usar Codex) y vuelve a Breezell. La tarjeta pasa a **Signed in as** con tu correo.

<BzJietu ming="signin-codex" />

### 3. Copilot: inicia sesión con un código de dispositivo

Haz clic en **Copilot**, luego en <BzWenben jian="box.models.editConfig" /> y en **Sign in to GitHub**. Breezell abre `github.com/login/device` y muestra un código. Escríbelo en la página de GitHub y autoriza el acceso. Si el navegador no se abrió, pega en él la URL que aparece debajo del código.

<BzJietu ming="signin-copilot-code" />

Cuando GitHub lo autoriza, la tarjeta muestra **Signed in as** con tu usuario de GitHub. **Sign out**, en la misma tarjeta, quita la cuenta de Breezell.

<BzJietu ming="signin-copilot-done" />

Los demás proveedores de <BzWenben jian="box.models.group.signin" /> funcionan igual: haz clic en la tarjeta y después en el botón de inicio de sesión de su configuración.

### 4. Elige el modelo en el chat

Activa los modelos que quieras en la lista del proveedor, igual que en [A3](#a3-activa-los-modelos-claude-que-necesites). En el selector de modelos del chat aparecen en la pestaña **<BzWenben jian="settings.providersTabSignIn" />**, agrupados por proveedor.

<BzJietu ming="signin-picker" />
""",
'pt': """## Entrar com uma conta (sem chave de API)

Se você já paga o **ChatGPT Plus / Pro** ou o **GitHub Copilot**, pode usar essas assinaturas no Breezell sem nenhuma chave de API. As solicitações vão para o endpoint oficial do provedor e contam na sua assinatura; não há uma cobrança de API separada.

### 1. Abra Login com conta

Na página de modelos, clique em <BzWenben jian="box.models.group.signin" />. Ali aparecem todos os provedores que se usam com uma conta: Codex (ChatGPT), Kimi, Grok, Copilot, Gemini (conta Google), DeepSeek, MiniMax, Muse Code e OpenRouter.

<BzJietu ming="signin-tiles" />

### 2. Codex: entre com o ChatGPT

Clique em **Codex** e depois em <BzWenben jian="box.models.editConfig" />. O cartão mostra **Not signed in**. Clique em **Sign in to OpenAI Codex**: o navegador abre a página de login da OpenAI. Entre com uma conta ChatGPT Plus ou Pro (contas gratuitas não podem usar o Codex) e volte ao Breezell. O cartão passa a mostrar **Signed in as** com o seu e-mail.

<BzJietu ming="signin-codex" />

### 3. Copilot: entre com um código de dispositivo

Clique em **Copilot**, depois em <BzWenben jian="box.models.editConfig" /> e em **Sign in to GitHub**. O Breezell abre `github.com/login/device` e mostra um código. Digite esse código na página do GitHub e autorize. Se o navegador não abrir, cole nele a URL que aparece abaixo do código.

<BzJietu ming="signin-copilot-code" />

Quando o GitHub autoriza, o cartão mostra **Signed in as** com o seu usuário do GitHub. **Sign out**, no mesmo cartão, remove a conta do Breezell.

<BzJietu ming="signin-copilot-done" />

Os outros provedores de <BzWenben jian="box.models.group.signin" /> funcionam do mesmo jeito: clique no cartão e depois no botão de login da configuração dele.

### 4. Escolha o modelo no chat

Ative os modelos que quiser na lista do provedor, como em [A3](#a3-ative-os-modelos-claude-de-que-voce-precisa). No seletor de modelos do chat, eles ficam na aba **<BzWenben jian="settings.providersTabSignIn" />**, agrupados por provedor.

<BzJietu ming="signin-picker" />
""",
'ru': """## Вход через аккаунт (без API-ключа)

Если у вас уже есть подписка **ChatGPT Plus / Pro** или **GitHub Copilot**, её можно использовать в Breezell без API-ключа. Запросы идут на официальный эндпоинт провайдера и расходуют лимит подписки; отдельного счёта за API нет.

### 1. Откройте вход через аккаунт

На странице моделей нажмите <BzWenben jian="box.models.group.signin" />. Там собраны все провайдеры, к которым подключаются через аккаунт: Codex (ChatGPT), Kimi, Grok, Copilot, Gemini (аккаунт Google), DeepSeek, MiniMax, Muse Code и OpenRouter.

<BzJietu ming="signin-tiles" />

### 2. Codex: вход через ChatGPT

Нажмите **Codex**, затем <BzWenben jian="box.models.editConfig" />. На карточке написано **Not signed in**. Нажмите **Sign in to OpenAI Codex** — в браузере откроется страница входа OpenAI. Войдите с аккаунтом ChatGPT Plus или Pro (бесплатные аккаунты Codex не поддерживают) и вернитесь в Breezell. На карточке появится **Signed in as** и ваш адрес почты.

<BzJietu ming="signin-codex" />

### 3. Copilot: вход по коду устройства

Нажмите **Copilot**, затем <BzWenben jian="box.models.editConfig" /> и **Sign in to GitHub**. Breezell откроет `github.com/login/device` и покажет код. Введите этот код на странице GitHub и подтвердите доступ. Если браузер не открылся, вставьте в него адрес, указанный под кодом.

<BzJietu ming="signin-copilot-code" />

После подтверждения на карточке появится **Signed in as** и ваше имя на GitHub. Кнопка **Sign out** на той же карточке удаляет аккаунт из Breezell.

<BzJietu ming="signin-copilot-done" />

Остальные провайдеры в <BzWenben jian="box.models.group.signin" /> подключаются так же: нажмите плитку, затем кнопку входа в её настройках.

### 4. Выберите модель в чате

Включите нужные модели в списке провайдера, как в [A3](#a3-включите-нужные-модели-claude). В меню выбора модели в чате они находятся на вкладке **<BzWenben jian="settings.providersTabSignIn" />**, сгруппированные по провайдерам.

<BzJietu ming="signin-picker" />
""",
}
for f in FILES:
    lk = LK[f]; t = open(f, encoding='utf8').read()
    for pat, name in SWAP:
        t, n = re.subn(pat, f'<BzJietu ming="{name}" />', t, count=1)
        assert n == 1, (f, name)
    a, b, c, d = TRY[lk]
    assert a in t and c in t, (f, 'try')
    t = t.replace(a, b).replace(c, d)
    # the sign-in section goes before "Pick which Claude model" (the first ## after the chat section)
    m = re.search(r'\n## [^\n]*\{#use-claude-in-chat\}.*?\n(?=## )', t, re.S)
    assert m, (f, 'anchor')
    t = t[:m.end()] + SIGNIN[lk] + '\n' + t[m.end():]
    open(f, 'w', encoding='utf8').write(t)
    print(f, 'ok', t.count('<BzJietu'))
