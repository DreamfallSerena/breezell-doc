---
title: Modo Mito
description: El modo Myth de Breezell busca en el proyecto código reutilizable antes de actuar y revisa los cambios antes de responder; esta página explica cómo elegirlo, configurarlo, Skynet y los archivos y la rama de Git que guarda en el proyecto.
---

# Modo Mito

**Myth** (<BzWenben jian="chatMode.mythLabel" />) es el modo pensado para desarrollar proyectos complejos. Puede hacer lo que hace Agent (leer, editar, ejecutar comandos) y además hace dos cosas: antes de escribir, busca si el proyecto ya tiene código que sirva; antes de responder, revisa los cambios.

::: info Plan
El modo Myth suele requerir un plan de pago. Durante un tiempo está abierto a todos; lo que vale es lo que muestre la aplicación. Para usarlo hay que iniciar sesión en Breezell.
:::

## Cuándo usarlo {#when}

| Situación | Modo recomendado |
| --- | --- |
| Tareas corrientes: cambiar una cosa, corregir un error, ejecutar pruebas | [Agent](./mode-selection#agent) |
| Un problema de causa desconocida, en el que hay que encontrar la raíz con evidencias | [Entanglement](./entanglement-mode-overview) |
| Una petición que afecta a varios procesos de negocio y se completa en varias rondas, y temes implementar algo dos veces o romper el comportamiento existente | Myth |

## Primeros pasos {#start}

1. Abre una carpeta de proyecto. En una conversación sin carpeta de proyecto no se hace la comprobación de reutilización.
2. Elige **Myth** en el menú de modos, bajo el campo de entrada. Si hace falta un plan, el menú muestra <BzWenben jian="chatMode.mythLocked" />.
3. Describe lo que necesitas, incluido qué comportamientos hay que conservar, y envíalo.

En la aplicación móvil y en la versión web también se puede elegir Myth. Cuando se usan los agentes de los complementos Claude Code o Antigravity CLI, la auditoría de reutilización y Cross-Check previos a la respuesta se hacen igualmente.

## Lo que verás mientras trabaja {#flow}

### Antes de actuar: <BzWenben jian="reuseCheck.title" /> {#reuse-check}

1. Breezell lee primero tu mensaje y enumera las funciones que hacen falta. Si es una pregunta, la corrección de un error, una refactorización o no hace falta escribir funciones nuevas, se salta la comprobación.
2. Busca implementaciones reutilizables a partir de los documentos de reutilización y del código. Cuando un mensaje tiene varias funciones, abre como máximo 3 análisis a la vez, y puedes abrir cada uno por separado.
3. Decide si reutilizar, ampliar o escribir de nuevo. Cuando tienes que decidir tú, en la conversación aparece una tarjeta con la pregunta, por ejemplo usar directamente una implementación existente, ampliarla o <BzWenben jian="reuseCheck.ask.writeNew" />. La tarjeta también puede pedirte que fijes una regla para más adelante.

Pulsa <BzWenben jian="reuseCheck.steps.show" /> para ver cada paso. Si no quieres esperar, puedes saltarte la comprobación de este turno.

### Antes de responder: revisión {#review}

- **Auditoría de reutilización:** compara el código escrito en este turno con el plan. Lo que duplica código existente vuelve a la IA para que lo corrija una vez.
- **Cross-Check:** un modelo independiente comprueba los cambios frente a la petición y puede leer el proyecto. No depende del interruptor propio de Cross-Check.

La tarjeta bajo el turno enumera el plan, el resultado de las comprobaciones y los documentos de reutilización usados. Pulsa <BzWenben jian="mythTurn.showDetails" /> para desplegarla. En la tarjeta puedes usar <BzWenben jian="mythTurn.openAnalysis" /> o <BzWenben jian="mythTurn.showInSkynet" />; si todavía hay duplicados, <BzWenben jian="mythTurn.fix" /> se los entrega al modelo como el siguiente mensaje.

## Ajustes {#settings}

Están en Box ▸ <BzWenben jian="box.title" /> ▸ <BzWenben jian="tab.featureOptions" /> ▸ <BzWenben jian="featureOptions.myth.title" />.

| Ajuste | Qué hace |
| --- | --- |
| <BzWenben jian="featureOptions.myth.decisionMode" /> | <BzWenben jian="featureOptions.myth.decisionProject" />: sigue las reglas del proyecto y solo te pregunta si no dicen nada. <BzWenben jian="featureOptions.myth.decisionAsk" />: eliges tú cada vez. <BzWenben jian="featureOptions.myth.decisionAuto" />: no pregunta; si aún no hay reglas, la IA las escribe primero |
| <BzWenben jian="featureOptions.myth.reuseCheck" /> | Activa o desactiva la comprobación previa |
| <BzWenben jian="featureOptions.myth.analysisSharesCache" /> | El análisis aprovecha la caché de la conversación, más rápido y más barato, y solo puede usar herramientas de lectura |
| <BzWenben jian="featureOptions.myth.memory" /> | Guarda como notas lo que merece recordarse de esta conversación y se lo vuelve a dar a la IA después de plegarla |
| <BzWenben jian="featureOptions.myth.reuseAudit" /> | Activa o desactiva la auditoría de reutilización previa a la respuesta |
| <BzWenben jian="featureOptions.myth.reuseDocs" /> | Actualiza los documentos de reutilización con cada cambio y escribe documentos para las funciones nuevas |
| <BzWenben jian="featureOptions.myth.crossCheck" /> | Activa o desactiva la comprobación de un modelo independiente antes de responder |
| <BzWenben jian="featureOptions.myth.crossCheckTools" /> | Permite que el revisor lea el proyecto; detecta más problemas, pero la revisión tarda más |
| <BzWenben jian="featureOptions.myth.ownBranch" /> | Guarda los documentos y las reglas de Mito en una rama aparte; consulta [más abajo](#git) |

## Archivos en el proyecto {#files}

| Ruta | Contenido |
| --- | --- |
| `.breezell/myth/reuse-rules.yaml` | Reglas de reutilización |
| `.breezell/myth/reuse-docs/` | Documentos de reutilización: qué implementación usa cada capacidad; se actualizan cuando cambia el código |
| `.breezell/myth/memory/` | Notas de memoria de la conversación |

### Rama de Git aparte {#git}

Si el proyecto usa Git, los documentos y las reglas que escribe Mito se confirman de forma predeterminada en una rama aparte, `breezell-myth`, y dejan de aparecer entre tus cambios.

- No se envían solos. Para enviarlos, hazlo desde la página de documentos de Skynet.
- Si el historial de Git ya contiene archivos de Mito, Breezell te pregunta una vez: <BzWenben jian="mythBranch.move" /> o <BzWenben jian="mythBranch.keep" />. Sin tu consentimiento no se mueve nada.
- Si eliges sacarlos, los archivos siguen en este equipo y la eliminación queda preparada para que la confirmes tú. **Después de hacer commit y push, cuando tus compañeros hagan pull, estos archivos también se eliminarán de sus carpetas del proyecto.**
- Mientras la rama de Mito esté en checkout, se deja de guardar; se reanuda al cambiar a otra rama.

## Skynet {#skynet}

Box ▸ <BzWenben jian="box.skynet.group" /> te presenta ordenadas las capacidades reutilizables que Mito ha anotado:

- <BzWenben jian="box.skynet.graph" />: a qué código apunta cada capacidad, quién la usa y cómo se relacionan. Puedes buscar, filtrar y también <BzWenben jian="box.skynet.reference" />.
- <BzWenben jian="box.skynet.issues" />: enumera los documentos duplicados, las fusiones sin terminar y los documentos cuyo código ha cambiado.
- <BzWenben jian="box.skynet.docs" />: consulta, corrige o elimina documentos de reutilización.

## Tiempo y consumo {#cost}

Myth hace más análisis, revisiones y mantenimiento de documentos que Agent, así que cada mensaje envía algunas solicitudes más al modelo y tarda algo más. Los pasos que no necesites se pueden desactivar en los [ajustes](#settings). La información de reutilización solo se añade a los mensajes que pueden modificar código.

Consulta también: [Selección de modo](./mode-selection).
