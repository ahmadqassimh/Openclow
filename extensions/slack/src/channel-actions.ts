import {
  handleSlackAction,
  type SlackActionContext,
} from "../../../src/agents/tools/slack-actions.js";
import type { ChannelMessageActionAdapter } from "../../../src/channels/plugins/types.js";
import { handleSlackMessageAction } from "../../../src/plugin-sdk/slack-message-actions.js";
import { extractSlackToolSend, listSlackMessageActions } from "./message-actions.js";
import { resolveSlackChannelId } from "./targets.js";

export function createSlackActions(providerId: string): ChannelMessageActionAdapter {
  return {
    listActions: ({ cfg }) => listSlackMessageActions(cfg),
    extractToolSend: ({ args }) => extractSlackToolSend(args),
    handleAction: async (ctx) => {
      return await handleSlackMessageAction({
        providerId,
        ctx,
        normalizeChannelId: resolveSlackChannelId,
        includeReadThreadId: true,
        invoke: async (action, cfg, toolContext) =>
          await handleSlackAction(action, cfg, {
            ...(toolContext as SlackActionContext | undefined),
            mediaLocalRoots: ctx.mediaLocalRoots,
          }),
      });
    },
  };
}
