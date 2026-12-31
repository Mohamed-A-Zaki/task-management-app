# Component inventory

Use [component tokens](tokens.md#layout-and-component-tokens) and [semantic colors](colors.md). Define any missing token before introducing its use. This inventory does not schedule later features.

Every interactive control covers default, hover, active, focus-visible, disabled, loading and applicable errors. Use disabled-opacity and the disabled cursor. Preserve [keyboard access](accessibility.md) and [localized feedback](rtl-and-i18n.md).

| Component | Behavior |
|---|---|
| Button | Primary, secondary, outline, ghost and destructive variants. Use control-sm, md or lg. One primary action per region. |
| Input, Select, Combobox | Keep the label visible. Associate the error beneath the field with that control. |
| Date picker | Optional time and locale-aware start of week. |
| Dialog, Sheet | Trap focus, support Escape and restore focus. Confirm deletion. |
| Toast | Offer Undo for deletion and moves. |
| Table | Sticky header, virtualization and inline editing. |
| Task row, card | Show status, title, assignees, date and priority. |
| Status badge, Priority flag | Combine icon, label and color. |
| Avatar group | Show avatar-visible entries followed by +N for the remainder. |
| Sidebar tree | Expand and collapse from the keyboard. |
| Command palette | Ctrl/Cmd + K. |
| Empty state | A sentence and one action. |
| Skeleton | Match the content shape during page loading. |
| Board, Gantt, Calendar | Provide keyboard and Move to menu alternatives to dragging. |
| Checkbox, Switch, Radio | Make the associated label clickable. |
| Tabs, Dropdown, Popover, Tooltip | Use shadcn/ui. Keep essential information available outside tooltips. |
| Rich text editor | Toolbar, slash menu and automatic direction per block. |
| Comment, Message | Author, time, content and reactions. Reveal actions on hover and focus. |
| File upload | Support dropping files and a button. Show progress, scan state and retry. |
| Inbox item | Mark unread with a dot and unread-weight. |

## Approved identity application

Follow the [approved screens](../design/README.md). Use identity-control sizing and mobile-input-size, visible labels, localized hints and the day or night landscape. Keep generic authentication failures and neutral recovery receipts independent of account existence in text, color and icons.

Keep email verification distinct from the authenticator challenge. Neither permits workspace navigation. Address correction, resend and pending sign-out belong to email verification. Preserve the challenge for linked Google accounts. Announce progress, validation, retry and access loss separately. Clear protected content when access ends.
