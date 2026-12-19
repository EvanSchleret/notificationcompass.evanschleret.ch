---
title: "Storage and caching"
description: "Locate a saved preference, distinguish a global choice from a policy and diagnose stale results."
---

## Inspect the two tables

| Default table | Unique identity | Values |
| --- | --- | --- |
| `notificationcompass_preferences` | `notifiable_type`, `notifiable_id`, `notification_key`, `channel`, `context_key` | `enabled` |
| `notificationcompass_context_preferences` | `context_key`, `notification_key`, `channel` | `enabled`, `mode` |

Global recipient rows use an empty context key. A team row might use `team:42`. Reset removes a row, so an absent row differs from a stored `false`. Plan a data migration before renaming a key, model identity or table. Changing the configuration alone cannot move records.

## Diagnose a stale result

1. Compare `notificationPreference()` with `effectiveNotificationPreference()->source` using the same key, channel and scope.
2. Check [precedence](/docs/concepts/resolution), especially enforced team policies.
3. In local development, set `cache.enabled` to `false` and reload the application. Repeat the read.

The adapter uses the default Laravel store when `cache.store` is null. The TTL defaults to 300 seconds. Use a distinct `cache.prefix` for applications sharing a store. Write through the managers so cache invalidation and change events run. Direct SQL changes bypass them.

## Replace persistence

The contracts under `NotificationCompass\Contracts` separate reads (`NotificationPreferenceStore`) from writes (`MutableNotificationPreferenceStore`) and bulk reads (`InspectableNotificationPreferenceStore`). Bind compatible implementations for each interface your application resolves. Context policies use `NotificationContextPreferenceStore` and `MutableNotificationContextPreferenceStore`.
