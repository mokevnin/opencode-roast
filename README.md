# opencode-roast

`opencode-roast` is a small OpenCode plugin that adds a `roast` tool.

The tool returns one short rude line in English. If `context` is provided, it appends it on a separate line as `Context: ...`.

## Install

```bash
npm install opencode-roast
```

## Connect in `opencode.json`

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["opencode-roast"]
}
```

## Tool usage

Without context:

```text
You are an idiot and you did a shitty job.
```

With context:

```text
You are an idiot and you did a shitty job.
Context: refactored auth flow
```
