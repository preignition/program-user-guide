---
description: Deepen your understanding of Accessible Surveys with discursive background and context.
---

# Explanation

The **Explanation** section is understanding-oriented. While Tutorials take you by the hand and How-to Guides provide exact steps to solve a problem, Explanations zoom out to provide the big picture.

These articles are designed for study. They offer context, historical background, architectural reasons, and the "why" behind the design decisions of the Accessible Surveys platform.

## Principles

- **[We Have Different Needs](./we-have-different-needs.md):** Disability as an interaction between impairment and barriers, and why one survey needs several routes.
- **[Accessibility First](./accessibility-first.md):** Why accessibility belongs in the data layer rather than in a final pass, and what that changes for respondents and analysis.
- **[Why an Accessibility Overlay Does Not Fix a Survey](./why-not-overlays.md):** What an overlay can and cannot do, and why conformance is judged on the content rather than a widget.
- **[Collecting Disability Data](./collecting-disability-data.md):** Disaggregation, consent and privacy when a survey asks about disability.
- **[Rooted in the Disability Movement](./rooted-in-the-disability-movement.md):** The history, the CRPD principles, participation, and the language the platform uses.

## Application Architecture and Key Concepts

Topics that explain the underlying architecture of the platform, including:

- **[Understanding Survey, Form, Page, Section and Question Hierarchy](./understanding-survey-hierarchy.md):** A detailed explanation of the hierarchical structure of surveys and how each level interacts with the others.
- **[How does the compose view work](./how-does-the-compose-view-work.md):** An explanation of the compose view and how it allows users to build and organize survey content.
- **[The concept of Modes](./the-concept-of-modes.md):** Why we use modes to manage the complexity of survey configuration and how it helps users focus on specific tasks.
- **[Building and Versioning](./survey-versioning.md):** An explanation of why it is necessary to compile a survey into a frozen snapshot before sharing it, and how strict version control protects data integrity during iterative design.
- **[Understanding Form Logic](./understanding-form-logic.md):** A deeper dive into how the platform's logic engine evaluates mathematical expressions and ternary operators to create dynamic surveys.
- **[Test and Production Survey Links](./test-and-production-survey-links.md):** Why we have separate links for testing and production surveys and what are the differences.
- **[The Role of Batches](./the-role-of-batches.md):** Why temporal grouping is a fundamental architectural decision for longitudinal survey analysis and how its lifecycle works.
- **[Respondent accounts](./survey-respondent-accounts.md):** How respondent accounts are managed and their role in the survey process.
- **[Resuming Incomplete Surveys](./resuming-incomplete-surveys.md):** How state machine snapshots and browser-based authentication allow respondents to resume incomplete surveys across browser restarts and network changes.

## Survey Quality

- **[Understanding Section Sharing & Reusability](./understanding-section-sharing.md):** How shared sections enable reusable accessibility assets (Sign Language, Easy Read, translations), longitudinal data comparability, and reduced survey fatigue via smart pre-fill.
- **[Understanding Randomization](./understanding-randomization.md)**: How stable, seeded shuffling works to reduce order bias.
- **[Choosing a Form Layout for Cognitive Accessibility](./choosing-a-form-layout.md):** The trade-offs between one question per page and multiple questions per page, and how layout interacts with accessible modes.

Content that helps you understand how to create high-quality surveys, including:

- **[Respondent Behavior & Data Quality](./confidence-index.md):** Conceptual background on satisficing theory, client-side paradata, response latency, and detecting low-effort or automated submissions.
- **[How to choose the right question type](./choosing-the-right-question-type.md)**
- **[Using Markdown](./using-markdown.md):** Why Accessible Surveys uses Markdown for rich text formatting and its benefits for accessibility.

## Accessible Formats and Production

- **[Producing Surveys in Plain Language or Easy Read](./producing-plain-language-easy-read.md):** Best practices, standards, and production guidance for writing in Plain Language and producing Easy Read surveys in collaboration with persons with intellectual disabilities.
- **[Producing Surveys in Sign Languages](./producing-sign-language.md):** Studio recording standards, interpreter accreditation, dialect selection, and Deaf community review for sign language survey videos.

## Data Privacy, Security and Ethics

- **[Authentication and Identity](./authentication.md):** An explanation of how authentication is implemented and managed across the platform.
- **[Authorization and Security Rules](./authorization.md):** An explanation of how Firebase Security Rules protect survey configurations and respondent data.
- **[Data Privacy and Security](./data-privacy-and-security.md):** The conceptual framework behind how we handle anonymized datasets, verified accounts, and data export responsibilities.
- **[GDPR Compliance and Survey Privacy](./gdpr-compliance.md):** Practical guidance for survey creators on controller/processor roles, lawful basis, sensitive data, data subject rights, and international data transfers.
- **[Writing a Survey Privacy Policy](./writing-a-privacy-policy.md):** How to draft a clear, plain-language, GDPR-compliant privacy notice for your surveys.

## Useful web-related or technical concepts

- **[What is JSON?](./what-is-json.md):** Why we use the JSON data format for structural exports and localization, instead of tabular formats like CSV.
- **[Understanding CSS Units](./understanding-css-units.md):** An explanation of the different CSS units available for styling tokens and how they affect responsive design and accessibility.
- **[Understanding CSS Variables](./understanding-css-variables.md):** How the survey engine uses CSS custom properties and scaling tokens for dynamic theming and accessibility modes.
