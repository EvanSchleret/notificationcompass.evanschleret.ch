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

## Grouped reads and writes in v2.1

With the built-in Eloquent stores, `inspectPreferences()`, `effectivePreferences()` and `toArray()` each fetch global choices in one query. Passing a context includes that scope in the same query and adds one query for policies. Administrator policy inspection uses one query. These counts exclude application authorization and model loading.

Grouped reads use current database rows and bypass the per-channel decision cache. Individual delivery decisions still use that cache. A changed `update()` batch invalidates the recipient cache once after the outer transaction commits and dispatches one change event per changed choice. Until commit, previously cached individual decisions can still reflect the earlier state.

Existing custom stores continue to work through individual reads and writes. They must supply their own atomicity guarantees. To opt into grouped operations, implement these optional contracts under `NotificationCompass\Contracts`.

- `BulkNotificationPreferenceStore::indexed($notifiable, $context)` returns booleans indexed by context key, notification key and channel. Include the empty global key and the requested context when present. Implement `update($notifiable, $changes, $context)` for grouped persistence, invalidation and events.
- `BulkNotificationContextPreferenceStore::indexed($context)` returns `NotificationContextPreference` objects indexed by notification key and channel.

Omit missing values from the maps. Preserve explicit `false` values.
