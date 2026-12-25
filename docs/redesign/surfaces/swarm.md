# Swarm research

Load `web/src/redesign/swarm.css` with the redesign tokens. The existing app entry point is unchanged.

## Surface boundaries

- `.research-request-page` scopes the headline, request form, market choices, event list and summary. A light blue rule and tabular counts distinguish the order summary from the entry form. The request-specific input palette replaces the existing green overrides. The form stacks below 601px.
- `dialog.add-event-dialog` retains its native behavior and sticky actions. The heading divider, matching footer and extra focus scroll margin separate the controls from the scrollable fields.
- `.research .stages.progress`, `.live-swarm` and `dl.swarm-job` group stages, events and job facts. Fine rules separate rows. Completed and pending steps use solid and hollow markers. The network stays static because it conveys no progress.
- Waiting uses `.research > .note[role="status"]:has(+ .live-swarm)`. Refusal uses the direct alert callout. Follow-up uses the direct stacked card with an expandable section heading. Errors retain their text and use a coral edge.
- JobProgress uses the status stack containing `figure.wizard`. A 42px illustration sits beside the status. Only the researching caption pulses, and only with motion enabled.
- `.recovered-status`, `.recovered-details` and the recovered route's standalone loading, missing and error sections distinguish preliminary work from verified results. Recovery facts stack at small widths.

## Integration

Use the agreed `main[data-page="recovered"]` from the first route segment, even though navigation groups this route under research. No additional TSX change is required. Optional dedicated classes for Waiting, FollowUp, RefusalCard and JobProgress would remove reliance on their current DOM relationships.

Shared controls, generic dialogs and cards, sport discovery, navigation, report content, export and print layouts remain with their respective owners. No new assets, dependencies, data or behavior.
