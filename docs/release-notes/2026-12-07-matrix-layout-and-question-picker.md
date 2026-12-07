---
description: Present Likert-scale questions in a clean, accessible matrix grid, explore question types effortlessly with a redesigned visual picker, and enjoy refined authoring and respondent experiences.
---

# Accessible Matrix Layout & Visual Question-Type Picker

**Date:** 2026-12-07  
**Version:** 2.5.0

## Overview

Version 2.5.0 introduces **Matrix Layout**, allowing authors to present consecutive single-choice questions that share the same answer scale (such as Likert agreement or satisfaction ratings) in an accessible, compact grid. It also debuts a completely redesigned **Question-Type Picker** that categorizes all available field types with icons and real-time usage tips. This release also brings automatic style master resets, enhanced keyboard interaction, and key refinements across authoring and respondent experiences.

---

## What's New?

### 1. Accessible Matrix Layout for Likert & Agreement Questions

Authors frequently need to present several questions evaluated against the same scale (e.g., *Strongly disagree* to *Strongly agree*). Previously, each statement had to render as its own vertical radio group, creating lengthy pages with repetitive option labels.

With **Matrix Layout**, consecutive single-choice radio questions sharing the same option set render as a unified grid with the options displayed once as column headers.

<figure>
  <img src="../app/survey/how-to/assets/matrix-layout/step-2-matrix-preview.png" alt="Matrix layout preview in Test mode showing rows and columns">
  <figcaption>The new Matrix Layout: consecutive shared-option questions grouped into a clean, unified grid.</figcaption>
</figure>

* **What it is:** An opt-in Section layout (`Layout: Matrix`) that automatically groups consecutive radio questions sharing an option group into a table-like grid.
* **Why it matters:** Dramatically condenses multi-question evaluation scales while maintaining strict accessibility:
  * **Screen reader friendly:** Each row announces as an independent radio group with its statement label, option label, and required state.
  * **Accessible keyboard navigation:** Focus moves cleanly between rows with <kbd>Tab</kbd>, and respondents use <kbd>Arrow</kbd> keys to choose options within each row.
  * **Responsive stacked fallback:** The layout continuously checks container width; when screens are narrow (e.g., mobile devices) or when browser zoom is high, it automatically reflows to standard vertical radio groups without losing entered responses.
  * **Accessibility modes:** Automatically switches to stacked fields in **Easy Read**, **Sign Language**, and **One-question-at-a-time** modes, while supporting compact per-row speaker buttons in **Read Aloud**.
  * **Print-ready:** Automatically formats as a compact, structured print table with repeating headers across page breaks.
  * **Smart randomization:** When section item randomization is enabled, matrix blocks move together as a unit; when option randomization is enabled, column orders are shuffled identically across all rows.
* **How to use:** In **Build → Compose**, select any section containing consecutive radio questions linked to the same Shared Options group, and set **Layout** to **Matrix**. Preview the grid in the **Test** tab.
* **Read more:** [How to Present Questions in a Matrix Layout](../app/survey/how-to/matrix-layout.md) · [Section Reference](../app/survey/reference/build/compose/section.md)

---

### 2. Redesigned Visual Question-Type Picker

Choosing the right input field is essential for collecting high-quality data. We have replaced the plain select list with an intuitive, two-pane visual question-type picker (`lapp-question-type-picker`).

<figure>
  <img src="../app/survey/how-to/assets/adding-content-to-a-form/step-C-3-question-type-picker.png" alt="The new question-type picker showing category rail, icon cards, and usage explanation">
  <figcaption>The visual question-type picker: category rail on the left, icon cards on the right, and usage guidance below.</figcaption>
</figure>

* **What it is:** A dialog that organizes all 19 survey field and content types into five clear categories: **Text Content**, **Text Based Fields**, **Choice Based Fields**, **Boolean Fields**, and **Media Based Fields**.
* **Why it matters:**
  * **Clear icons & labels:** Every field type has an icon and descriptive label so authors can quickly recognize the field they need.
  * **Live usage explanations:** Clicking any type card immediately displays a plain-language summary of what the field does and when to choose it over alternatives.
  * **Fast workflow:** Remembers your last selection per category and supports double-clicking any card to add it immediately.
* **How to use:** In **Build → Compose**, click **Add a new Question** from any section or page action bar, browse categories on the left, select a card, and click **Add**.
* **Read more:** [Choosing the Right Question Type](../app/survey/explanation/choosing-the-right-question-type.md) · [How to Add Content to a Form](../app/survey/how-to/adding-content-to-a-form.md)

---

## Fixes & Improvements

### Authoring & Design

* **Reset Style Masters to Automatic:** Authors can now reset survey Base Font Size and Spacing Scale tokens back to the customer theme's automatic preset with an **Auto** chip in the style editor.
* **Survey Review Checks for Matrices:** Automated review warnings notify authors if a matrix-enabled section lacks at least two eligible questions or contains 6+ columns that may collapse early on smaller displays.
* **Privacy-First Email Field Guidance:** Added clear in-editor guidance distinguishing standard Email fields from Account Email fields, keeping respondent contact addresses private from public exports by default.

### Respondent Experience

* **Keyboard Navigation Refinement:** Fixed an issue where pressing the <kbd>Space</kbd> key to select a radio option could trigger an unintentional page scroll.
* **Instant Error Clearing:** Choice and radio validation errors now clear immediately as soon as a valid selection is made rather than waiting for field blur.
* **Independent Survey Logo Links:** Clicking the survey brand logo in respondent headers now opens the organization homepage in a new browser tab without navigating away from the active questionnaire.
