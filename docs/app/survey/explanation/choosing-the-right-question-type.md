---
description: A guide to the available question types and how to choose the one that best fits your data collection needs.
---

# Choosing the Right Question Type

Selecting the appropriate question type is crucial for ensuring a smooth respondent experience and collecting high-quality, actionable data. This document provides an overview of the available question types in Accessible Surveys and offers guidance on when to use each one.

<figure>
  <img src="../how-to/assets/adding-content-to-a-form/step-C-3-question-type-picker.png" alt="The question-type picker showing categories on the left and question types as cards on the right">
  <figcaption>The question-type picker in Build → Compose: categories on the left, types on the right, and an explanation of the selected type below.</figcaption>
</figure>

The picker groups the types into five categories — **Text Content**, **Text Based Fields**, **Choice Based Fields**, **Boolean Fields**, and **Media Based Fields** — and shows a short explanation of the selected type before you add it. The sections below describe the same types by what you want to collect.

## Content Blocks

**Text (markdown)** adds an informational block instead of a question: headings, instructions, links, or media that respondents read but do not answer.

## Text Inputs

These types are used when you need the respondent to provide information in their own words.

* **Text Field**: Use this for short, single-line answers like names, job titles, or short phrases.
* **Text Area**: Best for longer responses, such as comments, feedback, or detailed descriptions. It allows multiple lines of text and can be configured to auto-adjust its height.

## Specific Format Inputs

These specialized text fields include built-in validation to ensure the data is entered in the correct format.

* **Number**: Restricts input to numeric values. Use this for ages, quantities, or counts.
* **Email**: A standard text field (`a11y-text-field` with `type="email"`) that validates email format. Use it when you simply need an email address as a questionnaire answer (such as an organization, referral, or third-party contact address) without account verification or consent opt-in checkboxes.
* **Telephone**: Designed for phone numbers.
* **Date**: Provides a date picker for selecting specific calendar dates.
* **URL**: Validates that the input is a correctly formatted website address.
* **Account Email**: A specialized respondent email field (`a11y-account-email`) with two roles: for signed-in respondents, it shows their platform account email and changes it verification-first with automatic verification tracking; for respondents without an account email (and in test previews), it renders the consent notices and opt-in checkboxes to receive **reminders** while the form is unsubmitted, **results and reports**, or a **follow-up survey** (and keeps the address out of dataset exports unless **Dataset** is selected).

::: info
**Email or Account Email?** Choose **Email** for a simple format-validated email answer in your form. Choose **Account Email** when you want respondents to opt in to survey **reminders**, **results and reports**, or a **follow-up survey**, or when a signed-in respondent's account address must be verified or updated. See [Account Email](../reference/build/compose/account-email.md#email-or-account-email) for the full comparison.
:::

## Selection Inputs

Selection questions are used when you want respondents to choose from a predefined list of options.

* **Radio Group**: Use when you want the respondent to select **exactly one** option from a small list (usually 2-5 items). All options are visible at once.
* **Checkbox Group**: Use when the respondent can select **one or more** options from a list.
* **Dropdown**: Best for selecting **one** option from a long list (e.g., choosing a country). It saves space by hiding the options until clicked.
* **Switch**: A binary toggle (On/Off or Yes/No). Use this for simple preference settings.
* **Checkbox**: A single yes/no checkbox for acknowledgements, consent statements, or opt-ins.

## Advanced Evaluation

These types help you understand preferences, satisfaction levels, or priorities.

* **Rating**: Allows respondents to rate something on a visual scale (e.g., a star rating). Use this to measure satisfaction or quality.
* **Ranking**: Enables respondents to drag and drop items into their preferred order. Use this to determine priorities or preferences among several choices.

## Media Uploads

Use these when you need the respondent to provide external files or recordings.

* **File Upload**: A general-purpose upload field for documents or other file types.
* **Image Upload**: Specifically for uploading image files (JPG, PNG, etc.).
* **Audio Upload**: For uploading audio recordings.
* **Video Upload**: For uploading video files.

::: info
**Pro Tip**: When using selection inputs, consider the number of options. If you have more than 7-10 options for a single-choice question, a **Dropdown** is usually better for accessibility and readability than a long list of **Radio** buttons.
:::

## Related Content

* [Questions Reference](../reference/build/compose/question.md)
* [Adding Content to a Form](../how-to/adding-content-to-a-form.md)
* [Choosing a Form Layout](./choosing-a-form-layout.md)
* [Producing Surveys in Plain Language or Easy Read](./producing-plain-language-easy-read.md)
