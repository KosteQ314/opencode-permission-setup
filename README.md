# opencode-permissions

An OpenCode plugin that adds the `/setup-perms` command to configure OpenCode
permissions.

## What it does

Running `/setup-perms` asks OpenCode to set up permissions for the current
project:

1. Asks the user for preferences on file edits (allow / ask / deny), shell
   commands (allow / ask / deny), Git commands (allow / ask / deny), execute /
   Code Mode actions (allow / ask / deny), and web fetches (allow / ask / deny).
2. Then writes or updates the project-level OpenCode configuration file
   (`.opencode/opencode.json` in the current project) with rules matching those
   choices, using the format:
   `{ "action": "<action>", "resource": "<resource>", "effect": "allow" | "deny" | "ask" }`.
3. Only applies project-level permissions; global config is left untouched.

## Install locally

The simplest way is to run the included installer:

```powershell
.\install.ps1
```

It copies the plugin into:

```text
~/.config/opencode/plugins/opencode-permissions/
```

Or, from a project, put this directory under:

```text
.opencode/plugins/opencode-permissions/
```

OpenCode discovers `.ts` and `.js` files plus immediate plugin package
directories automatically.

If you prefer to reference it explicitly, add its absolute path to
`opencode.json(c)`:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    "C:\\Users\\You\\path\\to\\opencode-permissions"
  ]
}
```

## Usage

1. Install the plugin from its repo link, e.g. add `github:<owner>/opencode-permissions` to the `plugins` array in `opencode.json` (or use the installer).
2. Restart OpenCode (or run `opencode service restart`).
3. Run `/setup-perms` in a session.
4. The agent asks the permission questions (through the TUI question flow),
   then writes the project permissions and summarizes the changes.

## Notes

- The command registers a prompt through the plugin's command transform; the
  agent performs the config updates after asking.
- Reload after pulling changes to the plugin source.
