---
description: Learn how to group consecutive radio questions sharing an option set into an accessible Likert-style matrix layout with automatic responsive fallback.
---

# How to Present Questions in a Matrix Layout

A **matrix layout** presents several single-choice (radio) questions that share the same answer options—such as a Likert agreement scale or satisfaction rating—as a unified grid. Instead of repeating identical option labels for each statement, the options appear once as column headers at the top, and each question occupies a row.

The matrix layout is built for accessibility and responsive reflow:

- **Screen readers:** Each row is announced as an independent radio group containing the row statement, the selected option, and required state.
- **Keyboard navigation:** Focus moves between rows with <kbd>Tab</kbd>, and respondents use the <kbd>Arrow</kbd> keys to select options within each row.
- **Responsive fallback:** When the viewport is too narrow to display the grid comfortably, or when specialized accessibility modes are active, questions automatically reflow into standard vertical radio groups without loss of entered answers.

---

## Prerequisites for a matrix layout

A group of questions renders as a matrix when all of the following conditions are met:

1. **Section opt-in:** The containing Section has its **Layout** set to **Matrix**.
2. **Consecutive single-choice questions:** At least two adjacent questions must be single-select (**Radio button**) questions.
3. **Shared options:** All questions in the run must link to the same [Shared Options](./sharing-options.md) group.
4. **No question media:** Questions must not have attached images or videos. A question with media renders as a standalone question and breaks the matrix run.

---

## Step 1: Create or select a shared option group

The answer scale (for example: *Strongly disagree*, *Disagree*, *Neither agree nor disagree*, *Agree*, *Strongly agree*) must be defined once as a shared option group.

If you have not already created a shared option group:

1. Open a radio question and add the answer options.
2. In the question settings, enable **Make options shared** and enter a descriptive name (for example, `Agreement scale`).
3. Save the question.

::: tip Keep option labels concise
While column headers wrap text gracefully, scales with 6 or more options or very long words may cause the grid to collapse into the stacked fallback earlier on smaller laptop screens or tablets.
:::

---

## Step 2: Add consecutive questions using the shared options

Inside the section where you want the matrix to appear:

1. Add your statement questions.
2. Ensure each question's subtype is **Radio button**.
3. In each question's configuration pane, open the **Use Shared** dropdown and select your shared option group.
4. Verify in the structure tree that the questions are positioned consecutively. Any intervening non-radio question, text item, or question using a different option group will split the matrix into separate blocks.

---

## Step 3: Set the section layout to Matrix

1. In the **Build → Compose** tree, select the Section that holds your questions.
2. In the section configuration pane, locate the **Layout** dropdown.
3. Select **Matrix**.

<figure>
  <img src="./assets/matrix-layout/step-1-select-matrix-layout.png" alt="Selecting Matrix in the Section Layout dropdown">
  <figcaption>Select 'Matrix' in the Section settings to enable the grid presentation for consecutive shared-option questions.</figcaption>
</figure>

::: info Design mode remains stacked
In the **Build → Compose** editor, questions remain stacked with a **Matrix layout** badge displayed above them. This ensures drag-and-drop reordering, inline editing, and adding new questions remain straightforward. The full grid renders in **Test** preview and in published surveys.
:::

---

## Step 4: Preview the matrix in Test mode

To verify the grid presentation:

1. Navigate to the **Test** tab in the top navigation bar.
2. Open the page containing your section.
3. The consecutive questions will render as a single cohesive grid with column headers aligned above the radio cells.

<figure>
  <img src="./assets/matrix-layout/step-2-matrix-preview.png" alt="Matrix layout preview in Test mode">
  <figcaption>In Test preview, consecutive shared-option questions render as a grid with row statements and column headers.</figcaption>
</figure>

In Test preview, you can click the edit pencil icon at the end of any row to edit that specific question's settings.

---

## Step 5: Check the responsive stacked fallback

The matrix layout continuously monitors available container width. When the viewport becomes too narrow to display the row statements and option columns without cramping, the run automatically reflows to standard stacked radio groups:

<figure>
  <img src="./assets/matrix-layout/step-3-narrow-screen.png" alt="Stacked fallback on a narrow screen">
  <figcaption>On narrow viewports, questions automatically reflow to standard vertical radio groups.</figcaption>
</figure>

Test your survey at narrower browser widths or mobile viewports:

- Questions remain fully usable without horizontal scrolling.
- When the screen widens again, the grid presentation returns seamlessly.
- Any selections made by the respondent are preserved across layout changes.

---

## Mode and Randomization Behaviors

### Specialized accessibility modes

To maintain optimal comprehension and readability, the matrix automatically reflows to the stacked layout in:

- **Easy Read mode:** Presents simplified content and illustrations vertically.
- **Sign Language mode:** Accommodates sign language video recordings per question.
- **One question at a time mode:** Presents each question on its own page with enlarged typography.

In **Read Aloud mode**, the matrix presentation remains active. A compact audio play button appears next to each row statement, allowing respondents to listen to individual statements and their options.

### Section and option randomization

- **Randomize Items on the Section:** If section items are randomized, the matrix run moves as a single cohesive block and is never broken apart by other questions. The individual rows inside the matrix are shuffled, while respecting any row marked **Fixed Position**.
- **Randomize Options:** If option randomization is enabled, options are shuffled once for the entire matrix. All rows share the identical column order so column headers remain aligned with the options below them.

### Printed surveys

When printing or exporting a survey to PDF, matrix sections format as clean, compact print tables with column headers that repeat across page breaks.

---

## Related Content

- [Section Reference](../reference/build/compose/section.md): Technical reference for section properties, sharing, and layout settings.
- [Shared Options Reference](../reference/build/shared-options.md): Managing reusable option groups across forms.
- [How to Share Options Across Multiple Questions](./sharing-options.md): Creating and linking shared option sets.
- [How to Choose a Form Layout and Accessible Presentation](./form-layout-and-accessibility.md): Form-level presentation modes and accessibility settings.
- [How to Randomize Survey Items](./randomizing-items.md): Shuffling sections, questions, and options.
- [How to Test a Form](./testing-a-form.md): Previewing and verifying survey behavior before publishing.
