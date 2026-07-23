---
title: Storage and persistence
description: Understand the default Eloquent store and the preference table schema.
---

The default store is `EloquentNotificationPreferenceStore`. It requires a persisted Eloquent model as the notifiable and identifies it with its morph class and primary key.

The migration creates these fields:

- `notifiable_type` and `notifiable_id` identify the recipient.
- `notification_key` and `channel` identify the preference.
- `context_key` stores an empty string for global preferences or a context key such as `team:12`.
- `enabled` stores the explicit boolean value.

The unique index prevents duplicate values for the same recipient, notification, channel, and context. Bind `MutableNotificationPreferenceStore` to another implementation when your application uses a different persistence layer.

::warning
The Eloquent store rejects unsaved models because their identity is not stable enough for preference persistence.
::

