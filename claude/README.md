# GridCrew for Claude

Ask Claude to find tasks, summarize progress across a GridCrew board, or catch up on a discussion. When you give it editing access, Claude can also create tasks and subtasks, update fields, and post updates or replies. The included GridCrew skill asks for confirmation before making changes.

## Connect your workspace

1. Open the GridCrew connector in Claude and select **Connect**. For a manual connection, open [Plugins](https://claude.ai/plugins), choose **+ → Add custom connector**, and enter `https://gridcrew.ai/mcp`.
2. Choose OAuth and **Automatic registration (DCR)** if prompted. Sign in with your [GridCrew account](https://gridcrew.ai/) and choose a workspace.
3. Choose **Read only** to look up work, or allow editing to change it. GridCrew checks your board permissions for every action.

## Try these requests

- “List the GridCrew boards I can access and find the one for our launch.”
- “Which open tasks on the launch board are due this week? Group them by owner.”
- “Summarize the latest replies on the website task and highlight unresolved decisions.”
- “Create a subtask called Check mobile layout under Website launch. Show me the change first.”

## Troubleshooting

If a board is missing, check your workspace and board membership. If editing tools are missing, check your access level. A team administrator may need to enable the connector. If Claude reports an existing connection, use it instead of adding a duplicate. You can review or revoke access in [GridCrew connections](https://gridcrew.ai/oauth/connections) and reconnect when a session expires.

## Privacy and support

The plugin sends tool inputs to GridCrew to fulfill your requests. Results may include names, task details, and discussion text. Changes are saved in the selected workspace. Posting an update or reply can notify people watching the item. The plugin has no separate data store.

[Privacy policy](https://gridcrew.ai/privacy) · [Terms](https://gridcrew.ai/terms) · [Documentation](https://gridcrew.ai/api#mcp) · [Support](https://gridcrew.ai/support)
