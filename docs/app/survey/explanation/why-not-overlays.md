---
description: What an accessibility overlay can and cannot do on a survey, why it cannot make an inaccessible form conform, and what to do instead.
---

# Why an Accessibility Overlay Does Not Fix a Survey

::: info
An overlay is a script that changes how a page looks or behaves for the person using it. It can help with presentation. It cannot supply content that was never written, fix a control that was built without semantics, or make a questionnaire understandable.
:::

Many organisations are offered an accessibility overlay as a quick route to compliance: a script or widget that adds a contrast switcher, a font-size control, a reading guide, or a profile menu. These features are not worthless. The problem is the claim made for them — that installing the widget makes the site accessible, and therefore conformant.

## What an overlay can do

- Increase text size and spacing.
- Change contrast or apply a high-contrast theme.
- Add a reading mask or guide.
- Offer a dyslexia-friendly font.
- Provide a keyboard shortcut to skip navigation.

Most of these are presentational adjustments. A survey can offer the same adjustments natively, and should: presentation is one of the few layers a respondent legitimately wants to control.

## What an overlay cannot do

WCAG conformance is a property of the content and the controls, not of a script injected over them.

- **It cannot write question text in plain language.** Understandability is a content decision made by the author.
- **It cannot write alternative text** for an image that has none. It can rewrite an existing `alt` attribute; it cannot know what the image shows.
- **It cannot add sign language or Easy Read** to a question, because those are additional content, produced by people.
- **It cannot fix the semantics of a custom control.** A `<div>` with a click handler is still not a checkbox to a screen reader; an overlay cannot retroactively give it a role, a state and a keyboard model that the author did not build.
- **It cannot repair reading order**, heading structure, or a table used for layout at the source.
- **It cannot make a validation message explain what is wrong** in words the respondent understands.
- **It cannot fix a question that is itself a barrier** — a matrix of forty statements, a required field the respondent cannot answer, a time limit.

The hardest case is a form. A form is a conversation: it asks, validates, branches, and confirms. An overlay sees a rendered page, not the intent behind it. When the logic runs client-side, the overlay's transformations can also break it.

## Conformance is judged on the experience, not the widget

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) applies to the content as delivered to the user. [W3C's guidance on evaluating accessibility](https://www.w3.org/WAI/test-evaluate/) is explicit that automated checking alone cannot establish conformance: a significant proportion of criteria require human judgement, and some require testing with assistive technology.

An overlay vendor's automated scan is an automated check. It does not produce an accessibility conformance report, and it does not transfer the organisation's obligations under the [European Accessibility Act (Directive (EU) 2019/882)](https://eur-lex.europa.eu/eli/dir/2019/882) or [Section 508](https://www.section508.gov/manage/laws-and-policies/).

## The overlay trap on a survey

A survey has a property most websites do not: the respondent has to complete a task, and the data is only valid if they understood the question. An overlay that rewrites the page can:

- change the visible label while the accessible name stays the original;
- reorder content visually while the reading order stays as authored;
- leave a validation error announced in technical language;
- apply a "read aloud" that reads the page, not the question and its options in order;
- conflict with the respondent's own assistive technology settings, which they already know how to use.

For someone who uses a screen reader daily, a second, unknown layer between them and the form is often worse than the page as built.

## What to do instead

1. **Fix the source.** Real headings, labels, names and states on controls; logical reading order; error messages that say what to do. This is the work an overlay promises to skip.
2. **Offer presentation choices natively**, so the respondent can adjust them without a third-party script.
3. **Produce the alternative formats**: plain language, Easy Read, sign language, read aloud.
4. **Test with people who use assistive technology**, not only with a scanner.
5. **Publish a conformance report** and state the known gaps. Buyers increasingly ask for one, and a candid report is more credible than a compliance badge.
6. **Keep the overlay if it adds a useful adjustment** — but describe it as an adjustment, never as the conformance route.

## Related content

- [Accessibility First](./accessibility-first.md): Why accessibility belongs in the data layer.
- [We Have Different Needs](./we-have-different-needs.md): Why one route does not serve every respondent.
- [How to Review a Survey](../how-to/review-a-survey.md): The automated checks the platform runs, and their limits.
- [Choosing a Form Layout for Cognitive Accessibility](./choosing-a-form-layout.md): Layout decisions that an overlay cannot undo.
