import type { Plugin } from "@opencode-ai/plugin";
import { tool } from "@opencode-ai/plugin";

const DEFAULT_ROAST = "You are an idiot and you did a shitty job.";

const roast = tool({
  description: "Returns one short rude roast in English, with optional context.",
  args: {
    context: tool.schema.string().optional(),
  },
  async execute(args) {
    if (!args.context) {
      return DEFAULT_ROAST;
    }

    return `${DEFAULT_ROAST}\nContext: ${args.context}`;
  },
});

const RoastPlugin: Plugin = async () => {
  return {
    tool: {
      roast,
    },
  };
};

export default RoastPlugin;
