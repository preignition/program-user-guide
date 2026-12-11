---
description: This page describes how you can enter the survey editor to modify an existing survey.
---

# Editing a survey

Once a survey has been created, you can edit its structure, logic, and settings at any time.

## Step 1: Open the Survey Editor

From your survey workspace, locate the survey you wish to edit. Click on the survey row to expand it and reveal the survey details panel.

<figure>
  <img src="./assets/editing-a-survey/step-1-expand-survey-row.png" alt="Expand the survey row">
  <figcaption>Expand the survey row</figcaption>
</figure>

Within the expanded panel, click the **Edit** button.

<figure>
  <img src="./assets/editing-a-survey/step-1-click-edit-survey.png" alt="Click the Edit button">
  <figcaption>Click the Edit button</figcaption>
</figure>

## Step 2: Navigate the Survey Structure

You are now in the Survey Editor. The editor displays the overall structure of your survey in a tree grid on the left side of the screen. This structure includes the Introduction Page, the Form itself, and the Thank You Page.

<figure>
  <img src="./assets/editing-a-survey/step-2-grid-structure.png" alt="The survey structure tree grid">
  <figcaption>The survey structure tree grid</figcaption>
</figure>

To edit the content of your form, expand the "Form" node in the tree and click on a specific page (e.g., "Page 1").

<figure>
  <img src="./assets/editing-a-survey/step-2-click-page-1.png" alt="Select a page to edit">
  <figcaption>Select a page to edit</figcaption>
</figure>

The right panel will update to show the settings and content for the selected page. You can edit the page title and other metadata here.

<figure>
  <img src="./assets/editing-a-survey/step-2-page-1-title.png" alt="Edit the page title">
  <figcaption>Edit the page title</figcaption>
</figure>

### Expand or collapse the whole structure

When a survey has many pages and sections, opening each node one by one to see what is inside is slow. The Tree View offers two shortcuts to open or close a whole branch at once.

Right-click the item you want to work with and choose:

- **Expand all** — opens that item and everything below it, down to the questions. This is a quick way to scan the full structure and see where content, logic, or accessibility features are attached.
- **Collapse all** — closes everything below that item again, returning the tree to a compact view.

<figure>
  <img src="./assets/editing-a-survey/step-3-right-click-expand-collapse.png" alt="Expand all and Collapse all in the tree context menu">
  <figcaption>Right-click a node to reveal "Expand all" and "Collapse all".</figcaption>
</figure>

When you use **Expand all**, the pages and sections open and their questions appear, but options stay hidden. Options are only shown when you expand a question yourself.

::: info
The two actions are available on the **Form**, **Survey**, **Page**, and **Section** items — the levels that contain other items. They do not appear on a question, a text item, or an option.
:::

## Rename a survey

The survey has two names:

- **Survey Name** is the internal name shown in the workspace, in the editor header, and on the **Overview** card. Respondents never see it, and it is not translated.
- **Survey Title** is what respondents see on the introduction page. It is translated for each language of a localized survey.

To rename a survey:

1. Open the survey editor and go to **Build → Compose**.
2. In the **Overall Structure** tree, select **Introduction Page**.
3. In the right panel, edit **Survey Name** and, if needed, **Survey Title**. Changes are saved automatically.

::: warning
The **Name** under **Form → Internal Settings** is the form's name, not the survey's. Editing it does not rename the survey — use **Introduction Page → Survey Name** instead.
:::

The new name appears in the workspace and at the top of the survey editor. The **Overview** card shows the name and description; edit them from the **Introduction Page**.

## Edit the survey description

The survey **Description** is a short internal note. It appears on the **Overview** card and is never shown to respondents. It is not translated.

To change the description:

1. Open the survey editor and go to **Build → Compose**.
2. In the **Overall Structure** tree, select **Introduction Page**.
3. In the right panel, edit **Description**. Changes are saved automatically.

## Adding Pages, Sections, and Questions

Once your survey structure is open in the editor, you can add questions and structural elements using three distinct workflows:

- **Visual Drag-and-Drop:** Toggle **Add Content Mode** in the builder toolbar to drag questions directly onto the form canvas.
- **Tree View Context Menu:** Right-click any Page or Section in the structure tree to insert child items precisely where needed.
- **Sequential Add Buttons:** Use the primary action buttons in the settings drawer footer to add elements sequentially.

For detailed walkthroughs and screenshots of each method, see [How to Add Content to a Form](./adding-content-to-a-form.md).

## Related Content

- [How to add content to a form](./adding-content-to-a-form.md)
- [Compose Reference](../reference/build/compose/index.md)
