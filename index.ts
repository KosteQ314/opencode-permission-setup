import { Plugin } from "@opencode/plugin";

export default Plugin.define({
  id: "opencode-permissions",

  async setup(ctx) {
    const registration = await ctx.command.transform((editor) => {
      editor.add({
        name: "setup-perms",
        description:
          "Ask about and configure OpenCode permissions (shell, edit, web, execute, git) for the current project",
        execute: async ({ sessionID, prompt, delivery }) => {
          await ctx.session.prompt({
            ...prompt,
            sessionID,
            text: [
              "Set up OpenCode permissions for the current project.",
              "",
              "Ask the user for their preferences on:",
              "1. File edits (allow / ask / deny).",
              "2. Shell commands (allow / ask / deny).",
              "3. Git commands (allow / ask / deny).",
              "4. Execute / Code Mode actions (allow / ask / deny).",
              "5. Web fetches (allow / ask / deny).",
              "",
              "Then write or update the project-level OpenCode configuration file",
              "(.opencode/opencode.json in the current project directory)",
              "with permission rules reflecting those choices, using the format:",
              '{ "action": "<action>", "resource": "<resource>", "effect": "allow" | "deny" | "ask" }',
              "",
              "Only apply project-level permissions; do not modify global configuration.",
              "",
              "Then summarize the choices and which file was changed.",
              "",
              "Submitted prompt:",
              prompt.text,
            ].join("\n"),
            delivery,
          });
        },
      });
    });

    return () => registration.dispose();
  },
});
