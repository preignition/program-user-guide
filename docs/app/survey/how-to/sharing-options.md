---
description: Learn how to define and share answer options across multiple choice-based questions in your survey.
---

# How to share options across multiple questions

When building a survey with multiple choice-based questions (like radio groups or dropdowns), you may find yourself repeatedly entering the same list of answer options (e.g., "Yes", "No", "Maybe" or frequency scales like "Daily", "Weekly", "Monthly").

Instead of typing these out every time, you can create a shared option list and reuse it across multiple questions.

## Step 1: Create and mark options as shared

First, create a question and add the answer options you want to share.

Once your options are added, look for the **Make options shared** field in the question's configuration pane.

<figure>
  <img src="./assets/sharing-options/step-1-add-options-to-share.png" alt="Make options shared toggle">
  <figcaption>Locate the 'Make options shared' field in the question settings.</figcaption>
</figure>

## Step 2: Name your shared options

To save the options to the library, you must give the shared option group a descriptive name. This will make it easy to identify later.

<figure>
  <img src="./assets/sharing-options/step-2-add-options-give-a-name.png" alt="Naming the shared options">
  <figcaption>Enter a name for your shared options, such as 'shared frequency'.</figcaption>
</figure>

## Step 3: Reuse the shared options

Now that your options are saved, you can apply them to other questions.

Select another choice-based question where you want to reuse the options. In the question's configuration pane, locate the **Use Shared** dropdown and select the name of the option group you just created.

<figure>
  <img src="./assets/sharing-options/step-3-select-shared-options.png" alt="Use Shared options dropdown">
  <figcaption>Select your named option group from the 'Use Shared' dropdown to instantly apply the options to the new question.</figcaption>
</figure>

::: info
When you link a question to a shared option group, any future changes made to the shared options will automatically update across all questions using that group.
:::

## Related Content

- [How to Present Questions in a Matrix Layout](./matrix-layout.md): Formatting consecutive shared-option questions in an accessible grid.
- [Shared Options Reference](../reference/build/shared-options.md): The form-level library, columns and propagation rules.
- [Question Reference](../reference/build/compose/question.md): Choice question settings, including shared options.
- [How to share content across multiple forms and surveys](./sharing-content.md): Sections and other sharing surfaces.
- [How to share logical expressions across multiple items](./sharing-logical-expressions.md): Sharing conditions rather than options.
