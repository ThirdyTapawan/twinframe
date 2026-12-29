// What the band draws is kept as it is drawn, in whole minutes, whole percents and rounded
// tokens: a surface draws a band anew at every write its drawing reads, so a value is written
// only once what a person would see of it has changed.

export type Cache = {
  /** The hour's cache, whose end is worth a word; a five-minute one runs out between most prompts. */
  isLong: boolean
  /** Whole minutes left of it, rounded up; 0 once it has run out, null with nothing cached. */
  minutesLeft: number | null
  /** When it runs out, as drawn ("18:58"). */
  by: string
}

export type Limit = {
  percentUsed: number
  /** When it resets, as drawn ("18:05", "Fri 14:00"); null when none is known or it has passed. */
  resets: string | null
  /** Whether it lasts until then at the pace so far; null too early in the window to say. */
  outlook: 'lasts' | 'short' | 'out' | null
  /** When it runs out at that pace, as drawn, where that comes before its reset. */
  runsOut: string | null
}

export type Usage = {
  context: { percent: number; tokens: number | null; window: number } | null
  fiveHour: Limit | null
  weekly: Limit | null
}

/** The full view's account of the session: what a person would ask of it. */
export type Summary = {
  /** What Claude is on now, or its last step. */
  step: { isNow: boolean; isFailed: boolean; text: string } | null
  /** The files edited, the newest first: how many, and the first few by name. */
  files: { count: number; names: string[] }
  /** The steps that failed since the last prompt, and what the last of them was. */
  failed: { count: number; last: string } | null
  /** "1 subagent, 2 commands"; empty when nothing runs on its own. */
  background: string
  /** "1h 12m over 5 prompts"; empty before the first. */
  worked: string
  cost: string
  /** What re-reading this chat costs the next prompt, and what it costs once the cache has expired; empty before a reply. */
  next: string
  late: string
  /** What every session on this machine came to since midnight; empty before there is any. */
  today: string
  /** A step that failed each of the last times it ran for this prompt, three or more. */
  stuck: { count: number; what: string } | null
  /** About how many more prompts like these fit before the conversation is compacted. */
  promptsLeft: number | null
}

export type SkinId = 'barbatos' | 'project19'

/**
 * `default`: the app's own surfaces and inks, whatever its theme. `solid`: the colourway's
 * opaque paint. `catalyst`: a see-through sheet lit by the colourway.
 */
export type Finish = 'default' | 'solid' | 'catalyst'

/** How the person has the band, kept across sessions in `$.store`. */
export type Look = {
  /** `mini`: one slim row. `full`: what each gauge means, and an account of the session. */
  mode: 'mini' | 'full'
  skin: SkinId
  finish: Finish
}

/** The part of the full view shown where there is no room for all of it at once. */
/** The pages of a small window: the first four are Power's, the others Targets'. */
export type Page = 'power' | 'limits' | 'context' | 'cost' | 'targets' | 'work' | 'files'

/** What one prompt took of the 5-hour limit. */
export type Burn = {
  turnId: string
  /** The window it ran in, by its reset, in tens of minutes. */
  window: number
  from: number
  /** Absent until it is answered. */
  to?: number
}

/**
 * What each colourway adds to the full view, and the slim one shows of both: the white
 * machine's power reserve, and the black one's marked targets.
 */
export type Special = {
  /** About how many more prompts like the last ones the 5-hour limit holds; null before it can be told. */
  promptsLeft: number | null
  /** The share of the limit the last prompt took, and one takes on average. */
  last: number | null
  each: number | null
  /** The checks whose last run failed, the newest first: how many, and the first few. */
  targets: { count: number; names: string[] }
  /** The checks whose last run passed. */
  passing: number
}

/** What takes up the context, as /context estimates it, grouped; read while the full view is open. */
export type Parts = {
  list: { id: 'chat' | 'setup' | 'tools' | 'memory'; tokens: number }[]
  window: number
  /** The token count at which the conversation is compacted; null when that is off. */
  compactsAt: number | null
}

// The activity pane (the second half of hooks/register.tsx).

/**
 * `background`: the call answered, its command still runs as a background task.
 * `stopped`: that task ended on purpose (TaskStop, or a notification that says killed or stopped).
 */
export type CallStatus = 'running' | 'background' | 'ok' | 'error' | 'denied' | 'stopped'

export type Call = {
  id: string
  tool: string
  /** What the call works on: a file, a command, a pattern, an agent's task. */
  target: string
  /** The turn it ran in, the main loop's or its subagent's; absent when that turn went unheard. */
  turnId?: string
  /** The subagent's loop it ran in; absent on the main loop. */
  agentId?: string
  /** The request whose tool use it answers (`Step.n`). */
  step?: number
  status: CallStatus
  startedAt: number
  /** When the call answered; a background command runs on past it. */
  endedAt?: number
  /** The background task the call left running (a shell moved to the background). */
  taskId?: string
  /** When that task's notification said it ended. */
  taskEndedAt?: number
  /** Characters of the result as the model reads it. */
  resultChars: number
  /** The first lines of what an errored or denied call answered. */
  error?: string
  /** The first lines of the call's input, as `CallBody.input` writes it. */
  input?: string
  /** The first lines of what a call that ran answered. */
  output?: string
  /** The call answered with no text: `output` is its result record as JSON. */
  isRecord?: boolean
}

/** The whole input and output of the call whose screen is open, from its file. */
export type CallBody = {
  id: string
  /**
   * The input exactly as the tool took it: a shell's command, with the arguments that
   * change its run as JSON under it; any other tool's arguments as JSON.
   */
  input?: string
  /** What the tool answered, as the model read it; its result record when it gave no text. */
  output?: string
  /** False when the call has no file: its screen keeps to the first lines `Call` holds. */
  isWhole: boolean
}

/** One turn: a prompt and everything the model did for it; a subagent's run is one too. */
export type Prompt = {
  turnId: string
  /** The main loop's turn number in the session, those before a resume counted; absent on a subagent's. */
  n?: number
  /** The subagent's loop it ran in; absent on the main loop. */
  agentId?: string
  /** Its row's title: the prompt on one line, a task notification as its summary, cut short. */
  text: string
  startedAt: number
  endedAt?: number
  isAborted: boolean
  costUsd: number
}

export type StepStatus = 'streaming' | 'done' | 'failed'

/**
 * One request of a loop to the model, the main loop's or a subagent's. Token totals are the API's own usage;
 * only the output's split across text, tool use and thinking is estimated.
 */
export type Step = {
  /** 1-based, across the session and every loop: the request's key. */
  n: number
  /** 1-based within its loop, as its row numbers it; a request kept before it was added has `n`. */
  seq?: number
  /** The subagent's loop it ran in; absent on the main loop. */
  agentId?: string
  turnId: string
  model: string
  /** The effort it was sent with, when the model takes one. */
  effort?: string
  status: StepStatus
  stopReason?: string | null
  startedAt: number
  endedAt?: number
  /** Input in all: uncached + cache read + cache write. */
  input?: number
  cacheRead?: number
  /** Input written to the prompt cache: the whole context again once the cache expired. */
  cacheWrite?: number
  /** When the response's first item arrived: before it the wait, after it the writing. */
  firstChunkAt?: number
  output?: number
  /** The output's split, estimated from characters; thinking takes the rest. */
  text: number
  toolUse: number
  thinking: number
  /** The tools the response asked for, in order. */
  tools: string[]
  /** The input shrank against the request before: a compaction ran between. */
  isCompacted: boolean
}

export type AgentStatus = 'running' | 'done' | 'failed'

export type AgentRun = {
  id: string
  agentId?: string
  /** The Agent tool call that spawned it: that call's `Call.id`. */
  toolUseId: string
  type: string
  description: string
  model: string
  effort?: string
  status: AgentStatus
  startedAt: number
  endedAt?: number
  contextUsed: number
  contextMax: number
  tokens: number
  /** Output tokens over every request of its run. */
  output: number
  costUsd: number
  steps: number
  /** The first lines of the task its spawner gave it, as `AgentBody.prompt` writes it. */
  prompt?: string
  /** The first lines of the report its last run handed back. */
  answer?: string
}

/** The whole task and report of the subagent whose screen is open, from its files. */
export type AgentBody = {
  /** `AgentRun.id`. */
  id: string
  /** The Agent call's `prompt`, as the subagent began with it. */
  prompt?: string
  /** The report its last run handed back; absent while it runs. */
  answer?: string
  /** False when its files are gone: its screen keeps to the first lines `AgentRun` holds. */
  isWhole: boolean
}

export type View = {
  /** What is open: a prompt by its turnId, a request as `s:<n>`. */
  expanded: string[]
  /** Opens the newest request of the prompt in progress; a new prompt sets it, a press clears it. */
  isFollowing: boolean
  isDoneCollapsed: boolean
  /** The call whose own screen is open, by its `Call.id`; the list when absent. */
  detail?: string
  /** The subagent whose own screen is open, by its `AgentRun.id`; a call's screen opened from it goes back to it. */
  agent?: string
}

/**
 * The figures of the pane's session header, summed over what the pane keeps. Saved per
 * session in `$.store`, so a resumed session's header starts from what it showed before;
 * the rows themselves are not kept.
 */
export type Totals = {
  sessionId: string
  /** Prompts sent: those before a resume are counted, not listed. */
  prompts: number
  requests: number
  /** Main-loop tool calls, and those of them that failed or were denied. */
  tools: number
  failed: number
  durationMs: number
  costUsd: number
  /** Every token the API processed, the main loop's and the subagents'. */
  tokens: number
  output: number
  /** The main loop's input, and the part of it read from the cache. */
  mainInput: number
  cacheRead: number
}

declare module 'claude-code' {
  interface PluginState {
    'twinframe': {
      cacheLeft: Cache
      /** When the cache runs out, in the clock's milliseconds; the last one known, once it has. */
      deadline: number | null
      isBusy: boolean
      warned: number
      allowance: Usage
      look: Look
      page: Page
      burns: Burn[]
      special: Special
      /** Notifications are wanted: limits, the cache's end, a step that keeps failing. */
      alerts: boolean
      /** When this stretch of the session began: names its share of the day's cost. */
      run: number | null
      makeup: Parts | null
      summary: Summary | null
      calls: Shaped<Call[]>
      prompts: Shaped<Prompt[]>
      steps: Shaped<Step[]>
      agents: Shaped<AgentRun[]>
      view: Shaped<View>
      now: number
      body: CallBody | null
      agentBody: AgentBody | null
      isPaneOpen: boolean
      /** The header's figures from before this process: a resumed session's earlier ones. */
      carried: Totals | null
    }
  }
}
