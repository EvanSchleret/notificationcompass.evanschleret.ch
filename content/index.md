---
seo:
  title: NotificationCompass Wiki
  description: Context-aware notification preferences for Laravel applications.
---

::u-page-hero{class="relative overflow-hidden dark:bg-gradient-to-b from-neutral-900 to-neutral-950"}
---
orientation: horizontal
---
#top
  ::div{class="pointer-events-none absolute inset-x-0 top-0 h-[34rem] overflow-hidden hero-stars-fade"}
  :stars-bg{color="#00DC82" star-count="420" class="opacity-85"}
  :hero-background{class="opacity-75"}
  <div class="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/8 to-transparent"></div>
  ::

#title
Control notifications with [NotificationCompass]{.text-primary}.

#description
Give users clear notification preferences across channels and business contexts while keeping Laravel's native notification system intact.

#links
  :::u-button
  ---
  to: /docs/getting-started/installation
  size: xl
  trailing-icon: i-lucide-arrow-right
  ---
  Start in 5 minutes
  :::

  :::u-button
  ---
  to: https://github.com/EvanSchleret/notificationcompass
  size: xl
  color: neutral
  variant: outline
  icon: i-lucide-github
  target: _blank
  ---
  View on GitHub
  :::

#default
  :notification-compass-hero
::

::u-page-section{class="dark:bg-neutral-950"}
#title
One preference engine for every notification
#description
Define notification types once, resolve the effective preference deterministically, and let the notification event decide whether delivery continues.

#features
  :::u-page-feature
  ---
  icon: i-lucide-sliders-horizontal
  ---
  #title
  Global and contextual preferences
  #description
  Store a user's choice globally or for a context such as an organization, project, or team.
  :::
  :::u-page-feature
  ---
  icon: i-lucide-shield-check
  ---
  #title
  Mandatory and opt-in rules
  #description
  Keep security notifications enabled or make optional notifications disabled until the user opts in.
  :::
  :::u-page-feature
  ---
  icon: i-lucide-route
  ---
  #title
  Laravel-native delivery gate
  #description
  NotificationCompass listens to NotificationSending and leaves unknown notifications untouched.
  :::
  :::u-page-feature
  ---
  icon: i-lucide-database
  ---
  #title
  Eloquent persistence
  #description
  Persist preferences with a small indexed table and replace the store when your application needs another backend.
  :::
::

::u-page-section{class="dark:bg-neutral-950"}
#title
AI-ready docs with MCP Toolkit
#description
Connect an MCP-compatible assistant to discover and read NotificationCompass documentation as a source of truth.

#features
  :::u-page-feature
  ---
  icon: i-lucide-search
  ---
  #title
  Discover documentation
  #description
  Use `list-pages` to explore the complete `/docs` surface before selecting the exact page to read.
  :::
  :::u-page-feature
  ---
  icon: i-lucide-file-text
  ---
  #title
  Read exact pages
  #description
  Use `get-page` to retrieve the full Markdown source, examples, and resolution rules for a known path.
  :::
  :::u-page-feature
  ---
  icon: i-lucide-bot
  ---
  #title
  Connect your client
  #description
  Configure Cursor, VS Code, Claude Code, Codex-compatible clients, or any HTTP MCP client.
  :::
::
