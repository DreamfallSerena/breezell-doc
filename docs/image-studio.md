---
title: Image Studio
description: "Generate and edit images and videos with Breezell: how to open it, set up models and edit pictures, and where your work is stored."
---

# Image Studio

Image Studio is a window made for images and videos. You can also generate images right in a conversation without opening it.

## How to open it {#open}

- Click the **Image Studio** button in the title bar.
- Or run **Image Studio** from the Command Palette (`Ctrl+Shift+P`, `Cmd+Shift+P` on Mac).

The window is divided into **Home** (recent work), **Create**, **Library** and **Settings**.

## Set up models {#models}

Open **Box ▸ Models ▸ <BzWenben jian="box.models.group.image" />**. The models here are used by conversations, the image mode of the input box and Image Studio alike.

The sources you can use:

| Source | Description |
| --- | --- |
| Breezell | Uses your Breezell account quota. |
| Your own providers | API providers that can draw, such as OpenAI, Gemini, xAI, OpenRouter, or an OpenAI-compatible gateway. |
| Signed-in accounts | Account sign-ins that can draw. If a channel marked <BzWenben jian="box.imageGen.unverified" /> fails, use an API provider instead. |

On this page you can add models, click <BzWenben jian="box.imageGen.setDefault" /> to choose the default model, click <BzWenben jian="box.imageGen.try" /> to draw a test picture, and adjust <BzWenben jian="box.imageGen.params" />.

In Image Studio's **Settings** you can also connect your own image and video APIs (you need to be signed in to Breezell). **Videos always use the settings here**.

## Generate images in a conversation {#chat}

- **Ask the Agent to draw:** just describe what you want. The card shows which model is used, and you can switch it there. You can attach reference images and ask it to work from them.
- **Image mode:** click <BzWenben jian="imageMode.label" /> in the input box, and the message goes straight to the image model; attach a picture to edit it or use it as a reference.
- If you do not want to confirm every time, turn on <BzWenben jian="imageGeneration.autoApprove" />.

## Generate {#create}

1. On the **Create** page, choose **Image** or **Video**.
2. Choose a model in the model menu and write what you want to see. You can drag in or paste reference images.
3. Adjust the aspect ratio, resolution, number of pictures and so on as needed. What you can choose depends on the model.
4. Click **Generate** (`Enter`; use `Shift+Enter` for a new line).

To compare models, turn on **Compare** and let 2 to 4 image models draw the same prompt.

If you do not know how to write the prompt, use **Polish**, or use **Describe** to work one out from a reference image. Both need a chat model set up in Box first.

## Edit pictures {#edit}

| Feature | What it does |
| --- | --- |
| **Region edit** | Box (or paint with the brush) the places to change on the picture; each can have its own instruction. |
| **Smart Outpaint** | Choose the target ratio and where the original sits, and let the AI fill in the surroundings. |
| **Remove BG** | Removes the background and keeps the original shape. |
| **Variations** | Produces different versions from the same picture. |
| **Compare** | Shows the edited result side by side with the original. |
| **Adjust & Export** | Adjusts exposure, color, cropping, rotation and filters on your computer, without calling a model. |

Region edit needs a model that supports editing. From a video you can grab the current frame and use it as the first frame of the next video.

## Where your work is stored {#library}

- Image Studio's works are stored on this computer together with their generation settings; in the **Library** you can search, favorite, add to collections and export in batches.
- **Settings ▸ Storage** shows the folders for images and videos, and you can click **Open folder**.
- Pictures in a conversation can be saved elsewhere with <BzWenben jian="imageGeneration.download" /> in the viewer.
- Results marked **Not saved to the library** only have a link, which may expire, so download them soon.

## Things to note {#notes}

- Each model supports different features, sizes and numbers of reference images; the interface points out reference images that cannot be used.
- Generating uses the quota or incurs the charges of the source used.
- You are responsible for what you generate; follow the applicable laws and regulations.
