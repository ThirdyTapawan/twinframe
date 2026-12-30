/*! Twinframe 1.3.1, MIT. A built file; see LICENSE for its notices. */
import { atom, read, update } from 'claude-code';
import { ARMOUR, backdrop, bell, chevron, CLEAR, coatOf, dimmed, FINISHES, plated, SHINE, SKIN_IDS, SKINS, SPAN, STRIPE } from './skins.js';
const TTL_SECONDS = { '5m': 5 * 60, '1h': 60 * 60 };
const CACHE_TTL_S = TTL_SECONDS['1h'];
const CACHE_NOTIFY_MINUTES = [10, 5];
const VALUE = 'text';
const MUTED = 'inactive';
const TRACK = 'promptBorder';
const OK = 'success';
const YELLOW = 'warning';
const WARN = 'warning';
const ALERT = 'error';
const pill = { borderStyle: 'round', borderColor: CLEAR, paddingX: 0, paddingY: 0 };
const VALUE_COLOR = { calm: VALUE, warn: WARN, alert: ALERT, idle: MUTED };
const TERMINAL_BAR = 10;
const TERMINAL_PAIRED = 80;
const TERMINAL_ROOMY = 77;
const TERMINAL_TIGHT = 71;
const TERMINAL_SPECIAL = 58;
const TERMINAL_CACHED = 92;
const TERMINAL_BARRED = 120;
const TERMINAL_MARKED = 130;
const GRAPHICAL_WIDE = 73;
const GRAPHICAL_NARROW = 48;
const GRAPHICAL_ROOMY = 88;
const GRAPHICAL_SPREAD = 112;
const GRAPHICAL_NAMED = 56;
const GRAPHICAL_WORDED = 112;
const WHOLE_ROWS = 16;
const NOTICE_ROWS = 15;
const PAGE_ROWS = 8.3;
const NAMES_BELOW_METER = 5;
const TERMINAL_SHORT = { '5h': '5h', week: 'Wk', context: 'Ctx' };
const TERMINAL_PART = { chat: 'Chat', setup: 'Setup', tools: 'Tools', memory: 'Memory' };
const MODES = {
    barbatos: {
        name: 'Reactor',
        job: 'Reactor: your limits, context and cost',
        pages: [
            ['reactor', 'Reactor'],
            ['limits', 'Limits'],
            ['context', 'Context'],
            ['cost', 'Cost'],
        ],
    },
    project19: {
        name: 'Breach',
        job: 'Breach: failing checks, steps and files',
        pages: [
            ['breach', 'Breaches'],
            ['status', 'Status'],
            ['work', 'Work'],
            ['files', 'Files'],
        ],
    },
};
const FINISH_NAME = { default: 'Default', solid: 'Solid', catalyst: 'Catalyst' };
const FINISH_HINT = {
    default: "Claude's own colours",
    solid: 'Solid colour',
    catalyst: 'See-through, lit from behind',
};
const CARD_GAP_ACROSS = 1;
const CARD_GAP_DOWN = 0.6;
const MINI_LIGHT = 64;
const FULL_LIGHT = 620;
const CARD_LIGHT = 240;
const METER_HEIGHT = 0.3;
const GLOW_DOWN = 0.15;
const GLOW_ACROSS = 0.35;
const FILES_SHOWN = 5;
const NARROW_CHARS = " .,:;·'|ijlI!`";
const SLIM_CHARS = '()[]{}ftrJ\\/"-*_s?';
const WIDE_CHARS = 'mwMW@%&…—';
const uiCell = (ch) => {
    if (ch === '\uFE0F')
        return 0;
    if (NARROW_CHARS.includes(ch))
        return 0.42;
    if (SLIM_CHARS.includes(ch))
        return 0.58;
    if (WIDE_CHARS.includes(ch))
        return 1.26;
    return 0.86;
};
const uiCells = (text) => [...text].reduce((n, ch) => n + uiCell(ch), 0);
const DIGIT_CELLS = 0.86;
const PANE_DIGITS_PER_CELL = 1.3;
const BUTTON_PAD_DIGITS = 2;
const pad = (n) => String(n).padStart(2, '0');
const wholePercent = (n) => Math.max(0, Math.min(100, Math.round(n)));
const usedTone = (used) => (used >= 90 ? 'alert' : used >= 75 ? 'warn' : 'calm');
const usedLevel = (used) => VALUE_COLOR[usedTone(used)];
const BAR_ON = '■';
const BAR_OFF = '·';
const textBar = (percent) => {
    const filled = Math.round((wholePercent(percent) / 100) * TERMINAL_BAR);
    return { filled: BAR_ON.repeat(filled), empty: BAR_OFF.repeat(TERMINAL_BAR - filled) };
};
const fmtUntil = (ms) => {
    const minutes = Math.max(1, Math.ceil(ms / 60_000));
    const days = Math.floor(minutes / 1440);
    const hours = Math.floor((minutes % 1440) / 60);
    if (days > 0)
        return hours ? `${days}d ${hours}h` : `${days}d`;
    if (hours > 0)
        return minutes % 60 ? `${hours}h ${minutes % 60}m` : `${hours}h`;
    return `${minutes}m`;
};
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const fmtWhen = (ms, at) => {
    const day = dayOf(ms) === dayOf(at) ? '' : `${DAYS[new Date(ms).getDay()]} `;
    return `${day}${fmtSentAt(ms)}`;
};
const rough = (n) => {
    const step = n >= 100_000 ? 10_000 : n >= 10_000 ? 1000 : 100;
    return Math.round(n / step) * step;
};
const plural = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
const cacheTone = ({ isLong, minutesLeft }) => {
    if (minutesLeft === null)
        return 'idle';
    if (!isLong)
        return minutesLeft === 0 ? 'idle' : 'calm';
    return minutesLeft === 0 ? 'warn' : minutesLeft <= 10 ? 'alert' : minutesLeft <= 20 ? 'warn' : 'calm';
};
const cacheGauge = (c, tokens) => {
    const base = { key: 'cache', label: 'Cache', shortLabel: 'Cache', tone: cacheTone(c) };
    const again = tokens === null ? 'the whole chat' : `${fmtCount(tokens)} tokens`;
    if (c.minutesLeft === null)
        return { ...base, value: '—', fact: 'Starts with the', outcome: 'first reply', percent: 0 };
    if (c.minutesLeft === 0)
        return { ...base, value: 'Expired', fact: 'Your next message', outcome: `re-reads ${again}`, percent: 0 };
    return {
        ...base,
        value: `${c.minutesLeft} min`,
        unit: 'left',
        fact: `Reply by ${c.by}, or it`,
        outcome: `re-reads ${again}`,
        percent: wholePercent((c.minutesLeft / (c.isLong ? 60 : 5)) * 100),
    };
};
const roomOf = (context, p) => context?.tokens == null ? null : Math.max(0, (p?.compactsAt ?? context.window) - context.tokens);
const contextGauge = (context, p, promptsLeft) => {
    const base = { key: 'context', label: 'Context', shortLabel: 'Context' };
    if (!context)
        return { ...base, value: '—', fact: 'No reply yet', outcome: '', percent: 0, tone: 'idle' };
    const room = roomOf(context, p);
    const tone = usedTone(context.percent);
    return {
        ...base,
        value: `${context.percent}%`,
        unit: 'full',
        fact: room === null ? '' : `Room for ${fmtCount(rough(room))} tokens`,
        outcome: tone !== 'calm'
            ? 'Run /compact soon'
            : promptsLeft === null
                ? 'Plenty of room'
                : promptsLeft >= 100
                    ? 'or 100+ more prompts'
                    : `or about ${plural(promptsLeft, 'prompt')}`,
        isLoud: tone !== 'calm',
        percent: context.percent,
        tone,
    };
};
const limitGauge = (key, label, shortLabel, limit) => {
    const base = { key, label, shortLabel };
    if (!limit)
        return { ...base, value: '—', fact: 'No reading yet', outcome: '', percent: 0, tone: 'idle' };
    const { percentUsed: percent, resets, outlook, runsOut } = limit;
    return {
        ...base,
        value: `${percent}%`,
        unit: 'used',
        fact: resets ? `Resets ${resets}` : percent === 0 ? 'Not started' : '',
        outcome: outlook === 'out'
            ? 'Used up until then'
            : outlook === 'short'
                ? `Runs out ~${runsOut}`
                : outlook === 'lasts'
                    ? 'Lasts at this pace'
                    : resets
                        ? 'Just started'
                        : '',
        isLoud: outlook === 'out' || outlook === 'short',
        percent,
        tone: usedTone(percent),
    };
};
const gaugesOf = (c, u, p, sum) => [
    limitGauge('5h', '5-hour limit', '5-hour', u.fiveHour),
    limitGauge('week', 'Weekly limit', 'Week', u.weekly),
    contextGauge(u.context, p, sum?.promptsLeft ?? null),
    cacheGauge(c, u.context?.tokens ?? null),
];
const factLine = (g) => [g.fact, g.outcome].filter(Boolean).join(g.key === 'cache' || (g.key === 'context' && g.outcome.startsWith('or ')) ? ' ' : ' · ');
const factOf = (key, label, text, none, tone = 'calm') => ({
    key,
    label,
    text: text || none,
    tone: text ? tone : 'idle',
});
const costFactsOf = (sum) => [
    factOf('next', 'Next prompt', sum?.next ?? '', 'Shows after a reply'),
    factOf('late', 'Late reply', sum?.late ?? '', 'Shows after a reply'),
    factOf('chat', 'This chat', sum?.cost ?? '', 'Nothing yet'),
    factOf('today', 'Today', sum?.today ?? '', 'Nothing yet'),
    factOf('worked', 'Time', sum?.worked ?? '', 'Not started'),
];
const workFactsOf = (sum) => {
    const { step = null, failed = null, background = '', worked = '' } = sum ?? {};
    return [
        factOf('step', step?.isNow ? 'Doing now' : 'Last step', step ? `${step.text}${step.isFailed ? ' (failed)' : ''}` : '', 'Nothing yet', step?.isFailed ? 'warn' : 'calm'),
        factOf('failed', 'Last failure', failed?.last ?? '', 'None since your last message', 'warn'),
        factOf('background', 'Background', background && `${background} running`, 'Nothing running'),
        factOf('worked', 'Time', worked, 'Not started'),
    ];
};
const slicesOf = (p, context) => {
    if (!p)
        return [];
    const full = p.compactsAt ?? p.window;
    const share = (tokens) => (full > 0 ? (tokens / full) * 100 : 0);
    const left = roomOf(context, p) ?? Math.max(0, full - p.list.reduce((n, x) => n + x.tokens, 0));
    return [...p.list.map(x => ({ ...x, share: share(x.tokens) })), { id: 'free', tokens: rough(left), share: share(left) }];
};
const HEAVY = 0.1;
const tipOf = (p) => {
    if (!p)
        return '';
    const heavy = (id) => (p.list.find(x => x.id === id)?.tokens ?? 0) >= p.window * HEAVY;
    if (heavy('tools'))
        return "Turn off tools you don't use.";
    if (heavy('memory'))
        return 'Remove unused memory and skills.';
    return p.compactsAt === null ? 'Auto-compact is off: use /compact.' : `Shortens itself at ${fmtCount(p.compactsAt)} tokens.`;
};
const leftText = (n) => (n === null ? '—' : n >= 100 ? '100+' : `≈${n}`);
const leftTone = (n) => (n === null ? 'idle' : n <= 3 ? 'alert' : n <= 10 ? 'warn' : 'calm');
const shareText = (n) => (n < 1 ? 'under 1%' : `${Math.round(n)}%`);
const REREAD_MIN = 50_000;
const noticeOf = (c, u, isWorking, stuck) => {
    const limits = [['5-hour limit', u.fiveHour], ['Weekly limit', u.weekly]];
    for (const [name, l] of limits) {
        if (l?.outlook === 'out')
            return { tone: 'alert', title: `${name} used up`, hint: l.resets ? `You can go on from ${l.resets}` : 'You can go on once it resets' };
    }
    if (isWorking && stuck) {
        return { tone: 'warn', title: `Same step failed ${stuck.count} times`, hint: 'Claude may be stuck. Press Esc and give it a hint' };
    }
    for (const [name, l] of limits) {
        if (l?.outlook === 'short') {
            return {
                tone: l.percentUsed >= 90 ? 'alert' : 'warn',
                title: `${name} runs out about ${l.runsOut}`,
                hint: `Resets ${l.resets}. A lighter model lasts longer`,
            };
        }
        if (l && l.percentUsed >= 90)
            return { tone: 'alert', title: `${name} is ${l.percentUsed}% used`, hint: l.resets ? `It resets ${l.resets}` : 'Keep the next prompts small' };
    }
    if (u.context && usedTone(u.context.percent) !== 'calm') {
        return {
            tone: usedTone(u.context.percent),
            title: `Context is ${u.context.percent}% full`,
            hint: 'Shorten it, or /clear to restart',
            canCompact: true,
        };
    }
    const tokens = u.context?.tokens ?? 0;
    if (!isWorking && c.isLong && tokens >= REREAD_MIN) {
        if (c.minutesLeft === 0)
            return { tone: 'warn', title: 'Cache expired', hint: 'New topic? Run /clear first, to skip re-reading this chat' };
        if (c.minutesLeft !== null && c.minutesLeft <= 10) {
            return { tone: 'alert', title: `Cache runs out in ${c.minutesLeft} min`, hint: `Reply by ${c.by} to save re-reading ${fmtCount(tokens)} tokens` };
        }
    }
    if (!u.context && !u.fiveHour)
        return { tone: 'calm', title: 'Ready', hint: 'Your figures show after the first reply' };
    return { tone: 'calm', title: 'All good', hint: 'Limits, context and cache are fine' };
};
const checksText = (n) => `${n} check${n === 1 ? '' : 's'}`;
const huntOf = (base, isStuck, { targets: { count }, passing }) => {
    if (base.tone === 'alert' || isStuck)
        return base;
    if (count > 0)
        return { tone: 'alert', title: `${checksText(count)} failing`, hint: 'Fix writes the prompt for you to send' };
    return passing > 0
        ? { tone: 'calm', title: 'No open breaches', hint: `${checksText(passing)} passing` }
        : { tone: 'calm', title: 'No breaches yet', hint: 'Failed tests and builds are listed here' };
};
const partsIn = (size, list) => {
    const whole = list.reduce((sum, x) => sum + x.n, 0);
    const cut = list.map(x => (x.n > 0 ? Math.max(1, Math.round((x.n / whole) * size)) : 0));
    const spare = size - cut.reduce((sum, x) => sum + x, 0);
    return whole === 0 ? cut : cut.map((x, i) => (i === cut.indexOf(Math.max(...cut)) ? x + spare : x));
};
const FILE_BLOCKS = 12;
const signalsOf = (sum, { targets, passing = 0 }) => {
    const [failed, done] = [sum?.failed?.count ?? 0, sum?.done ?? 0];
    const edited = sum?.files.count ?? 0;
    const isNow = sum?.step?.isNow ?? false;
    return [
        {
            key: 'checks',
            label: 'Checks',
            value: String(targets.count),
            unit: 'failing',
            tone: targets.count > 0 ? 'alert' : passing > 0 ? 'calm' : 'idle',
            fact: passing > 0 ? `${passing} passing` : 'None passed yet',
            meter: [
                { n: passing, tone: 'calm' },
                { n: targets.count, tone: 'alert' },
            ],
        },
        {
            key: 'steps',
            label: 'Failed steps',
            value: String(failed),
            unit: '',
            tone: failed > 0 ? 'warn' : done > 0 ? 'calm' : 'idle',
            fact: done > 0 ? `Of ${done} for this prompt` : 'None run yet',
            meter: [
                { n: Math.max(0, done - failed), tone: 'calm' },
                { n: failed, tone: 'warn' },
            ],
        },
        {
            key: 'edits',
            label: 'Files edited',
            value: String(edited),
            unit: '',
            tone: edited > 0 ? 'calm' : 'idle',
            fact: 'In this session',
            meter: [{ n: Math.min(edited, FILE_BLOCKS), tone: 'calm' }],
            isCounted: true,
        },
        {
            key: 'claude',
            label: 'Claude',
            value: isNow ? 'Working' : 'Waiting',
            unit: '',
            tone: isNow ? 'calm' : 'idle',
            fact: sum?.background || 'Nothing in the background',
            meter: [{ n: isNow ? 1 : 0, tone: 'calm' }],
        },
    ];
};
const cache = atom({ plugin: 'twinframe', key: 'cacheLeft' }, { isLong: true, minutesLeft: null, by: '' });
const deadline = atom({ plugin: 'twinframe', key: 'deadline' }, null);
const isBusy = atom({ plugin: 'twinframe', key: 'isBusy' }, false);
const warned = atom({ plugin: 'twinframe', key: 'warned' }, 0);
const usage = atom({ plugin: 'twinframe', key: 'allowance' }, {
    context: null,
    fiveHour: null,
    weekly: null,
});
const isPaneOpen = atom({ plugin: 'twinframe', key: 'isPaneOpen' }, false);
const FIRST_LOOK = { mode: 'mini', skin: 'barbatos', finish: 'default' };
const look = atom({ plugin: 'twinframe', key: 'look' }, FIRST_LOOK);
const alerts = atom({ plugin: 'twinframe', key: 'alerts' }, true);
const page = atom({ plugin: 'twinframe', key: 'page' }, 'usage');
const NO_SPECIAL = { promptsLeft: null, last: null, each: null, targets: { count: 0, names: [] }, passing: 0 };
const special = atom({ plugin: 'twinframe', key: 'special' }, NO_SPECIAL);
const burns = atom({ plugin: 'twinframe', key: 'burns' }, []);
const parts = atom({ plugin: 'twinframe', key: 'makeup' }, null);
const summary = atom({ plugin: 'twinframe', key: 'summary' }, null);
const isSame = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const LOOK_KEY = 'look';
const ALERTS_KEY = 'alerts';
const finishOf = (x) => (x === 'glass' ? 'catalyst' : (FINISHES.find(f => f === x) ?? 'solid'));
const lookOf = (x) => {
    const l = x;
    if (typeof l !== 'object' || l === null || (l.mode !== 'mini' && l.mode !== 'full'))
        return null;
    const skin = SKIN_IDS.find(id => id === l.skin);
    return skin ? { mode: l.mode, skin, finish: finishOf(l.finish) } : null;
};
const setLook = async ($, change) => {
    const was = await read($, look);
    const next = { ...FIRST_LOOK, ...was, finish: finishOf(was.finish), ...change };
    if (change.mode === 'full')
        await readFull($);
    await update($, look, () => next);
    try {
        await $.store.set(LOOK_KEY, next);
    }
    catch {
    }
};
const loadLook = async ($) => {
    try {
        const saved = lookOf(await $.store.get(LOOK_KEY));
        if (saved)
            await update($, look, () => saved);
        if ((await $.store.get(ALERTS_KEY)) === false)
            await update($, alerts, () => false);
    }
    catch {
    }
};
const setAlerts = async ($, isOn) => {
    await update($, alerts, () => isOn);
    $.ui.toast(isOn ? 'Alerts on: limits, the cache, and steps that keep failing.' : 'Alerts off.');
    try {
        await $.store.set(ALERTS_KEY, isOn);
    }
    catch {
    }
};
const LOOK_WORDS = {
    full: { mode: 'full' },
    mini: { mode: 'mini' },
    barbatos: { skin: 'barbatos' },
    project19: { skin: 'project19' },
    ash: { skin: 'project19' },
    reactor: { skin: 'barbatos' },
    breach: { skin: 'project19' },
    default: { finish: 'default' },
    solid: { finish: 'solid' },
    catalyst: { finish: 'catalyst' },
    power: { skin: 'barbatos' },
    targets: { skin: 'project19' },
    glass: { finish: 'catalyst' },
};
const PART_OF = {
    messages: 'chat',
    mcp_tools: 'tools',
    mcp_instructions: 'tools',
    memory_files: 'memory',
    skills: 'memory',
    custom_agents: 'memory',
};
const PART_ORDER = ['chat', 'setup', 'tools', 'memory'];
const PART_NAME = {
    chat: 'This chat',
    setup: "Claude's own setup",
    tools: 'Connected tools',
    memory: 'Memory and skills',
    free: 'Room left',
};
const partsOf = (b) => {
    const sums = new Map();
    for (const c of b.categories) {
        if (c.kind === 'free' || c.kind === 'buffer' || c.kind === 'deferred' || c.isDeferred || c.id === 'free_space')
            continue;
        const id = (c.id && PART_OF[c.id]) || 'setup';
        sums.set(id, (sums.get(id) ?? 0) + c.tokens);
    }
    return {
        list: PART_ORDER.map(id => ({ id, tokens: rough(sums.get(id) ?? 0) })).filter(p => p.tokens > 0),
        window: b.rawMaxTokens,
        compactsAt: b.isAutoCompactEnabled ? (b.autoCompactThreshold ?? null) : null,
    };
};
const SUMMARY_EVERY_S = 3;
const WINDOW_MS = { five_hour: 5 * 3_600_000, seven_day: 7 * 86_400_000 };
const PACE_MIN_SHARE = 0.1;
const GUESS_MS = { five_hour: 10 * 60_000, seven_day: 3_600_000 };
const limitOf = (limits, kind, at) => {
    const l = limits.find(x => x.kind === kind);
    if (!l)
        return null;
    const percentUsed = wholePercent(l.percentUsed);
    const outlook = percentUsed >= 100 ? 'out' : null;
    const resetAt = l.resetsAt === undefined ? NaN : Date.parse(l.resetsAt);
    if (Number.isNaN(resetAt))
        return { percentUsed, resets: null, outlook, runsOut: null };
    if (resetAt <= at)
        return { percentUsed: 0, resets: null, outlook: null, runsOut: null };
    const resets = fmtWhen(resetAt, at);
    const span = WINDOW_MS[kind] ?? resetAt - at;
    const gone = 1 - (resetAt - at) / span;
    if (outlook || gone < PACE_MIN_SHARE || l.percentUsed <= 0)
        return { percentUsed, resets, outlook, runsOut: null };
    const endsAt = at + (gone * span * (100 - l.percentUsed)) / l.percentUsed;
    if (endsAt >= resetAt)
        return { percentUsed, resets, outlook: 'lasts', runsOut: null };
    const guess = GUESS_MS[kind] ?? 60_000;
    return { percentUsed, resets, outlook: 'short', runsOut: fmtWhen(Math.min(resetAt, Math.ceil(endsAt / guess) * guess), at) };
};
async function projectName($) {
    return (await $.session.cwd()).split(/[\\/]/).filter(Boolean).pop() ?? 'session';
}
async function notify($, text) {
    const sent = await $.tool
        .call({ tool: 'PushNotification', message: text, status: 'proactive' })
        .catch(() => null);
    const isDelivered = sent !== null &&
        sent.deny === undefined &&
        sent.isError !== true &&
        (sent.result.pushSent === true || sent.result.localSent === true);
    if (!isDelivered)
        $.ui.toast(text, { timeoutMs: 30000 });
}
const LIMIT_LEVELS = [90, 75];
const RESET_NEWS_MS = 60 * 60_000;
const LIMIT_NAME = { five_hour: '5-hour limit', seven_day: 'weekly limit' };
const ALERT_PREFIX = 'alert:';
const ALERT_KEPT_MS = 8 * 86_400_000;
const told = new Set();
async function claims($, key) {
    if (told.has(key))
        return false;
    told.add(key);
    try {
        return (await $.store.set(key, true, { ifVersion: 0 })).isSet;
    }
    catch {
        return true;
    }
}
async function alertLimits($, limits, at) {
    for (const l of limits) {
        const name = LIMIT_NAME[l.kind];
        const resetAt = l.resetsAt === undefined ? NaN : Date.parse(l.resetsAt);
        if (!name || Number.isNaN(resetAt))
            continue;
        const key = `${ALERT_PREFIX}${Math.round(resetAt / 600_000)}:${l.kind}`;
        if (resetAt <= at) {
            if (l.percentUsed >= LIMIT_LEVELS[0] && at - resetAt < RESET_NEWS_MS && (await claims($, `${key}:reset`))) {
                await notify($, `Your ${name} has reset. You can carry on.`);
            }
            continue;
        }
        const reached = LIMIT_LEVELS.filter(level => l.percentUsed >= level);
        if (reached.length === 0)
            continue;
        let isNews = false;
        for (const [i, level] of reached.entries())
            isNews = (await claims($, `${key}:${level}`)) && i === 0 ? true : isNews;
        if (!isNews)
            continue;
        const read_ = limitOf(limits, l.kind, at);
        const pace = read_?.outlook === 'short' ? ` At this pace it runs out about ${read_.runsOut}.` : '';
        await notify($, `Your ${name} is ${wholePercent(l.percentUsed)}% used and resets ${fmtWhen(resetAt, at)}.${pace}`);
    }
}
async function pruneAlerts($) {
    try {
        const oldest = ((await $.clock.now()) - ALERT_KEPT_MS) / 600_000;
        for (const key of await $.store.keys()) {
            if (key.startsWith(ALERT_PREFIX) && !(Number(key.split(':')[1]) >= oldest))
                await $.store.delete(key);
        }
    }
    catch {
    }
}
let stuckTold = '';
async function alertStuck($) {
    const latest = (await read($, prompts)).findLast(p => p.agentId === undefined);
    if (!latest || latest.endedAt !== undefined)
        return;
    const stuck = stuckOf(await read($, calls), latest.startedAt);
    const key = `${latest.turnId}:${stuck?.what}`;
    if (!stuck || stuckTold === key)
        return;
    stuckTold = key;
    await notify($, `${await projectName($)}: Claude may be stuck. The same step has failed ${stuck.count} times.`);
}
const registerCommands = async ($) => {
    const commands = [
        {
            name: 'frame',
            description: 'Show or hide the activity pane, copy a recap of the session, or set the band and its alerts',
            argumentHint: '[barbatos|ash|full|mini|default|solid|catalyst|recap|alerts on|alerts off|clear]',
            immediate: true,
        },
        { name: 'twinframe', description: '`demo <minutes>` previews the prompt cache expiry notification' },
    ];
    for (const command of commands) {
        try {
            await $.command.register(command);
        }
        catch (err) {
            $.ui.log(String(err));
        }
    }
};
export const register = (on, options) => {
    registerActivity(on, options);
    let demoUntil = null;
    let seconds = 0;
    on('session.start', async ($, e, next) => {
        const result = await next(e);
        await loadLook($);
        await startActivity($);
        await pruneAlerts($);
        $.clock.every(1000, async () => {
            const { context, rateLimits, promptCache } = await $.session.usage();
            const now = await $.clock.now();
            const nextUsage = {
                context: context.percent === undefined
                    ? null
                    : {
                        percent: wholePercent(context.percent),
                        tokens: context.tokens === undefined ? null : rough(context.tokens),
                        window: context.window,
                    },
                fiveHour: limitOf(rateLimits, 'five_hour', now),
                weekly: limitOf(rateLimits, 'seven_day', now),
            };
            if (!isSame(nextUsage, await read($, usage)))
                await update($, usage, () => nextUsage);
            const isAlerting = await read($, alerts);
            if (isAlerting)
                await alertLimits($, rateLimits, now);
            if (seconds++ % SUMMARY_EVERY_S === 0) {
                if ((await read($, look)).mode === 'full')
                    await readFull($);
                await readSpecial($);
                if (isAlerting)
                    await alertStuck($);
            }
            const known = await read($, deadline);
            const ttlSeconds = demoUntil !== null || !promptCache ? CACHE_TTL_S : TTL_SECONDS[promptCache.ttl];
            const lapsed = promptCache && known !== null && known <= now ? known : null;
            const expiresAt = demoUntil ?? promptCache?.expiresAt ?? lapsed;
            if (expiresAt !== known)
                await update($, deadline, () => expiresAt);
            const left = expiresAt === null ? 0 : Math.max(0, Math.floor((expiresAt - now) / 1000));
            const nextCache = {
                isLong: ttlSeconds === CACHE_TTL_S,
                minutesLeft: expiresAt === null ? null : Math.ceil(left / 60),
                by: expiresAt === null ? '' : fmtSentAt(expiresAt),
            };
            if (!isSame(nextCache, await read($, cache)))
                await update($, cache, () => nextCache);
            if (ttlSeconds !== CACHE_TTL_S || !isAlerting)
                return;
            const due = CACHE_NOTIFY_MINUTES.filter(m => left > 0 && left <= m * 60);
            if (due.length === 0 || (await read($, isBusy)))
                return;
            const minutes = Math.min(...due);
            const last = await read($, warned);
            if (last !== 0 && last <= minutes)
                return;
            await update($, warned, () => minutes);
            await notify($, `${await projectName($)}: the prompt cache expires in ${Math.ceil(left / 60)} min`);
        });
        await registerCommands($);
        return result;
    });
    on('command.run', { command: 'twinframe' }, async ($, e) => {
        const demo = e.args.trim().match(/^demo\s+(\d+(?:\.\d+)?)$/);
        if (!demo)
            return { text: 'Usage: /twinframe demo <minutes>, e.g. /twinframe demo 10.5' };
        demoUntil = (await $.clock.now()) + Math.round(Number(demo[1]) * 60) * 1000;
        await update($, warned, () => 0);
        return { text: `Cache demo: ${demo[1]} min left; the next answer resets it.` };
    });
    on('turn.start', async ($, e, next) => {
        if (e.agentId === undefined) {
            await update($, isBusy, () => true);
        }
        await activityTurnStart($, e);
        return next(e);
    });
    on('turn.step', async function* ($, e, next) {
        const step = await activityStepStart($, e);
        const stream = next(e);
        let startedAt = null;
        try {
            for await (const chunk of stream) {
                if (startedAt === null) {
                    startedAt = await $.clock.now();
                }
                yield chunk;
            }
        }
        catch (err) {
            await activityStepEnd($, e, step, null, startedAt);
            throw err;
        }
        const result = await stream.result;
        await activityStepEnd($, e, step, result, startedAt);
        return result;
    });
    on('turn.complete', async ($, e, next) => {
        const result = await next(e);
        if (e.agentId === undefined) {
            demoUntil = null;
            await update($, isBusy, () => false);
            await update($, warned, () => 0);
        }
        await activityTurnComplete($, e);
        return result;
    });
    on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
        if (e.props.hasSurvey)
            return next(e);
        const { mode, skin: skinId, finish: chosen } = await read($, look);
        const skin = SKINS[skinId];
        const finish = finishOf(chosen);
        const coat = coatOf(finish, skin, e.surface);
        const isFull = mode === 'full';
        const isWorn = finish !== 'default';
        const isReactor = skinId === 'barbatos';
        const isAlerting = isFull ? await read($, alerts) : true;
        const isOpen = await read($, isPaneOpen);
        const [c, u] = [await read($, cache), await read($, usage)];
        const made = isFull ? await read($, parts) : null;
        const sum = isFull ? await read($, summary) : null;
        const added = await read($, special);
        const picked = isFull ? await read($, page) : null;
        const isSmall = e.surface === 'terminal' || e.props.bodyColumns < GRAPHICAL_ROOMY || e.props.scroll.bodyRows < WHOLE_ROWS;
        const isPair = isSmall && e.props.bodyColumns >= GRAPHICAL_WIDE;
        const pages = MODES[skinId].pages.filter(([id]) => !isPair || (id !== 'cost' && id !== 'work'));
        const shown = pages.some(([id]) => id === picked) ? picked : pages[0]?.[0];
        const passing = added.passing ?? 0;
        const gauges = gaugesOf(c, u, made, sum);
        const base = noticeOf(c, u, e.props.isWorking, sum?.stuck ?? null);
        const notice = isReactor ? base : huntOf(base, e.props.isWorking && (sum?.stuck ?? null) !== null, added);
        const slices = slicesOf(made, u.context);
        const signals = signalsOf(sum, added);
        const columns = e.props.bodyColumns;
        const rows = e.props.scroll.bodyRows;
        const other = SKIN_IDS.find(id => id !== skinId) ?? skinId;
        const where = { isFullscreen: e.viewport?.isFullscreen ?? false, columns: e.viewport?.columns ?? 80 };
        const onPane = async () => {
            const toggled = await togglePane($, where);
            if (!toggled.isShown && isOpen === false)
                $.ui.toast(toggled.text);
        };
        const onMode = () => setLook($, { mode: isFull ? 'mini' : 'full' });
        const onSkin = (id) => () => setLook($, { skin: id });
        const onOpen = (id) => () => setLook($, { mode: 'full', skin: id });
        const onFinish = (to) => () => setLook($, { finish: to });
        const nextFinish = FINISHES[(FINISHES.indexOf(finish) + 1) % FINISHES.length] ?? finish;
        const onAlerts = () => setAlerts($, !isAlerting);
        const onRecap = async () => {
            const { isCopied } = await copyRecap($, e.surface);
            $.ui.toast(isCopied ? 'Recap copied. Paste it into a new chat, a pull request or your notes.' : 'Could not copy from here. Type /frame recap to see it.');
        };
        const write = async (ask) => {
            const { text } = await $.prompt.read();
            const { isFilled } = await $.prompt.fill({ text: text.trim() ? `\n\n${ask}` : ask, mode: text.trim() ? 'append' : 'replace' });
            $.ui.toast(isFilled ? 'Written in the prompt box. Send it when you are ready.' : 'Could not write in the prompt box.');
        };
        const onFix = () => write(`These checks are still failing. Find the cause and fix it:\n${added.targets.names.map(name => `- \`${name}\``).join('\n')}\n`);
        const onCheck = () => write("Run this project's tests, type checks and linter, and list what fails. Don't change any files yet.\n");
        const canCompactHere = !notice.canCompact && (u.context?.tokens ?? 0) > 0;
        const onCompact = async () => {
            $.ui.toast(e.props.isWorking ? 'Compacting as soon as Claude finishes.' : 'Compacting this chat.');
            void $.command.run({ command: 'compact' }).catch(() => $.ui.toast('Could not compact from here. Type /compact instead.'));
        };
        if (e.surface === 'terminal') {
            const { Box, Text, Button } = $.ui.resolve(e);
            const { paint } = coat;
            const lit = isReactor ? paint.ink : { ...paint.ink, calm: skin.mark };
            const press = (key, label, onPress) => (h(Button, { key: key, plain: true, onPress: onPress }, isReactor ? (h(Text, { color: paint.text }, `[${label}]`)) : (h(Text, { color: paint.text },
                h(Text, { color: "warning" }, "["),
                label,
                h(Text, { color: "warning" }, "]")))));
            const name = columns >= TERMINAL_CACHED ? ` ${MODES[skinId].name}` : '';
            const tag = (h(Box, { key: "tag", flexShrink: 0 }, isReactor ? (h(Text, { bold: true, color: isWorn ? skin.tag.color : paint.text }, `${skin.tag.text}${name}`)) : (h(Text, { bold: true, color: skin.tag.color },
                skin.tag.text.slice(0, 1),
                h(Text, { color: skin.mark }, skin.tag.text.slice(1, -1)),
                `${skin.tag.text.slice(-1)}${name}`,
                name && skin.stripe ? ` ${skin.stripe.crimson}` : '',
                name && skin.stripe ? h(Text, { color: "warning" }, skin.stripe.yellow) : null))));
            const bar = (g, cells) => {
                const filled = Math.round((g.percent / 100) * cells);
                return [
                    h(Text, { key: "on", color: paint.fill[g.tone] }, BAR_ON.repeat(filled)),
                    h(Text, { key: "off", color: paint.track }, BAR_OFF.repeat(cells - filled)),
                ];
            };
            const isRoomy = columns >= TERMINAL_ROOMY;
            const isTight = columns < TERMINAL_TIGHT;
            const figures = (list) => {
                const hasBars = columns >= TERMINAL_BARRED;
                const figure = (key, label, value, tone, meter) => (h(Text, { key: key, wrap: "truncate-end" },
                    h(Text, { color: paint.muted }, `${label} `),
                    h(Text, { bold: true, color: lit[tone] }, value),
                    meter));
                return list.map(g => figure(g.key, isTight ? (TERMINAL_SHORT[g.key] ?? g.shortLabel) : g.shortLabel, g.value, g.tone, hasBars ? [' ', ...bar(g, 6)] : null));
            };
            const open = (id, value, tone) => (h(Button, { key: `open:${id}`, plain: true, onPress: onOpen(id) },
                h(Text, null,
                    h(Text, { color: paint.muted }, `[${columns >= TERMINAL_MARKED ? `${SKINS[id].tag.text} ` : ''}${MODES[id].name} `),
                    h(Text, { bold: true, color: paint.ink[tone] }, value),
                    h(Text, { color: paint.muted }, "]"))));
            if (!isFull) {
                return (h(Box, { flexDirection: "row", paddingX: 1, columnGap: isRoomy ? 2 : 1 },
                    figures(columns >= TERMINAL_SPECIAL && columns < TERMINAL_CACHED ? gauges.slice(0, 3) : gauges),
                    columns >= TERMINAL_SPECIAL ? open('barbatos', leftText(added.promptsLeft), leftTone(added.promptsLeft)) : null,
                    columns >= TERMINAL_SPECIAL ? open('project19', String(added.targets.count), added.targets.count > 0 ? 'alert' : 'idle') : null,
                    h(Box, { flexGrow: 1 }),
                    press('mode', isTight ? '+' : 'More', onMode)));
            }
            const line = (key, label, text, tone = 'calm', ink = paint.ink) => (h(Text, { key: key, wrap: "truncate-end" },
                h(Text, { color: paint.muted }, `${label.padEnd(12)}  `),
                h(Text, { color: ink[tone] }, text)));
            const isPaired = columns >= TERMINAL_PAIRED;
            const split = (s) => {
                if (!s || !isPaired)
                    return [];
                const cells = partsIn(TERMINAL_BAR, s.meter);
                const isEmpty = cells.every(n => n === 0);
                return [
                    ...s.meter.map((x, i) => (h(Text, { key: x.tone, color: paint.fill[x.tone] }, BAR_ON.repeat(cells[i] ?? 0)))),
                    h(Text, { key: "off", color: paint.track }, isEmpty ? BAR_OFF.repeat(TERMINAL_BAR) : ''),
                    '  ',
                ];
            };
            const taken = slices.filter(p => p.id !== 'free');
            const files = sum?.files ?? { count: 0, names: [] };
            const named = files.names.slice(0, 3);
            const between = isReactor
                ? [
                    line('special', 'Reactor', `${added.promptsLeft === null ? 'Shows after a few prompts' : `${leftText(added.promptsLeft)} prompts left before the 5-hour limit`}${added.last === null ? '' : ` · last one used ${shareText(added.last)}`}`, leftTone(added.promptsLeft)),
                    ...(taken.length > 0 ? [line('parts', 'Filled by', taken.map(p => `${TERMINAL_PART[p.id]} ${fmtCount(p.tokens)}`).join(' · '))] : []),
                    ...costFactsOf(sum).map(f => line(f.key, f.label, f.text, f.tone)),
                ]
                : [
                    line('special', 'Checks', [
                        ...split(signals[0]),
                        added.targets.count > 0
                            ? [`${added.targets.count} failing: ${added.targets.names.join(', ')}`, passing > 0 ? h(Text, { key: "passing", color: lit.calm }, ` · ${passing} passing`) : '']
                            : passing > 0
                                ? `${passing} passing, nothing failing`
                                : 'Nothing is failing',
                    ], added.targets.count > 0 ? 'alert' : passing > 0 ? 'calm' : 'idle', lit),
                    line('steps', 'Steps', [...split(signals[1]), (sum?.done ?? 0) > 0 ? `${sum?.failed?.count ?? 0} of ${sum?.done} failed for this prompt` : 'None run yet'], signals[1]?.tone, lit),
                    ...workFactsOf(sum).map(f => line(f.key, f.label, f.text, f.tone)),
                    line('files', 'Files edited', files.count > 0 ? `${files.count}: ${named.join(', ')}${files.count > named.length ? ` and ${files.count - named.length} more` : ''}` : 'None yet', files.count > 0 ? 'calm' : 'idle'),
                ];
            const own = isReactor
                ? [...(canCompactHere || notice.canCompact ? [['compact', 'Compact', onCompact]] : [])]
                : [
                    ...(notice.canCompact ? [['compact', 'Compact', onCompact]] : []),
                    added.targets.count > 0 ? ['fix', 'Fix', onFix] : ['check', 'Run checks', onCheck],
                    ['recap', 'Recap', onRecap],
                ];
            const controls = [
                ...own,
                [`skin:${other}`, `${MODES[other].name} mode`, onSkin(other)],
                ['detail', isOpen ? 'Hide activity' : 'Activity', onPane],
                ['alerts', isAlerting ? 'Alerts on' : 'Alerts off', onAlerts],
                ...(isReactor ? [['finish:next', isWorn ? 'Default look' : 'Add colour', onFinish(isWorn ? 'default' : 'catalyst')]] : []),
            ];
            const rowsOf = (list) => {
                let [n, cells] = [1, 0];
                for (const [, label] of list) {
                    if (cells > 0 && cells + label.length + 2 > columns - 2)
                        [n, cells] = [n + 1, 0];
                    cells += label.length + 3;
                }
                return n;
            };
            const roomBeside = () => (rows > 0 ? rows : Infinity) - 1 - rowsOf(controls);
            while (roomBeside() < (isReactor ? 2 : 1) && rowsOf(controls) > 1 && controls.length > own.length + 2)
                controls.pop();
            const room = roomBeside();
            const isStacked = room >= gauges.length;
            const over = !isReactor ? 0 : isStacked ? gauges.length : 1;
            return (h(Box, { flexDirection: "column", paddingX: 1 },
                h(Box, { key: "head", flexDirection: "row", columnGap: columns >= TERMINAL_CACHED ? 2 : 1 },
                    tag,
                    h(Box, { flexGrow: 1, flexShrink: 1, minWidth: 0 },
                        h(Text, { wrap: "truncate-end" },
                            h(Text, { bold: true, color: paint.ink[notice.tone] }, notice.title),
                            h(Text, { color: paint.muted }, ` · ${notice.hint}`))),
                    press('mode', 'Less', onMode)),
                !isReactor ? null : isStacked ? (gauges.map(g => (h(Text, { key: g.key, wrap: "truncate-end" },
                    h(Text, { color: paint.muted }, `${g.label.padEnd(12)}  `),
                    bar(g, TERMINAL_BAR),
                    h(Text, { bold: true, color: paint.ink[g.tone] }, `  ${`${g.value}${g.unit ? ` ${g.unit}` : ''}`.padEnd(12)}`),
                    isPaired && g.fact ? h(Text, { color: paint.muted }, `  ${factLine(g).replace(/ tokens$/, '')}`) : null)))) : (h(Box, { key: "figures", flexDirection: "row", columnGap: isRoomy ? 2 : 1 }, figures(gauges))),
                between.slice(0, Math.max(0, room - over)),
                h(Box, { key: "controls", flexDirection: "row", flexWrap: "wrap", columnGap: 1 }, controls.map(([key, label, onPress]) => press(key, label, onPress)))));
        }
        const { Box, Text, Button, Svg } = $.ui.resolve(e);
        const isDesktop = e.surface === 'desktop';
        const { paint } = coat;
        const isLit = isDesktop && finish === 'catalyst';
        const face = isDesktop && !isReactor ? plated(paint) : paint;
        const onHead = { text: paint.headText, hover: paint.headHover, lit: paint.headLit, litEdge: paint.headLitEdge };
        const onSheet = { text: paint.text, hover: paint.hover, lit: paint.hover, litEdge: CLEAR };
        const control = (key, name, shown, isOn, face, ground, onPress) => isDesktop ? (h(Button, { key: key, plain: true, label: name, onPress: onPress },
            h(Box, { key: `${key}:face`, flexDirection: "row", alignItems: "center", justifyContent: "center", columnGap: 0.6, paddingX: "xs", paddingY: 0.3, borderStyle: "round", borderColor: isOn ? ground.litEdge : CLEAR, backgroundColor: isOn ? ground.lit : CLEAR, hover: { backgroundColor: ground.hover } }, face))) : (h(Button, { key: key, plain: true, label: shown, onPress: onPress }));
        const word = (text, ground) => (h(Text, { size: "caption", weight: "medium", color: ground.text, wrap: "truncate-end" }, text));
        const emblemOf = (id, size, isBright = id === skinId) => (h(Svg, { key: `${id}:emblem`, source: isBright ? SKINS[id].emblem : dimmed(SKINS[id].emblem), alt: isBright ? MODES[id].name : '', width: size, height: size }));
        const arrow = (color) => h(Svg, { source: chevron(isFull, color), alt: "", width: 14, height: 14 });
        const meter = (g, height) => (h(Box, { ...pill, height: height, backgroundColor: paint.track, overflow: "hidden" },
            h(Box, { height: height, width: `${g.percent}%`, backgroundColor: paint.fill[g.tone] })));
        const shares = (list, fill, track) => (h(Box, { ...pill, flexDirection: "row", height: METER_HEIGHT, flexShrink: 0, columnGap: 0.25, backgroundColor: track, overflow: "hidden" }, partsIn(100, list).map((width, i) => {
            const tone = list[i]?.tone ?? 'idle';
            return width === 0 ? null : h(Box, { key: tone, height: METER_HEIGHT, flexGrow: width, flexShrink: 1, width: 0, backgroundColor: fill[tone] });
        })));
        const tube = (list) => {
            const lit = partsIn(100, list).flatMap((width, i) => (width === 0 ? [] : [{ width, tone: list[i]?.tone ?? 'idle' }]));
            const [first, last] = [lit[0]?.tone ?? 'idle', lit[lit.length - 1]?.tone ?? 'idle'];
            const row = (height, colors) => lit.map(({ width, tone }) => h(Box, { key: tone, height: height, flexGrow: width, flexShrink: 1, width: 0, backgroundColor: colors[tone] }));
            const tall = METER_HEIGHT + 2 * GLOW_DOWN;
            return (h(Box, { key: "meter", flexDirection: "column", flexShrink: 0 },
                isDesktop ? (h(Box, { key: "glow", ...pill, position: "absolute", top: -GLOW_DOWN, left: -GLOW_ACROSS, right: -GLOW_ACROSS, height: tall, flexDirection: "row", overflow: "hidden" },
                    h(Box, { key: "start", height: tall, width: GLOW_ACROSS, flexShrink: 0, backgroundColor: ARMOUR.glow[first] }),
                    h(Box, { key: "shares", flexDirection: "row", flexGrow: 1, flexShrink: 1, minWidth: 0 }, row(tall, ARMOUR.glow)),
                    h(Box, { key: "end", height: tall, width: GLOW_ACROSS, flexShrink: 0, backgroundColor: ARMOUR.glow[last] }))) : null,
                h(Box, { key: "bar", ...pill, flexDirection: "row", height: METER_HEIGHT, flexShrink: 0, columnGap: 0.25, backgroundColor: isDesktop && first !== 'idle' ? CLEAR : ARMOUR.track, overflow: "hidden" },
                    isDesktop ? h(Box, { key: "over", position: "absolute", top: 0, left: 0, width: 0, height: 0 }) : null,
                    row(METER_HEIGHT, ARMOUR.fill))));
        };
        const blocks = (n) => (h(Box, { key: "meter", flexDirection: "row", height: METER_HEIGHT, flexShrink: 0, columnGap: 1.1 }, Array.from({ length: Math.max(1, n) }, (_, i) => (h(Box, { key: `block:${i}`, height: METER_HEIGHT, width: 1.6, flexShrink: 1 },
            isDesktop && n > 0 ? (h(Box, { key: "glow", ...pill, position: "absolute", top: -GLOW_DOWN, left: -GLOW_ACROSS, right: -GLOW_ACROSS, height: METER_HEIGHT + 2 * GLOW_DOWN, backgroundColor: ARMOUR.glow.calm })) : null,
            h(Box, { key: "bar", ...pill, height: METER_HEIGHT, flexGrow: 1, backgroundColor: n > 0 ? ARMOUR.fill.calm : ARMOUR.track }, isDesktop ? h(Box, { key: "over", position: "absolute", top: 0, left: 0, width: 0, height: 0 }) : null))))));
        const stripe = isDesktop ? (h(Box, { key: "stripe", position: "absolute", top: 0, left: 1.6 },
            h(Svg, { source: STRIPE, alt: "", width: 72, height: 5 }))) : null;
        const sheet = (height, content) => (h(Box, { flexDirection: "column", borderStyle: "round", borderColor: paint.edge, backgroundColor: paint.sheet, paddingX: 0, paddingY: 0, overflow: "hidden" },
            isLit ? (h(Box, { key: "light", position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" },
                h(Svg, { source: backdrop(skin, height), alt: "", width: SPAN, height: height }))) : null,
            h(Box, { key: "sheet", flexDirection: "column" },
                isLit ? h(Box, { key: "shine", position: "absolute", top: 0, left: 0, right: 0, height: 0.05, backgroundColor: SHINE }) : null,
                content)));
        const isWide = columns >= GRAPHICAL_WIDE;
        const isNarrow = columns < GRAPHICAL_NARROW;
        if (!isFull) {
            const isInline = columns >= GRAPHICAL_ROOMY;
            const chip = (id, value, unit, tone) => {
                const face = [
                    emblemOf(id, isNarrow ? 16 : 22, true),
                    h(Text, { key: "figure", size: isInline ? 'footnote' : 'caption', weight: "semibold", tabular: true, color: paint.ink[tone] },
                        value,
                        unit && columns >= GRAPHICAL_WORDED ? h(Text, { size: "caption", weight: "regular", color: paint.muted }, ` ${unit}`) : null),
                ];
                return isDesktop ? (h(Button, { key: `open:${id}`, plain: true, label: `Open ${MODES[id].job}`, onPress: onOpen(id) },
                    h(Box, { key: `open:${id}:face`, flexDirection: "row", alignItems: "center", columnGap: 0.5, paddingX: isNarrow ? 0.2 : 'xs', paddingY: isInline ? 0.3 : 0, borderStyle: "round", borderColor: CLEAR, backgroundColor: CLEAR, hover: { backgroundColor: paint.hover } }, face))) : (h(Box, { key: `open:${id}`, flexDirection: "row", alignItems: "center", columnGap: 0.5 }, face));
            };
            return sheet(MINI_LIGHT, h(Box, { flexDirection: "row", alignItems: "stretch" },
                isReactor ? null : stripe,
                h(Box, { key: "gauges", flexDirection: "row", flexGrow: 1, flexShrink: 1, minWidth: 0, alignItems: "center", columnGap: columns >= GRAPHICAL_WORDED ? 3 : isNarrow ? 0.75 : 2, paddingX: isNarrow ? 'xs' : 'md', paddingY: 0.6 }, gauges.map(g => (h(Box, { key: g.key, flexDirection: "column", flexGrow: 1, flexShrink: 1, ...(columns >= GRAPHICAL_WORDED ? { width: '25%' } : {}), minWidth: 0, rowGap: 0.2 },
                    h(Box, { flexDirection: isInline ? 'row' : 'column', alignItems: isInline ? 'center' : 'stretch', justifyContent: "space-between", columnGap: 1 },
                        h(Text, { size: "caption", color: paint.muted, wrap: "truncate-end" }, g.shortLabel),
                        h(Text, { size: "footnote", weight: "semibold", tabular: true, color: paint.ink[g.tone], wrap: "truncate-end" },
                            g.value,
                            g.unit && columns >= GRAPHICAL_WORDED ? h(Text, { size: "caption", weight: "regular", color: paint.muted }, ` ${g.unit}`) : null)),
                    meter(g, 0.2))))),
                h(Box, { key: "special", flexDirection: isInline ? 'row' : 'column', alignItems: isInline ? 'center' : 'flex-start', justifyContent: "center", flexShrink: 0, columnGap: 0.5, rowGap: 0 },
                    chip('barbatos', leftText(added.promptsLeft), added.promptsLeft === null ? '' : 'prompts', leftTone(added.promptsLeft)),
                    chip('project19', String(added.targets.count), 'failing', added.targets.count > 0 ? 'alert' : 'idle')),
                h(Box, { key: "more", flexDirection: "row", alignItems: "center", flexShrink: 0, paddingX: isNarrow ? 0.1 : 0.5 }, control('mode', 'Show details', 'Details', false, isInline ? [word('Details', onSheet), arrow(paint.icon)] : arrow(paint.icon), onSheet, onMode))));
        }
        const group = (key, controls) => (h(Box, { key: key, flexDirection: "row", alignItems: "center", flexShrink: 0, columnGap: 0.25, paddingX: 0.25, paddingY: 0.2, borderStyle: "round", borderColor: paint.headEdge, backgroundColor: paint.headGroup }, controls));
        const isRoomy = columns >= GRAPHICAL_ROOMY;
        const isWhole = isRoomy && rows >= WHOLE_ROWS;
        const isSpelled = isRoomy ? columns >= GRAPHICAL_SPREAD : isWide;
        const said = (h(Box, { key: "notice", flexDirection: "row", alignItems: "center", columnGap: 1, flexGrow: 1, flexShrink: 1, minWidth: 0 },
            h(Box, { width: 1.1, height: 0.4, flexShrink: 0, ...pill, backgroundColor: coat.lamp[notice.tone] }),
            h(Box, { flexDirection: "column", flexShrink: 1, minWidth: 0 },
                h(Text, { weight: "semibold", color: paint.headText, wrap: "truncate-end" }, notice.title),
                h(Text, { size: "caption", color: paint.headMuted, wrap: "truncate-end" }, notice.hint)),
            notice.canCompact ? h(Box, { flexShrink: 0 }, control('compact', 'Shorten this chat now', 'Compact', true, word('Compact', onHead), onHead, onCompact)) : null));
        const head = (h(Box, { key: "head", flexDirection: "column", flexShrink: 0, backgroundColor: paint.head, paddingX: isNarrow ? 'xs' : 'md', paddingY: 0.5, rowGap: 0.4 },
            h(Box, { flexDirection: "row", alignItems: "center", columnGap: isNarrow ? 0.75 : 1.5 },
                isDesktop ? (group('skins', SKIN_IDS.map(id => control(`skin:${id}`, MODES[id].job, '', id === skinId, [emblemOf(id, isNarrow ? 20 : 24), columns < GRAPHICAL_NAMED ? null : word(MODES[id].name, onHead)], onHead, onSkin(id))))) : (h(Svg, { key: "emblem", source: skin.emblem, alt: MODES[skinId].name, width: 24, height: 24 })),
                isRoomy ? said : h(Box, { key: "space", flexGrow: 1 }),
                isDesktop
                    ? group('finish', !isSpelled
                        ? control('finish:next', `Look: ${FINISH_NAME[finish]}. Switch to ${FINISH_NAME[nextFinish]}`, FINISH_NAME[finish], true, word(FINISH_NAME[finish], onHead), onHead, onFinish(nextFinish))
                        : FINISHES.map(f => control(`finish:${f}`, FINISH_HINT[f], FINISH_NAME[f], f === finish, word(FINISH_NAME[f], onHead), onHead, onFinish(f))))
                    : null,
                group('controls', [
                    isDesktop ? null : control('finish:next', '', isWorn ? 'Default look' : 'Add colour', false, null, onHead, onFinish(isWorn ? 'default' : 'catalyst')),
                    isDesktop ? null : control(`skin:${other}`, MODES[other].job, `${MODES[other].name} mode`, false, null, onHead, onSkin(other)),
                    control('detail', isOpen ? 'Hide activity pane' : 'Show activity pane', isOpen && !isNarrow ? 'Hide pane' : 'Activity', isOpen, word(isOpen && !isNarrow ? 'Hide pane' : 'Activity', onHead), onHead, onPane),
                    control('alerts', isAlerting ? 'Alerts are on: limits, cache and stuck steps' : 'Alerts are off', isAlerting ? 'Alerts on' : 'Alerts off', false, h(Svg, { source: bell(isAlerting, paint.headIcon), alt: "", width: 14, height: 14 }), onHead, onAlerts),
                    control('mode', 'Minimize', 'Minimize', false, isSpelled ? [word('Minimize', onHead), arrow(paint.headIcon)] : arrow(paint.headIcon), onHead, onMode),
                ])),
            isRoomy || rows < NOTICE_ROWS ? null : said));
        const card = { borderStyle: 'round', borderColor: face.cardEdge, backgroundColor: face.card, paddingX: isNarrow ? 'xs' : 'md', paddingY: 0.5, overflow: 'hidden' };
        const tile = (g) => (h(Box, { key: g.key, ...card, flexDirection: "column", justifyContent: "space-between", flexGrow: 1, flexShrink: 1, width: "25%", minWidth: 0, rowGap: 0.3 },
            h(Box, { flexDirection: "row", alignItems: "center", justifyContent: "space-between", columnGap: 1 },
                h(Text, { size: "caption", color: paint.muted, wrap: "truncate-end" }, isNarrow ? g.shortLabel : g.label),
                h(Box, { flexShrink: 0 },
                    h(Text, { size: "heading", weight: "semibold", tabular: true, color: paint.ink[g.tone] },
                        g.value,
                        g.unit ? h(Text, { size: "caption", weight: "regular", color: paint.muted }, ` ${g.unit}`) : null))),
            meter(g, METER_HEIGHT),
            h(Box, { flexDirection: "column" },
                h(Text, { size: "caption", color: paint.muted, tabular: true, wrap: "truncate-end" }, g.fact || ' '),
                h(Text, { size: "caption", color: g.isLoud ? paint.ink[g.tone === 'alert' ? 'alert' : 'warn'] : paint.muted, tabular: true, wrap: "truncate-end" }, g.outcome || ' '))));
        const row = (key, list) => (h(Box, { key: key, flexDirection: "row", flexGrow: 1, columnGap: CARD_GAP_ACROSS }, list.map(tile)));
        const title = (text) => (h(Text, { size: "footnote", weight: "semibold", color: face.text, wrap: "truncate-end" }, text));
        const aside = (key, name, shown, onPress) => isDesktop ? (h(Button, { key: key, plain: true, label: name, onPress: onPress },
            h(Box, { key: `${key}:face`, borderStyle: "round", borderColor: CLEAR, backgroundColor: CLEAR, hover: { backgroundColor: face.hover }, paddingX: "xs", paddingY: 0 },
                h(Text, { size: "caption", weight: "medium", color: face.muted }, shown)))) : (h(Button, { key: key, plain: true, label: shown, onPress: onPress }));
        const note = (key, text, tone) => (h(Text, { key: key, size: "caption", color: tone ? face.ink[tone] : face.muted, tabular: true, wrap: "truncate-end" }, text || ' '));
        const titled = (text, button) => (h(Box, { key: "title", flexDirection: "row", alignItems: "center", columnGap: 1 },
            h(Box, { flexGrow: 1, flexShrink: 1, minWidth: 0 }, title(text)),
            button));
        const list = (facts) => (h(Box, { key: "facts", flexDirection: "column", rowGap: 0.15 }, facts.map(f => (h(Box, { key: f.key, flexDirection: "row", columnGap: 1 },
            h(Box, { width: isWhole || isPair ? 9 : isNarrow ? 11 : 13, flexShrink: 0 },
                h(Text, { size: "caption", color: face.muted, wrap: "truncate-end" }, f.label)),
            h(Box, { flexGrow: 1, flexShrink: 1, minWidth: 0 },
                h(Text, { size: "caption", weight: "medium", tabular: true, color: face.ink[f.tone], wrap: "truncate-end" }, f.text)))))));
        const panel = (key, whole, part, content) => (h(Box, { key: key, ...card, flexDirection: "column", rowGap: 0.4, width: isWhole ? whole : isPair ? part : '100%', flexGrow: 1, flexShrink: 1, minWidth: 0 }, content));
        const taken = slices.filter(p => p.id !== 'free');
        const makeup = panel('parts', '32%', '100%', [
            titled('In the context', canCompactHere ? aside('compact', 'Shorten this chat now', 'Compact', onCompact) : null),
            h(Box, { key: "bar", ...pill, flexDirection: "row", height: 0.4, flexShrink: 0, columnGap: 0.2, backgroundColor: paint.track, overflow: "hidden" }, taken.map(p => p.id === 'free' ? null : (h(Box, { key: p.id, height: 0.4, flexShrink: 0, width: `${Math.max(1, Math.round(p.share))}%`, backgroundColor: coat.parts[p.id] })))),
            h(Box, { key: "list", flexDirection: "column", rowGap: 0.15 }, taken.map(p => p.id === 'free' ? null : (h(Box, { key: p.id, flexDirection: "row", alignItems: "center", columnGap: 0.9 },
                h(Box, { width: 1, height: 0.4, flexShrink: 0, ...pill, backgroundColor: coat.parts[p.id] }),
                h(Box, { flexGrow: 1, flexShrink: 1, minWidth: 0 },
                    h(Text, { size: "caption", color: paint.muted, wrap: "truncate-end" }, PART_NAME[p.id])),
                h(Text, { size: "caption", weight: "medium", tabular: true, color: paint.text }, fmtCount(p.tokens)))))),
            note('tip', tipOf(made) || 'Shows after the first reply'),
        ]);
        const tone = leftTone(added.promptsLeft);
        const reactor = panel('special', '26%', '38%', [
            titled('Reactor charge', null),
            h(Text, { key: "left", size: "heading", weight: "semibold", tabular: true, color: paint.ink[tone], wrap: "truncate-end" },
                added.promptsLeft === null ? 'Measuring' : leftText(added.promptsLeft),
                added.promptsLeft === null ? null : h(Text, { size: "caption", weight: "regular", color: paint.muted }, ' prompts left')),
            h(Box, { key: "meter", flexDirection: "column", flexShrink: 0 }, meter({ percent: u.fiveHour ? 100 - u.fiveHour.percentUsed : 0, tone }, METER_HEIGHT)),
            h(Box, { key: "notes", flexDirection: "column" },
                note('until', added.promptsLeft === null ? 'Shows after a few prompts' : 'before your 5-hour limit'),
                note('last', added.last === null ? '' : `Last one used ${shareText(added.last)}`),
                note('each', added.each === null ? '' : `About ${shareText(added.each)} each`),
                tone === 'warn' || tone === 'alert' ? note('tip', 'A lighter model lasts longer', 'warn') : null),
        ]);
        const isMetered = !isWhole && added.targets.count + passing > 0;
        const names = added.targets.names.slice(0, isMetered && added.targets.count > NAMES_BELOW_METER ? NAMES_BELOW_METER - 1 : undefined);
        const more = added.targets.count - names.length;
        const breach = panel('special', '36%', '50%', [
            titled('Open breaches', added.targets.count > 0
                ? aside('fix', 'Write a prompt that asks Claude to fix these', 'Fix', onFix)
                : aside('check', 'Write a prompt that asks Claude to run every check', 'Run checks', onCheck)),
            isMetered && signals[0] ? (isDesktop ? tube(signals[0].meter) : h(Box, { key: "meter", flexDirection: "column", flexShrink: 0 }, shares(signals[0].meter, face.fill, face.track))) : null,
            added.targets.count === 0 ? (h(Box, { key: "none", flexDirection: "column" },
                note('clear', passing > 0 ? `Nothing is failing, ${passing} passing` : 'Nothing is failing', 'calm'),
                h(Text, { size: "caption", color: face.muted, wrap: "wrap" }, "Failed tests, builds and checks stay here until they pass."))) : (h(Box, { key: "marked", flexDirection: "column", rowGap: 0.15 },
                names.map(name => (h(Box, { key: name, flexDirection: "row", alignItems: "center", columnGap: 0.9 },
                    h(Box, { width: 1, height: 0.4, flexShrink: 0, ...pill, backgroundColor: face.fill.alert }),
                    h(Box, { flexGrow: 1, flexShrink: 1, minWidth: 0 }, note(name, name, 'calm'))))),
                more > 0 ? note('more', `and ${more} more`) : null)),
        ]);
        const spending = panel('cost', '42%', '62%', [titled('What it costs', null), list(costFactsOf(sum))]);
        const work = panel('work', '36%', '50%', [titled("Claude's work", aside('recap', 'Copy a recap of this session', 'Copy recap', onRecap)), list(workFactsOf(sum))]);
        const edited = sum?.files ?? { count: 0, names: [] };
        const isLong = edited.count > FILES_SHOWN;
        const listed = edited.names.slice(0, isLong ? FILES_SHOWN - 1 : FILES_SHOWN);
        const files = panel('files', '28%', '100%', [
            titled('Latest edits', null),
            h(Box, { key: "names", flexDirection: "column", rowGap: 0.15 },
                listed.map(name => note(name, name, 'calm')),
                isLong ? note('more', `and ${edited.count - listed.length} more`) : null,
                edited.count === 0 ? note('none', 'None yet') : null),
        ]);
        const signal = (s) => (h(Box, { key: s.key, ...card, borderColor: ARMOUR.edge, backgroundColor: ARMOUR.ground, flexDirection: "column", justifyContent: "space-between", flexGrow: 1, flexShrink: 1, width: "25%", minWidth: 0, rowGap: 0.4 },
            stripe,
            h(Box, { flexDirection: "row", alignItems: "center", justifyContent: "space-between", columnGap: 1 },
                h(Text, { size: "caption", color: ARMOUR.label, wrap: "truncate-end" }, s.label),
                h(Box, { flexShrink: 0 },
                    h(Text, { size: "heading", weight: "semibold", tabular: true, color: ARMOUR.ink[s.tone] },
                        s.value,
                        s.unit ? h(Text, { size: "caption", weight: "regular", color: ARMOUR.label }, ` ${s.unit}`) : null))),
            s.isCounted ? blocks(s.meter[0]?.n ?? 0) : tube(s.meter),
            h(Text, { size: "caption", color: ARMOUR.label, tabular: true, wrap: "truncate-end" }, s.fact)));
        const signalRow = (key, list) => (h(Box, { key: key, flexDirection: "row", flexGrow: 1, columnGap: CARD_GAP_ACROSS }, list.map(signal)));
        const fourOf = (rowOf, list) => isRoomy ? (rowOf('all', list)) : (h(Box, { key: "all", flexDirection: "column", flexGrow: 1, rowGap: CARD_GAP_DOWN },
            rowOf('first', list.slice(0, 2)),
            rowOf('second', list.slice(2))));
        const gaugeCards = fourOf(row, gauges);
        const lit = fourOf(signalRow, signals);
        const tabs = (h(Box, { key: "tabs", flexDirection: "row", flexShrink: 0, columnGap: 0.5 }, pages.map(([id, name]) => control(`page:${id}`, `Show ${name.toLowerCase()}`, name, id === shown, word(name, onSheet), onSheet, async () => {
            await update($, page, () => id);
        }))));
        return sheet(FULL_LIGHT, h(Box, { flexDirection: "column" },
            head,
            h(Box, { key: "body", flexDirection: "column", paddingX: isNarrow ? 'xs' : 'md', paddingTop: isLit && isWhole ? 0.1 : isWhole ? 0.7 : 0.4, paddingBottom: 0.7, rowGap: isWhole ? CARD_GAP_DOWN : 0.4 },
                !isWhole ? tabs : isReactor ? gaugeCards : lit,
                isWhole ? (h(Box, { key: "lower", flexDirection: "row", columnGap: CARD_GAP_ACROSS }, isReactor ? [reactor, slices.length > 0 ? makeup : null, spending] : [breach, work, files])) : (h(Box, { key: "page", flexDirection: "row", height: PAGE_ROWS, flexShrink: 0, columnGap: CARD_GAP_ACROSS }, {
                    reactor: isPair ? [reactor, spending] : reactor,
                    limits: gaugeCards,
                    context: makeup,
                    cost: spending,
                    breach: isPair ? [breach, work] : breach,
                    status: lit,
                    work,
                    files,
                }[shown ?? 'reactor'])))));
    });
};
const PANE = 'twinframe';
const BACK = 'back';
const TITLE = 'Activity';
const COLUMNS = 100;
const INLINE_ROWS = 10;
const DOCK_MIN_COLUMNS = 110;
const METRICS_COLUMNS = 16;
const METRICS_DIGITS = 13;
const MAX_CALLS = 1000;
const MAX_PROMPTS = 200;
const MAX_STEPS = 1000;
const MAX_AGENTS = 100;
const SLOW_MS = 30_000;
const MAX_ROWS = 12;
const MAX_PROMPTS_SHOWN = 15;
const AVG_CHARS = 4;
const PROMPT_TITLE_CHARS = 300;
const calls = atom({ plugin: 'twinframe', key: 'calls' }, [], { shape: 'calls-1' });
const prompts = atom({ plugin: 'twinframe', key: 'prompts' }, [], { shape: 'prompts-1' });
const steps = atom({ plugin: 'twinframe', key: 'steps' }, [], { shape: 'steps-1' });
const agents = atom({ plugin: 'twinframe', key: 'agents' }, [], { shape: 'agents-6' });
const view = atom({ plugin: 'twinframe', key: 'view' }, { expanded: [], isFollowing: true, isDoneCollapsed: true }, { shape: 'view-1' });
const now = atom({ plugin: 'twinframe', key: 'now' }, 0);
const body = atom({ plugin: 'twinframe', key: 'body' }, null);
const agentBody = atom({ plugin: 'twinframe', key: 'agentBody' }, null);
const carried = atom({ plugin: 'twinframe', key: 'carried' }, null);
const APP_SIGNS = { open: '▾', shut: '▸', up: '▴', warn: '⚠', on: '●', ok: '✓', bad: '✗', off: '■' };
const TERMINAL_SIGNS = { open: '▼', shut: '►', up: '▲', warn: '!', on: '●', ok: '√', bad: '×', off: '■' };
const CALL_SIGN = {
    running: 'on',
    background: 'on',
    ok: 'ok',
    error: 'bad',
    denied: 'bad',
    stopped: 'off',
};
const CALL_COLOR = {
    running: YELLOW,
    background: YELLOW,
    ok: OK,
    error: ALERT,
    denied: WARN,
    stopped: MUTED,
};
const AGENT_SIGN = { running: 'on', done: 'ok', failed: 'bad' };
const AGENT_COLOR = { running: YELLOW, done: OK, failed: ALERT };
const SPINNER = ['|', '/', '-', '\\'];
const PRICES = [
    [/(fable|mythos)-5-2/, [8, 40, 0.2, 16]],
    [/(fable|mythos)-5-1/, [10, 50, 0.25, 20]],
    [/fable|mythos/, [10, 50, 1, 20]],
    [/opus-5-[56]/, [4, 20, 0.2, 8]],
    [/opus/, [5, 25, 0.5, 10]],
    [/sonnet-5-[56]/, [2, 10, 0.1, 4]],
    [/sonnet-5/, [2, 10, 0.2, 4]],
    [/sonnet/, [3, 15, 0.3, 6]],
    [/haiku-5-5/, [0.1, 0.5, 0.01, 0.2]],
    [/haiku/, [1, 5, 0.1, 2]],
];
const HAIKU_LONG_PROMPT = 100_000;
const HAIKU_LONG = [0.5, 2.5, 0.05, 1];
const promptOf = (u) => (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
const priceOf = (model, prompt) => {
    const id = model.toLowerCase();
    if (prompt > HAIKU_LONG_PROMPT && /haiku-5-5/.test(id))
        return HAIKU_LONG;
    return PRICES.find(([re]) => re.test(id))?.[1] ?? [4, 20, 0.2, 8];
};
const cacheTaxOf = (model, context) => {
    const [, , r, w] = priceOf(model, context);
    return { warm: (context * r) / 1e6, expired: (context * w) / 1e6 };
};
const costOf = (model, u, isRequest) => {
    const [i, o, r, w] = priceOf(model, isRequest ? promptOf(u) : 0);
    return (((u.input_tokens || 0) * i +
        (u.output_tokens || 0) * o +
        (u.cache_read_input_tokens || 0) * r +
        (u.cache_creation_input_tokens || 0) * w) /
        1e6);
};
const windowOf = (model) => (/haiku-4|claude-3/i.test(model) ? 200_000 : 1_000_000);
const modelName = (id) => {
    const m = /(fable|mythos|opus|sonnet|haiku)-(\d+)(?:-(\d{1,2})(?!\d))?/i.exec(id);
    const [, family = '', major = '', minor] = m ?? [];
    if (!family)
        return id.replace(/^claude-/, '').replace(/\[.*\]$/, '') || '—';
    return `${family.charAt(0).toUpperCase()}${family.slice(1).toLowerCase()} ${major}${minor ? '.' + minor : ''}`;
};
const runModel = (a) => (a.effort ? `${modelName(a.model)} · ${a.effort}` : modelName(a.model));
const fmtCount = (n) => n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(n >= 1e4 ? 0 : 1)}k` : `${Math.round(n)}`;
const fmtCost = (usd) => `$${usd < 10 ? usd.toFixed(2) : usd.toFixed(1)}`;
const fmtDuration = (ms) => {
    const whole = Math.round(Math.max(0, ms) / 1000);
    if (whole < 60)
        return `${whole}s`;
    const hours = Math.floor(whole / 3600);
    const clock = `${pad(Math.floor((whole % 3600) / 60))}:${pad(whole % 60)}`;
    return hours ? `${hours}:${clock}` : clock;
};
const TIME_CELLS = 5;
const timeCell = (ms) => fmtDuration(ms).padStart(TIME_CELLS, '\u00a0');
const fmtSentAt = (ms) => {
    const d = new Date(ms);
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const fmtDay = (ms) => {
    const d = new Date(ms);
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
};
const dayOf = (ms) => new Date(ms).toDateString();
const estimate = (chars) => (chars <= 0 ? 0 : Math.max(1, Math.round(chars / AVG_CHARS)));
const ctxOf = (a) => a.contextMax ? Math.min(100, Math.round((a.contextUsed / a.contextMax) * 100)) : 0;
const fit = (text, width, cell = () => 1) => {
    const chars = Array.from(text);
    const w = Math.max(1, Math.floor(width));
    if (chars.reduce((n, ch) => n + cell(ch), 0) <= w)
        return text;
    let used = cell('…');
    let end = 0;
    while (end < chars.length && used + cell(chars[end]) <= w)
        used += cell(chars[end++]);
    return chars.slice(0, end).join('') + '…';
};
const oneLine = (text) => text.replace(/\s+/g, ' ').trim();
const ANSI = /\x1b(?:\[[0-?]*[ -/]*[@-~]|\][^\x07\x1b]*(?:\x07|\x1b\\)?|[@-Z\\-_])/g;
const CONTROL = /[\x00-\x08\x0b-\x1f\x7f-\x9f]/g;
const printable = (text) => text
    .replace(ANSI, '')
    .replace(/\t/g, ' ')
    .split(/\r?\n/)
    .map(line => (line.split('\r').filter(Boolean).at(-1) ?? '').replace(CONTROL, ''))
    .join('\n');
const EXCERPT_LINES = 4;
const EXCERPT_CHARS = 400;
const SCREEN_CHARS = 80_000;
const excerpt = (text) => {
    const lines = printable(text)
        .split('\n')
        .map(line => line.trimEnd())
        .filter(Boolean)
        .slice(0, EXCERPT_LINES);
    const kept = lines.join('\n');
    return kept ? fit(kept, EXCERPT_CHARS) : undefined;
};
const safeJson = (v, indent) => {
    try {
        return typeof v === 'string' ? v : (JSON.stringify(v, null, indent) ?? '');
    }
    catch {
        return '';
    }
};
const toolName = (tool) => (tool.startsWith('mcp__') ? (tool.split('__').at(-1) ?? tool) : tool);
const baseName = (path) => path.split(/[\\/]/).filter(Boolean).at(-1) ?? path;
const RESERVED = new Set(['tool', 'tool_use_id', 'agentId', 'requestMeta', 'consent']);
const targetOf = (tool, input) => {
    const str = (key) => {
        const v = input[key];
        return typeof v === 'string' ? v : '';
    };
    switch (tool) {
        case 'Read':
        case 'Edit':
        case 'Write':
            return baseName(str('file_path'));
        case 'NotebookEdit':
            return baseName(str('notebook_path'));
        case 'Bash':
        case 'PowerShell':
            return oneLine(str('command'));
        case 'Grep':
        case 'Glob':
            return str('pattern');
        case 'Agent':
            return [str('subagent_type'), str('description')].filter(Boolean).join(': ');
        case 'WebFetch':
            return str('url');
        case 'WebSearch':
            return str('query');
        case 'Skill':
            return str('skill');
        default: {
            const first = Object.entries(input).find(([k, v]) => !RESERVED.has(k) && typeof v === 'string');
            return first ? oneLine(String(first[1])) : '';
        }
    }
};
const SHELLS = new Set(['Bash', 'PowerShell']);
const fullInputOf = (tool, input) => {
    const args = Object.fromEntries(Object.entries(input).filter(([k, v]) => !RESERVED.has(k) && v !== undefined));
    const command = args.command;
    if (!SHELLS.has(tool) || typeof command !== 'string')
        return safeJson(args, 2);
    const rest = Object.fromEntries(Object.entries(args).filter(([k]) => k !== 'command' && k !== 'description'));
    return Object.keys(rest).length ? `${command}\n\n${safeJson(rest, 2)}` : command;
};
const DATA_CHARS = 2000;
const BASE64 = /^[A-Za-z0-9+/]+={0,2}$/;
const recordOf = (result) => {
    if (result === undefined || result === null)
        return undefined;
    try {
        const json = JSON.stringify(result, (_, v) => (typeof v === 'string' && v.length > DATA_CHARS && BASE64.test(v) ? `<${v.length} characters of base64 data>` : v), 2);
        return json && json !== '{}' ? json : undefined;
    }
    catch {
        return undefined;
    }
};
const taskOf = (result) => {
    if (typeof result !== 'object' || result === null)
        return undefined;
    const r = result;
    return typeof r.backgroundTaskId === 'string' && r.backgroundEndsWithFinalResponse !== true
        ? r.backgroundTaskId
        : undefined;
};
const TASK_NOTIFICATION = /<task-notification>([\s\S]*?)(?:<\/task-notification>|$)/g;
const tagOf = (block, tag) => block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1]?.trim() || undefined;
const taskEndsOf = (text) => [...text.matchAll(TASK_NOTIFICATION)].map(([, block = '']) => ({
    taskId: tagOf(block, 'task-id'),
    toolUseId: tagOf(block, 'tool-use-id'),
    status: tagOf(block, 'status'),
    summary: tagOf(block, 'summary'),
}));
const isStoppedStatus = (status) => status === 'killed' || status === 'stopped';
async function stopTask($, taskId) {
    const at = await $.clock.now();
    await update($, calls, list => list.map((c) => (c.taskId === taskId && c.status === 'background' ? { ...c, status: 'stopped', taskEndedAt: at } : c)));
    await update($, now, () => at);
}
const promptTitle = (text) => {
    const ends = taskEndsOf(text);
    if (!ends.length)
        return oneLine(text);
    return ends.map(t => oneLine(t.summary ?? `Task ${t.taskId ?? ''} ${t.status ?? 'ended'}`)).join(' · ');
};
async function tempDir($) {
    const home = (await $.env.get('HOME'))?.trim();
    const dir = [
        await $.env.get('TEMP'),
        await $.env.get('TMP'),
        await $.env.get('XDG_RUNTIME_DIR'),
        await $.env.get('TMPDIR'),
        home ? `${home}/.cache` : undefined,
    ]
        .map(v => v?.trim())
        .find(Boolean);
    return dir ? dir.replace(/\\/g, '/').replace(/\/+$/, '') || '/' : '/tmp';
}
const BODY_ROOT = 'twinframe';
async function bodyRoot($) {
    return `${await tempDir($)}/${BODY_ROOT}`;
}
async function sessionDir($, sessionId) {
    return `${await bodyRoot($)}/${sessionId ?? (await $.session.id())}`;
}
async function bodyPath($, id) {
    return `${await sessionDir($)}/${id.replace(/[^\w-]/g, '_')}.json`;
}
const ALIVE_FILE = 'alive';
const ALIVE_EVERY_MS = 60_000;
const PANE_EVERY_S = 5;
const STALE_MS = 10 * 60_000;
async function markAlive($, sessionId, at) {
    try {
        await $.fs.write(`${await sessionDir($, sessionId)}/${ALIVE_FILE}`, String(at ?? (await $.clock.now())));
    }
    catch {
    }
}
async function removeDir($, dir) {
    if (!new RegExp(`/${BODY_ROOT}/[\\w-]+$`).test(dir))
        return;
    try {
        if ((await $.env.get('OS')) === 'Windows_NT') {
            await $.process.run(['cmd', '/c', 'rmdir', '/s', '/q', dir.replace(/\//g, '\\')], { timeoutMs: 5000 });
        }
        else {
            await $.process.run(['rm', '-rf', '--', dir], { timeoutMs: 5000 });
        }
    }
    catch {
    }
}
async function pruneBodies($) {
    let root;
    let own;
    let entries;
    try {
        root = await bodyRoot($);
        own = await $.session.id();
        entries = await $.fs.list(root);
    }
    catch {
        return;
    }
    const hasCalls = (await read($, calls)).length > 0;
    const at = await $.clock.now();
    for (const entry of entries) {
        if (entry.kind !== 'dir')
            continue;
        const dir = `${root}/${entry.name}`;
        if (entry.name === own) {
            if (!hasCalls)
                await removeDir($, dir);
            continue;
        }
        let aliveAt = 0;
        try {
            aliveAt = Number(await $.fs.read(`${dir}/${ALIVE_FILE}`)) || 0;
        }
        catch {
        }
        if (aliveAt === 0 || at - aliveAt > STALE_MS)
            await removeDir($, dir);
    }
}
const cutAt = (text, room, path) => {
    if (text === undefined || text.length <= room)
        return text;
    const end = /[\uD800-\uDBFF]/.test(text.charAt(room - 1)) ? room - 1 : room;
    return `${text.slice(0, end)}\n… ${text.length - end} more characters, whole in ${path}`;
};
async function readBody($, id) {
    try {
        const path = await bodyPath($, id);
        const kept = JSON.parse(await $.fs.read(path));
        const input = cutAt(kept.input, SCREEN_CHARS / 5, path);
        const output = cutAt(kept.output, SCREEN_CHARS - (input?.length ?? 0), path);
        return { id, input, output, isWhole: true };
    }
    catch {
        return { id, isWhole: false };
    }
}
async function agentPath($, id, part) {
    return bodyPath($, `agent-${id}-${part}`);
}
async function writeAgentPart($, id, part, text) {
    try {
        await markAlive($);
        await $.fs.write(await agentPath($, id, part), JSON.stringify(text));
    }
    catch {
    }
}
async function readAgentPart($, id, part) {
    try {
        const text = JSON.parse(await $.fs.read(await agentPath($, id, part)));
        return typeof text === 'string' ? text : undefined;
    }
    catch {
        return undefined;
    }
}
async function readAgentBody($, id) {
    const prompt = await readAgentPart($, id, 'prompt');
    const answer = await readAgentPart($, id, 'answer');
    const shownPrompt = cutAt(prompt, SCREEN_CHARS / 2, await agentPath($, id, 'prompt'));
    const shownAnswer = cutAt(answer, SCREEN_CHARS - (shownPrompt?.length ?? 0), await agentPath($, id, 'answer'));
    return { id, prompt: shownPrompt, answer: shownAnswer, isWhole: prompt !== undefined };
}
const endStep = (s, r, endedAt, prev) => {
    const tools = r.toolUses.map(t => t.name);
    if (!r.usage)
        return { ...s, status: 'failed', stopReason: r.stopReason, endedAt, tools };
    const output = r.usage.output_tokens;
    let text = estimate(r.answer.length);
    let toolUse = estimate(r.toolUses.reduce((sum, t) => sum + t.name.length + safeJson(t.input).length, 0));
    if (text + toolUse > output) {
        text = Math.round((output * text) / (text + toolUse));
        toolUse = output - text;
    }
    const input = promptOf(r.usage);
    return {
        ...s,
        status: 'done',
        stopReason: r.stopReason,
        endedAt,
        model: r.usage.model || s.model,
        input,
        cacheRead: r.usage.cache_read_input_tokens,
        cacheWrite: r.usage.cache_creation_input_tokens,
        output,
        text,
        toolUse,
        thinking: output - text - toolUse,
        tools,
        isCompacted: prev?.input !== undefined && input < prev.input,
    };
};
const gist = (s) => {
    if (s.status === 'streaming')
        return 'streaming…';
    if (s.status === 'failed')
        return 'no response';
    if (s.tools.length) {
        const names = [...new Set(s.tools.map(toolName))];
        return `${s.tools.length}× ${names.slice(0, 2).join(', ')}${names.length > 2 ? '…' : ''}`;
    }
    if (s.stopReason === 'max_tokens' || s.stopReason === 'model_context_window_exceeded')
        return 'cut off';
    return s.text ? 'answer' : 'thinking only';
};
async function togglePane($, where) {
    const pane = (await $.ui.panes()).find(p => p.id === PANE);
    if (pane?.isPlaced && pane.isShown) {
        await $.ui.close({ id: PANE });
        await update($, isPaneOpen, () => false);
        return { text: 'Activity pane closed.', isShown: false };
    }
    await tick($);
    const opened = await $.ui.open({ id: PANE, title: TITLE, columns: COLUMNS, rows: INLINE_ROWS });
    await update($, isPaneOpen, () => opened.isPlaced);
    if (!opened.isPlaced)
        return { text: `The pane is not shown yet: ${opened.reason}`, isShown: false };
    const isDocked = where.isFullscreen && where.columns >= DOCK_MIN_COLUMNS;
    const text = isDocked
        ? 'Activity pane opened beside the transcript.'
        : `Activity pane opened above the prompt (${where.isFullscreen ? 'fullscreen' : 'classic layout'}, ${where.columns} columns; docking beside needs fullscreen from ${DOCK_MIN_COLUMNS} columns).`;
    return { text, isShown: true };
}
let held = null;
async function tick($) {
    const at = await $.clock.now();
    await update($, now, () => at);
}
const stepKey = (n) => `s:${n}`;
const allKey = (list) => `all:${list}`;
const REWRITE_MIN = 20_000;
const isCacheRewrite = (s) => s.cacheWrite !== undefined &&
    s.input !== undefined &&
    s.cacheWrite >= REWRITE_MIN &&
    s.cacheWrite >= s.input / 2;
const failedOf = (list) => list.filter(c => c.status === 'error' || c.status === 'denied').length;
const isLive = (c) => c.status === 'running' || c.status === 'background';
const callMs = (c, at) => ((c.taskId === undefined ? c.endedAt : c.taskEndedAt) ?? at) - c.startedAt;
const costsOf = (allCalls, agentList) => {
    const runOf = (c) => c.tool === 'Agent' ? agentList.find(a => a.toolUseId === c.id) : undefined;
    const callsOf = (a) => (a.agentId ? allCalls.filter(c => c.agentId === a.agentId) : []);
    const runCost = (a) => callsOf(a).reduce((sum, c) => {
        const child = runOf(c);
        return child ? sum + runCost(child) : sum;
    }, a.costUsd);
    const promptCost = (p) => allCalls
        .filter(c => c.turnId === p.turnId)
        .reduce((sum, c) => {
        const run = runOf(c);
        return run ? sum + runCost(run) : sum;
    }, Number.isFinite(p.costUsd) ? p.costUsd : 0);
    return { runOf, callsOf, runCost, promptCost };
};
const noTotals = (sessionId) => ({
    sessionId,
    prompts: 0,
    requests: 0,
    tools: 0,
    failed: 0,
    durationMs: 0,
    costUsd: 0,
    tokens: 0,
    output: 0,
    mainInput: 0,
    cacheRead: 0,
});
const totalsOf = (base, lists, at, loop) => {
    const { promptCost } = costsOf(lists.calls, lists.agents);
    const own = (list) => list.filter(x => x.agentId === loop);
    const [ownPrompts, ownSteps, ownCalls] = [own(lists.prompts), own(lists.steps), own(lists.calls)];
    const sum = (list, of) => list.reduce((s, x) => s + of(x), 0);
    const mainInput = sum(ownSteps, s => s.input ?? 0);
    const mainOutput = sum(ownSteps, s => s.output ?? 0);
    return {
        sessionId: base.sessionId,
        prompts: base.prompts + ownPrompts.length,
        requests: base.requests + ownSteps.length,
        tools: base.tools + ownCalls.length,
        failed: base.failed + failedOf(ownCalls),
        durationMs: base.durationMs + sum(ownPrompts, p => (p.endedAt ?? at) - p.startedAt),
        costUsd: base.costUsd + sum(ownPrompts, promptCost),
        tokens: base.tokens + mainInput + mainOutput + sum(lists.agents, a => a.tokens),
        output: base.output + mainOutput + sum(lists.agents, a => a.output),
        mainInput: base.mainInput + mainInput,
        cacheRead: base.cacheRead + sum(ownSteps, s => s.cacheRead ?? 0),
    };
};
const STEP_WORDS = {
    Read: ['Reading', 'Read'],
    Edit: ['Editing', 'Edited'],
    Write: ['Writing', 'Wrote'],
    NotebookEdit: ['Editing', 'Edited'],
    Bash: ['Running', 'Ran'],
    PowerShell: ['Running', 'Ran'],
    Grep: ['Searching for', 'Searched for'],
    Glob: ['Looking for', 'Looked for'],
    WebFetch: ['Opening', 'Opened'],
    WebSearch: ['Searching the web for', 'Searched the web for'],
    Agent: ['Subagent on', 'Subagent done with'],
    Skill: ['Using the skill', 'Used the skill'],
};
const EDITS = new Set(['Edit', 'Write', 'NotebookEdit']);
const FILES_NAMED = 5;
const PROMPTS_MIN = 3;
const stepText = (c) => {
    const words = STEP_WORDS[c.tool];
    const word = words?.[c.status === 'running' ? 0 : 1] ?? (c.status === 'running' ? 'Using' : 'Used');
    return `${word} ${words && c.target ? c.target : toolName(c.tool)}`;
};
const promptsLeftOf = (stepList, room) => {
    const main = stepList.filter(s => s.agentId === undefined && s.input !== undefined);
    const since = main.slice(Math.max(0, main.findLastIndex(s => s.isCompacted)));
    const ends = [...new Map(since.map(s => [s.turnId, (s.input ?? 0) + (s.output ?? 0)])).values()];
    const [first, last] = [ends[0], ends.at(-1)];
    if (room === null || first === undefined || last === undefined || ends.length < PROMPTS_MIN || last <= first)
        return null;
    const count = Math.floor(room / ((last - first) / (ends.length - 1)));
    return count >= 100 ? 100 : count >= 20 ? Math.round(count / 10) * 10 : count;
};
const STUCK_AT = 3;
const STUCK_STEPS = 8;
function stuckOf(list, since) {
    const recent = list.filter(c => c.agentId === undefined && c.startedAt >= since && c.target);
    const at = recent.findLastIndex(c => c.status === 'error');
    const last = recent[at];
    if (!last || recent.length - at > STUCK_STEPS)
        return null;
    const same = recent.filter(c => c.tool === last.tool && c.target === last.target && c.status !== 'running');
    const count = same.length - 1 - same.findLastIndex(c => c.status !== 'error');
    return count >= STUCK_AT ? { count, what: last.target } : null;
}
const CHECK = /\b(tests?|spec|jest|vitest|mocha|pytest|playwright|cypress|lint|eslint|ruff|mypy|tsc|type-?check|check|clippy|build|compile|xcodebuild|gradlew?|mvn|make)\b/i;
const LOOKS_AROUND = /^(cd|ls|cat|grep|rg|find|head|tail|sed|awk|echo|printf|which|test|\[|rm|mkdir|cp|mv|git|gh|curl|sleep|export|set|kill|pkill)(\s|$)/;
const MAX_TARGETS = 5;
const TARGET_CHARS = 120;
const commandParts = (command) => {
    const parts = command
        .split(/&&|\|\|?|;/)
        .map(x => fit(x.replace(/\d?>>?\s*(?:&\d|\S+)/g, '').trim(), TARGET_CHARS))
        .filter(x => x && !LOOKS_AROUND.test(x));
    return { checks: parts.filter(x => CHECK.test(x.split(/['"]/)[0] ?? '')), other: parts[0] };
};
const targetsOf = (list) => {
    const passed = new Set();
    let marks = [];
    for (const c of list) {
        if (!SHELLS.has(c.tool) || !c.target || (c.status !== 'ok' && c.status !== 'error'))
            continue;
        const { checks, other } = commandParts(c.target);
        const parts = checks.length > 0 ? checks : other === undefined ? [] : [other];
        if (parts.length === 0)
            continue;
        for (const x of checks) {
            if (c.status === 'ok')
                passed.add(x);
            else
                passed.delete(x);
        }
        if (c.status === 'ok') {
            marks = marks.map(m => ({ ...m, parts: m.parts.filter(x => !parts.includes(x)) })).filter(m => m.parts.length > 0);
            continue;
        }
        const known = marks.find(m => isSame(m.parts, parts));
        marks = [...marks.filter(m => m !== known), { parts, count: (known?.count ?? 0) + 1, isCheck: checks.length > 0 }];
    }
    return { failing: marks.filter(m => m.isCheck || m.count > 1).map(m => m.parts.join(' && ')).reverse(), passing: passed.size };
};
const MAX_BURNS = 12;
async function fiveHourNow($) {
    try {
        const l = (await $.session.usage()).rateLimits.find(x => x.kind === 'five_hour');
        const resetAt = l?.resetsAt === undefined ? NaN : Date.parse(l.resetsAt);
        return !l || Number.isNaN(resetAt) || resetAt <= (await $.clock.now()) ? null : { used: l.percentUsed, window: Math.round(resetAt / 600_000) };
    }
    catch {
        return null;
    }
}
async function burnStarts($, turnId) {
    const at = await fiveHourNow($);
    if (at)
        await update($, burns, list => [...list.filter(b => b.turnId !== turnId), { turnId, window: at.window, from: at.used }].slice(-MAX_BURNS));
}
async function burnEnds($, turnId) {
    const at = await fiveHourNow($);
    if (at)
        await update($, burns, list => list.map(b => (b.turnId === turnId && b.window === at.window ? { ...b, to: at.used } : b)));
}
const reserveOf = (list, at) => {
    const took = at ? list.filter(b => b.window === at.window && b.to !== undefined).map(b => Math.max(0, (b.to ?? b.from) - b.from)) : [];
    if (!at || took.length < 2)
        return { promptsLeft: null, last: took.at(-1) ?? null, each: null };
    const sum = took.reduce((n, x) => n + x, 0);
    const each = Math.max(sum, 1) / took.length;
    const count = Math.floor((100 - at.used) / each);
    const isTold = sum >= 1 || count >= 100;
    return {
        promptsLeft: !isTold ? null : count >= 100 ? 100 : count >= 20 ? Math.round(count / 10) * 10 : count,
        last: took.at(-1) ?? null,
        each: isTold ? sum / took.length : null,
    };
};
async function readSpecial($) {
    const { failing: names, passing } = targetsOf(await read($, calls));
    const next = {
        ...reserveOf(await read($, burns), await fiveHourNow($)),
        targets: { count: names.length, names: names.slice(0, MAX_TARGETS) },
        passing,
    };
    if (!isSame(next, await read($, special)))
        await update($, special, () => next);
}
const DAY_PREFIX = 'day:';
const dayKey = (at) => {
    const d = new Date(at);
    return `${DAY_PREFIX}${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}:`;
};
const OTHERS_EVERY_MS = 60_000;
const run = atom({ plugin: 'twinframe', key: 'run' }, null);
async function costToday($, at, isCounted = () => true) {
    const { promptCost } = costsOf(await read($, calls), await read($, agents));
    return (await read($, prompts))
        .filter(p => p.agentId === undefined && dayKey(p.startedAt) === dayKey(at) && isCounted(p))
        .reduce((sum, p) => sum + promptCost(p), 0);
}
async function saveToday($, id, isCounted) {
    const at = await $.clock.now();
    const cost = await costToday($, at, isCounted);
    if (cost > 0)
        await $.store.set(`${dayKey(at)}${id}:${await read($, run)}`, cost);
    for (const key of await $.store.keys()) {
        if (key.startsWith(DAY_PREFIX) && !key.startsWith(dayKey(at)))
            await $.store.delete(key);
    }
}
let others = null;
async function othersToday($, at) {
    const day = dayKey(at);
    if (others && others.day === day && at - others.readAt < OTHERS_EVERY_MS)
        return others;
    let cost = 0;
    const ids = new Set();
    try {
        const own = `:${await read($, run)}`;
        for (const key of await $.store.keys()) {
            if (!key.startsWith(day) || key.endsWith(own))
                continue;
            const value = Number(await $.store.get(key));
            if (!(value > 0))
                continue;
            cost += value;
            ids.add(key.slice(day.length).split(':')[0] ?? '');
        }
    }
    catch {
    }
    others = { readAt: at, day, cost, ids: [...ids] };
    return others;
}
const editedPath = (c, cwd) => {
    const found = /"(?:file|notebook)_path":\s*("(?:[^"\\]|\\.)+")/.exec(c.input ?? '')?.[1];
    if (!found)
        return c.target;
    const path = String(JSON.parse(found));
    return cwd.length > 1 && path.startsWith(cwd) ? path.slice(cwd.length).replace(/^[\\/]/, '') : path;
};
const RECAP_PROMPTS = 20;
async function recapOf($) {
    const [promptList, callList, sum] = [await read($, prompts), await read($, calls), await summaryOf($)];
    const [at, cwd] = [await $.clock.now(), await $.session.cwd()];
    const main = promptList.filter(p => p.agentId === undefined);
    const asked = main.slice(-RECAP_PROMPTS);
    const earlier = main.length - asked.length + ((await read($, carried))?.prompts ?? 0);
    const edits = new Map();
    for (const c of callList) {
        if (!EDITS.has(c.tool) || c.status !== 'ok' || !c.target)
            continue;
        const path = editedPath(c, cwd);
        edits.set(path, (edits.get(path) ?? 0) + 1);
    }
    const section = (title, lines) => (lines.length ? ['', `## ${title}`, ...lines] : []);
    return [
        `# Recap: ${await projectName($)}`,
        `${dayKey(at).slice(DAY_PREFIX.length, -1)} ${fmtSentAt(at)}${[sum.worked, sum.cost].filter(Boolean).map(x => ` · ${x}`).join('')}`,
        ...section('Asked for', [
            ...(earlier > 0 ? [`- (${plural(earlier, 'earlier prompt')} not listed)`] : []),
            ...asked.map(p => `- ${p.text}`),
        ]),
        ...section('Files edited', [...edits].map(([path, n]) => `- ${path}${n > 1 ? ` (${n} edits)` : ''}`)),
        ...section('Still failing', targetsOf(callList).failing.map(name => `- \`${name}\``)),
    ].join('\n');
}
async function copyRecap($, surface) {
    const text = await recapOf($);
    try {
        return { isCopied: (await $.ui.copy({ text, surface })).isCopied, text };
    }
    catch {
        return { isCopied: false, text };
    }
}
async function summaryOf($) {
    const [promptList, stepList, callList, agentList] = [await read($, prompts), await read($, steps), await read($, calls), await read($, agents)];
    const at = await $.clock.now();
    const t = totalsOf((await read($, carried)) ?? noTotals(''), { prompts: promptList, steps: stepList, calls: callList, agents: agentList }, at);
    const { context, fiveHour, weekly } = await read($, usage);
    const latest = promptList.findLast(p => p.agentId === undefined);
    const isThinking = latest !== undefined && latest.endedAt === undefined;
    const running = callList.findLast(c => c.status === 'running');
    const call = running ?? callList.at(-1);
    const edited = [...new Set(callList.filter(c => EDITS.has(c.tool) && c.status === 'ok' && c.target).map(c => c.target).reverse())];
    const failed = callList.filter(c => (c.status === 'error' || c.status === 'denied') && c.startedAt >= (latest?.startedAt ?? 0));
    const lastFailed = failed.at(-1);
    const done = callList.filter(c => c.status !== 'running' && c.startedAt >= (latest?.startedAt ?? 0)).length;
    const agentsOn = agentList.filter(a => a.status === 'running').length;
    const commandsOn = callList.filter(c => c.status === 'background').length;
    const minutes = Math.floor(t.durationMs / 60_000);
    const rest = await othersToday($, at);
    const own = await costToday($, at);
    const sessions = new Set(own > 0 ? [...rest.ids, await $.session.id()] : rest.ids).size;
    const lastAsked = stepList.findLast(s => s.agentId === undefined && s.input !== undefined);
    const tax = lastAsked?.input === undefined ? null : cacheTaxOf(lastAsked.model, lastAsked.input + (lastAsked.output ?? 0));
    const priced = fiveHour || weekly ? ' at API prices' : '';
    return {
        step: running
            ? { isNow: true, isFailed: false, text: stepText(running) }
            : isThinking
                ? { isNow: true, isFailed: false, text: 'Thinking or writing' }
                : call
                    ? { isNow: false, isFailed: call.status === 'error' || call.status === 'denied', text: stepText(call) }
                    : null,
        files: { count: edited.length, names: edited.slice(0, FILES_NAMED) },
        done,
        failed: lastFailed ? { count: failed.length, last: lastFailed.target || toolName(lastFailed.tool) } : null,
        background: [agentsOn > 0 && plural(agentsOn, 'subagent'), commandsOn > 0 && plural(commandsOn, 'command')].filter(Boolean).join(', '),
        worked: t.prompts > 0 ? `${minutes > 0 ? fmtUntil(minutes * 60_000) : 'Under a minute'} over ${plural(t.prompts, 'prompt')}` : '',
        cost: t.costUsd > 0 ? `≈${fmtCost(t.costUsd)}` : '',
        next: tax ? `≈${fmtCost(tax.warm)} to re-read this chat` : '',
        late: tax ? `≈${fmtCost(tax.expired)}, cache expired` : '',
        today: rest.cost + own > 0 ? `≈${fmtCost(rest.cost + own)}${priced || (sessions > 1 ? `, ${sessions} sessions` : '')}` : '',
        stuck: isThinking ? stuckOf(callList, latest.startedAt) : null,
        promptsLeft: promptsLeftOf(stepList, roomOf(context, await read($, parts))),
    };
}
let partsAt = null;
async function readFull($) {
    try {
        const { context } = await $.session.usage();
        if (context.tokens !== partsAt) {
            partsAt = context.tokens;
            const { breakdown } = (await $.session.usage({ breakdown: 'summary' })).context;
            const next = breakdown ? partsOf(breakdown) : null;
            if (!isSame(next, await read($, parts)))
                await update($, parts, () => next);
        }
    }
    catch {
    }
    const next = await summaryOf($);
    if (!isSame(next, await read($, summary)))
        await update($, summary, () => next);
}
const TOTALS_PREFIX = 'totals:';
const MAX_SAVED_SESSIONS = 50;
async function readTotals($) {
    const [prompts_, steps_, calls_, agents_] = [
        await read($, prompts),
        await read($, steps),
        await read($, calls),
        await read($, agents),
    ];
    const base = (await read($, carried)) ?? noTotals(await $.session.id());
    return totalsOf(base, { prompts: prompts_, steps: steps_, calls: calls_, agents: agents_ }, await $.clock.now());
}
async function saveTotals($, sessionId) {
    try {
        const totals = await readTotals($);
        const id = sessionId ?? totals.sessionId;
        if (totals.prompts === 0 && totals.tools === 0)
            return;
        await saveToday($, id);
        const key = `${TOTALS_PREFIX}${id}`;
        await $.store.delete(key);
        await $.store.set(key, { ...totals, sessionId: id });
        const saved = (await $.store.keys()).filter(k => k.startsWith(TOTALS_PREFIX));
        for (const old of saved.slice(0, Math.max(0, saved.length - MAX_SAVED_SESSIONS)))
            await $.store.delete(old);
    }
    catch {
    }
}
async function restoreTotals($) {
    try {
        const id = await $.session.id();
        if ((await read($, carried))?.sessionId === id)
            return;
        let saved;
        try {
            const value = (await $.store.get(`${TOTALS_PREFIX}${id}`));
            if (value && typeof value === 'object' && value.sessionId === id)
                saved = { ...noTotals(id), ...value };
        }
        catch {
        }
        await update($, carried, () => saved ?? noTotals(id));
    }
    catch {
    }
}
async function startActivity($) {
    await update($, isPaneOpen, () => false);
    const startedAt = await $.clock.now();
    await update($, run, was => was ?? startedAt);
    await restoreTotals($);
    await pruneBodies($);
    await markAlive($);
    $.clock.every(ALIVE_EVERY_MS, () => markAlive($));
    let beats = 0;
    $.clock.every(1000, async () => {
        await restoreTotals($);
        const [c, a, p] = [await read($, calls), await read($, agents), await read($, prompts)];
        const isRunning = c.some(isLive) ||
            a.some(x => x.status === 'running') ||
            (p.length > 0 && p.at(-1)?.endedAt === undefined);
        if (++beats % PANE_EVERY_S === 0 && isRunning)
            await tick($);
    });
}
async function activityTurnStart($, e) {
    const at = await $.clock.now();
    let n;
    if (e.agentId === undefined) {
        const main = (await read($, prompts)).filter(p => p.agentId === undefined);
        const last = main.at(-1)?.n;
        n = last !== undefined ? last + 1 : ((await read($, carried))?.prompts ?? 0) + main.length + 1;
    }
    const prompt = {
        turnId: e.turnId,
        n,
        agentId: e.agentId,
        text: fit(promptTitle(e.text), PROMPT_TITLE_CHARS),
        startedAt: at,
        isAborted: false,
        costUsd: 0,
    };
    await update($, prompts, list => [...list.filter(p => p.turnId !== e.turnId), prompt].slice(-MAX_PROMPTS));
    if (e.agentId === undefined)
        await burnStarts($, e.turnId);
    if (e.agentId === undefined)
        await update($, view, v => ({ ...v, isFollowing: true, expanded: [e.turnId] }));
    await update($, now, () => at);
}
async function activityStepStart($, e) {
    const startedAt = await $.clock.now();
    const list = await read($, steps);
    const n = (list.at(-1)?.n ?? 0) + 1;
    const last = list.findLast(s => s.agentId === e.agentId);
    const step = {
        n,
        seq: (last ? (last.seq ?? last.n) : 0) + 1,
        effort: typeof e.effort === 'string' ? e.effort : undefined,
        agentId: e.agentId,
        turnId: e.turnId,
        model: e.model,
        status: 'streaming',
        startedAt,
        text: 0,
        toolUse: 0,
        thinking: 0,
        tools: [],
        isCompacted: false,
    };
    await update($, steps, list => [...list, step].slice(-MAX_STEPS));
    if (e.agentId === undefined) {
        await update($, view, v => (v.isFollowing ? { ...v, expanded: [e.turnId, stepKey(n)] } : v));
    }
    await update($, now, () => startedAt);
    return n;
}
async function activityStepEnd($, e, n, result, firstChunkAt) {
    const endedAt = await $.clock.now();
    await update($, steps, list => {
        const prev = list.findLast(s => s.n < n && s.agentId === e.agentId);
        return list.map((s) => {
            if (s.n !== n)
                return s;
            const ended = result ? endStep(s, result, endedAt, prev) : { ...s, status: 'failed', endedAt };
            return firstChunkAt === null ? ended : { ...ended, firstChunkAt };
        });
    });
    const agentId = e.agentId;
    const usage = result?.usage;
    if (!usage)
        return;
    const model = usage.model || e.model;
    if (!agentId) {
        await update($, prompts, list => list.map(p => (p.turnId !== e.turnId ? p : { ...p, costUsd: p.costUsd + costOf(model, usage, true) })));
        return;
    }
    await update($, agents, list => list.map((a) => a.agentId !== agentId
        ? a
        : {
            ...a,
            model,
            effort: typeof e.effort === 'string' ? e.effort : a.effort,
            status: 'running',
            endedAt: undefined,
            contextUsed: promptOf(usage) + (usage.output_tokens || 0),
            contextMax: windowOf(model),
            tokens: a.tokens + promptOf(usage) + (usage.output_tokens || 0),
            output: a.output + (usage.output_tokens || 0),
            costUsd: a.costUsd + costOf(model, usage, true),
            steps: a.steps + 1,
        }));
}
async function activityTurnComplete($, e) {
    const at = await $.clock.now();
    const agentId = e.agentId;
    if (agentId) {
        await update($, agents, list => list.map((a) => {
            if (a.agentId !== agentId)
                return a;
            const fallback = a.steps === 0 ? e.usage : undefined;
            return {
                ...a,
                status: e.reason === 'answer' ? 'done' : 'failed',
                endedAt: at,
                answer: excerpt(e.answer) ?? a.answer,
                ...(fallback
                    ? {
                        model: fallback.model || a.model,
                        tokens: promptOf(fallback) + fallback.output_tokens,
                        output: fallback.output_tokens,
                        costUsd: costOf(fallback.model || a.model, fallback, false),
                    }
                    : {}),
            };
        }));
        await update($, prompts, list => list.map(p => p.turnId !== e.turnId
            ? p
            : {
                ...p,
                endedAt: at,
                isAborted: e.isAborted,
                costUsd: e.usage ? costOf(e.usage.model, e.usage, false) : p.costUsd,
            }));
        const run = (await read($, agents)).find(a => a.agentId === agentId);
        if (run && e.answer) {
            await writeAgentPart($, run.id, 'answer', e.answer);
            if ((await read($, view)).agent === run.id) {
                const whole = await readAgentBody($, run.id);
                await update($, agentBody, () => whole);
            }
        }
    }
    else {
        const usage = e.usage;
        await update($, prompts, list => list.map(p => p.turnId !== e.turnId
            ? p
            : {
                ...p,
                endedAt: at,
                isAborted: e.isAborted,
                costUsd: p.costUsd === 0 && usage ? costOf(usage.model, usage, false) : p.costUsd,
            }));
        await burnEnds($, e.turnId);
        await readSpecial($);
        await saveTotals($);
    }
    await update($, now, () => at);
}
const registerActivity = on => {
    on('command.run', { command: 'frame' }, async ($, e) => {
        const word = (e.args ?? '').trim().toLowerCase();
        const wanted = Object.hasOwn(LOOK_WORDS, word) ? LOOK_WORDS[word] : undefined;
        if (wanted) {
            await setLook($, wanted);
            return {};
        }
        const toggled = /^alerts(?:\s+(on|off))?$/.exec(word);
        if (toggled) {
            await setAlerts($, toggled[1] === undefined ? !(await read($, alerts)) : toggled[1] === 'on');
            return {};
        }
        if (word === 'recap') {
            const { isCopied, text } = await copyRecap($);
            if (!isCopied)
                return { text };
            $.ui.toast('Recap copied. Paste it into a new chat, a pull request or your notes.');
            return {};
        }
        if (word === 'clear') {
            const last = (await read($, prompts)).findLast(p => p.agentId === undefined);
            const keep = last?.endedAt === undefined ? last?.turnId : undefined;
            const live = new Set((await read($, agents)).filter(a => a.status === 'running').map(a => a.agentId));
            const isKept = (x) => (keep !== undefined && x.turnId === keep) || (x.agentId !== undefined && live.has(x.agentId));
            try {
                await saveToday($, await $.session.id(), p => !isKept(p));
                const at = await $.clock.now();
                await update($, run, () => at);
                others = null;
            }
            catch {
            }
            await update($, prompts, list => list.filter(isKept));
            await update($, steps, list => list.filter(isKept));
            await update($, calls, list => list.filter(c => isLive(c) || isKept(c)));
            await update($, agents, list => list.filter(a => a.status === 'running'));
            $.ui.toast('Cleared what is done from the pane.');
            return {};
        }
        $.ui.toast((await togglePane($, e.presentation)).text);
        return {};
    });
    on('session.end', async ($, e, next) => {
        const ended = await next(e);
        await saveTotals($, e.sessionId);
        try {
            await markAlive($, e.sessionId, 0);
            await removeDir($, await sessionDir($, e.sessionId));
        }
        catch {
        }
        if (e.reason === 'clear' || e.reason === 'resume') {
            held = null;
            others = null;
            const at = await $.clock.now();
            await update($, run, () => at);
            await update($, prompts, () => []);
            await update($, steps, () => []);
            await update($, calls, () => []);
            await update($, agents, () => []);
            await update($, view, v => ({ ...v, expanded: [], isFollowing: true, detail: undefined, agent: undefined }));
            await update($, body, () => null);
            await update($, agentBody, () => null);
            await update($, carried, () => null);
            await update($, special, () => NO_SPECIAL);
        }
        return ended;
    });
    on('ui.close', async ($, e, next) => {
        const closed = await next(e);
        if (e.id === PANE)
            await update($, isPaneOpen, () => false);
        return closed;
    });
    on('tool.call', async ($, e, next) => {
        const startedAt = await $.clock.now();
        const id = e.tool_use_id;
        const turnId = (await read($, prompts)).findLast(p => p.agentId === e.agentId)?.turnId;
        const step = turnId !== undefined ? (await read($, steps)).findLast(s => s.turnId === turnId)?.n : undefined;
        const fullInput = fullInputOf(e.tool, e);
        const call = {
            id,
            tool: e.tool,
            target: targetOf(e.tool, e),
            input: excerpt(fullInput),
            turnId,
            agentId: e.agentId,
            step,
            status: 'running',
            startedAt,
            resultChars: 0,
        };
        await update($, calls, list => [...list.filter(c => c.id !== id), call].slice(-MAX_CALLS));
        await update($, now, () => startedAt);
        const finish = async (status, text, isRecord = false, taskId) => {
            const endedAt = await $.clock.now();
            const error = status === 'ok' ? undefined : excerpt(text);
            const output = status === 'ok' ? excerpt(text) : undefined;
            const ended = { status: taskId ? 'background' : status, taskId, endedAt };
            await update($, calls, list => list.map(c => (c.id === id ? { ...c, ...ended, resultChars: text.length, error, output, isRecord } : c)));
            try {
                await markAlive($);
                await $.fs.write(await bodyPath($, id), JSON.stringify({ input: fullInput, output: text }));
            }
            catch {
                return;
            }
            if ((await read($, view)).detail === id) {
                const whole = await readBody($, id);
                await update($, body, () => whole);
            }
        };
        try {
            const ran = await next(e);
            const status = ran.deny !== undefined ? 'denied' : ran.isError ? 'error' : 'ok';
            const text = ran.deny ?? ran.text ?? '';
            const record = text ? undefined : recordOf(ran.result);
            await finish(status, record ?? text, record !== undefined, status === 'ok' ? taskOf(ran.result) : undefined);
            if (e.tool === 'TaskStop' && status !== 'denied') {
                const stop = e;
                const taskId = stop.task_id ?? stop.shell_id;
                if (taskId !== undefined)
                    await stopTask($, taskId);
            }
            return ran;
        }
        catch (err) {
            await finish('error', String(err));
            throw err;
        }
    });
    on('prompt.submit', async ($, e, next) => {
        const ends = e.origin.kind === 'task-notification' ? taskEndsOf(e.text) : [];
        if (ends.length) {
            const at = await $.clock.now();
            const endOf = (c) => ends.find(t => t.toolUseId === c.id || (t.taskId !== undefined && t.taskId === c.taskId));
            await update($, calls, list => list.map((c) => {
                const end = endOf(c);
                if (!end || c.status !== 'background')
                    return c;
                const status = end.status === 'completed' ? 'ok' : isStoppedStatus(end.status) ? 'stopped' : 'error';
                return { ...c, status, taskEndedAt: at };
            }));
            await update($, now, () => at);
        }
        return next(e);
    });
    on('agent.spawn', async ($, e, next) => {
        const started = await next(e);
        if (started.deny !== undefined)
            return started;
        const at = await $.clock.now();
        const run = {
            id: started.agentId ?? e.tool_use_id,
            toolUseId: e.tool_use_id,
            agentId: started.agentId,
            type: e.subagentType,
            description: e.description,
            model: started.model,
            status: 'running',
            startedAt: at,
            contextUsed: 0,
            contextMax: windowOf(started.model),
            tokens: 0,
            output: 0,
            costUsd: 0,
            steps: 0,
            prompt: excerpt(e.prompt),
        };
        await update($, agents, list => [...list.filter(a => a.id !== run.id), run].slice(-MAX_AGENTS));
        await writeAgentPart($, run.id, 'prompt', e.prompt);
        await update($, now, () => at);
        return started;
    });
    on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
        const { Box, Text, Button } = $.ui.resolve(e);
        const live = await read($, view);
        const isReading = e.surface !== 'terminal' && e.props.scroll.offset > 0;
        const holds = (h) => h !== null &&
            (live.detail === undefined || h.calls.some(c => c.id === live.detail)) &&
            (live.agent === undefined || h.agents.some(a => a.id === live.agent));
        if (!held || !isReading || !holds(held)) {
            held = {
                calls: await read($, calls),
                prompts: await read($, prompts),
                steps: await read($, steps),
                agents: await read($, agents),
                now: await read($, now),
                expanded: live.expanded,
            };
        }
        if (!live.isFollowing)
            held.expanded = live.expanded;
        const v = { ...live, expanded: held.expanded };
        const { calls: allCalls, prompts: promptList, steps: stepList, agents: agentList } = held;
        const mainPrompts = promptList.filter(p => p.agentId === undefined);
        const { skin: skinId, finish: chosen } = await read($, look);
        const skin = SKINS[skinId];
        const finish = finishOf(chosen);
        const coat = coatOf(finish, skin, e.surface);
        const { paint } = coat;
        const isLit = e.surface === 'desktop' && finish === 'catalyst';
        const at = Math.max(held.now, ...allCalls.map(c => c.startedAt), ...agentList.map(a => a.startedAt), 0);
        const cols = Math.max(30, (e.props.bodyColumns || COLUMNS) - 2);
        const sign = e.surface === 'terminal' ? TERMINAL_SIGNS : APP_SIGNS;
        const frame = (e.surface === 'terminal' && SPINNER[Math.floor(at / 1000) % SPINNER.length]) || sign.on;
        const item = (key, label, value, valueColor = VALUE) => (h(Text, { key: key },
            h(Text, { color: MUTED }, `${label}: `),
            h(Text, { bold: true, color: valueColor }, value)));
        const items = (key, parts) => (h(Text, { key: key, size: "footnote", wrap: "truncate-end" }, parts
            .filter(p => p !== false)
            .flatMap((p, i) => (i ? [h(Text, { key: `d${i}`, color: MUTED }, ' · '), p] : [p]))));
        const toggle = (key) => update($, view, prev => {
            const open = prev.isFollowing ? v.expanded : prev.expanded;
            return { ...prev, isFollowing: false, expanded: open.includes(key) ? open.filter(k => k !== key) : [...open, key] };
        });
        const isGraphical = e.surface !== 'terminal';
        const Svg = isLit ? $.ui.resolve(e).Svg : null;
        const room = isGraphical ? Math.floor((e.props.bodyColumns || COLUMNS) * PANE_DIGITS_PER_CELL) - 2 : cols;
        const metricsColumns = isGraphical ? METRICS_DIGITS : METRICS_COLUMNS;
        const metrics = (parts) => (h(Box, { flexShrink: 0, width: metricsColumns + 2, justifyContent: "flex-end" },
            h(Text, { tabular: true, wrap: "truncate-start" }, parts.filter(p => p !== null && p !== false))));
        const leftColumns = (indent) => Math.max(8, room - indent - metricsColumns - 3 - (isGraphical ? BUTTON_PAD_DIGITS : 0));
        const cell = isGraphical ? (ch) => uiCell(ch) / DIGIT_CELLS : undefined;
        const cellsOf = (text) => (isGraphical ? uiCells(text) / DIGIT_CELLS : Array.from(text).length);
        const rowDim = (isDim) => isGraphical || isDim;
        const { runOf, callsOf, runCost, promptCost } = costsOf(allCalls, agentList);
        const meter = (percent, width) => (h(Box, { ...pill, width: width, height: METER_HEIGHT, backgroundColor: paint.track, overflow: "hidden" },
            h(Box, { height: METER_HEIGHT, width: `${wholePercent(percent)}%`, backgroundColor: usedTone(percent) === 'calm' ? coat.mark : usedLevel(percent) })));
        const rule = (key) => isGraphical ? (h(Box, { key: key, height: 0.1, backgroundColor: TRACK })) : (h(Text, { key: key, color: TRACK }, '─'.repeat(cols)));
        const ctxLine = (a) => {
            const ctx = ctxOf(a);
            if (isGraphical) {
                return (h(Box, { flexDirection: "row", alignItems: "center", columnGap: "sm" },
                    meter(ctx, 12),
                    h(Text, { size: "caption", color: MUTED, tabular: true, wrap: "truncate-end" }, `${ctx}% context · ${fmtCount(a.tokens)} tokens`)));
            }
            const bar = textBar(ctx);
            return (h(Text, { wrap: "truncate-end" },
                h(Text, { color: MUTED }, "Ctx: "),
                h(Text, { color: usedTone(ctx) === 'calm' ? coat.mark : usedLevel(ctx) }, bar.filled),
                h(Text, { color: TRACK }, bar.empty),
                h(Text, { bold: true, color: usedLevel(ctx) }, ` ${ctx}%`),
                h(Text, { color: MUTED }, ` · ${fmtCount(a.tokens)} tok · ≈${fmtCost(runCost(a))}`)));
        };
        const reveal = async (key) => {
            try {
                await $.ui.scroll(key === BACK ? { to: 'start', in: PANE } : { to: { key }, in: PANE, block: 'center' });
                await $.ui.focus({ requestId: PANE, key });
            }
            catch {
            }
        };
        const openDetail = async (id) => {
            await update($, view, prev => ({ ...prev, isFollowing: false, detail: id }));
            await reveal(BACK);
            const whole = await readBody($, id);
            await update($, body, () => whole);
        };
        const closeDetail = async (id) => {
            await update($, view, prev => ({ ...prev, detail: undefined }));
            await update($, body, () => null);
            await reveal(`a:${id}`);
        };
        const shownBody = await read($, body);
        const agentKey = (id) => `g:${id}`;
        const runKey = (id) => `run:${id}`;
        const openAgent = async (id) => {
            const loop = agentList.find(a => a.id === id)?.agentId;
            const latest = (loop !== undefined && promptList.findLast(p => p.agentId === loop)?.turnId) || runKey(id);
            await update($, view, prev => ({
                ...prev,
                isFollowing: false,
                agent: id,
                expanded: prev.expanded.includes(latest) ? prev.expanded : [...prev.expanded, latest],
            }));
            await reveal(BACK);
            const whole = await readAgentBody($, id);
            await update($, agentBody, () => whole);
        };
        const closeAgent = async (id) => {
            await update($, view, prev => ({ ...prev, agent: undefined }));
            await update($, agentBody, () => null);
            await reveal(agentKey(id));
        };
        const shownAgentBody = await read($, agentBody);
        const excerptBlock = (key, label, text, color) => (h(Box, { key: key, flexDirection: "column", marginTop: 1 },
            h(Text, { color: MUTED }, `${label}:`),
            h(Box, { marginLeft: 2 },
                h(Text, { color: color, wrap: "wrap" }, printable(text)))));
        const detailScreen = (c) => {
            const isRead = shownBody?.id === c.id;
            const whole = isRead && shownBody.isWhole ? shownBody : undefined;
            const input = whole ? whole.input : (c.input ?? (c.target || undefined));
            const answer = whole ? whole.output : (c.error ?? c.output);
            const isRunning = isLive(c);
            const isCut = isRead && !whole && !isRunning && (input ?? answer) !== undefined;
            const ms = callMs(c, at);
            return (h(Box, { flexDirection: "column" },
                h(Button, { key: BACK, label: "\u2039 Back", plain: true, onPress: () => closeDetail(c.id) }),
                h(Box, { marginTop: 1 },
                    h(Text, null,
                        h(Text, { color: CALL_COLOR[c.status] }, isRunning ? frame : sign[CALL_SIGN[c.status]]),
                        h(Text, { bold: true, color: VALUE }, ` ${c.tool}`))),
                items('facts', [
                    item('status', 'Status', c.status, CALL_COLOR[c.status]),
                    item('time', 'Time', fmtDuration(ms)),
                    c.endedAt !== undefined && item('result', 'Result', `${fmtCount(c.resultChars)} chars`),
                ]),
                isCut && (h(Box, { marginTop: 1 },
                    h(Text, { color: WARN, wrap: "wrap" }, "Only the first lines are shown: the call's file could not be read (made before this version of the mod, or over 4 MiB)."))),
                input && excerptBlock('in', 'In', input, MUTED),
                answer &&
                    excerptBlock('out', c.isRecord ? 'Out (no text: the result record the tool returned)' : 'Out', answer, c.error !== undefined ? ALERT : undefined),
                !answer && (isRunning || isRead) && (h(Box, { marginTop: 1 },
                    h(Text, { color: MUTED, wrap: "wrap" }, isRunning
                        ? 'Out: still running; its answer shows here once it ends.'
                        : whole
                            ? 'Out: none; the tool answered with no text.'
                            : 'Out: not kept; the call ran before this version of the mod loaded.')))));
        };
        const callRow = (c, prefix = 'a', indent = 0) => {
            const isRunning = isLive(c);
            const run = runOf(c);
            const key = `${prefix}:${c.id}`;
            const isOpen = run !== undefined && v.expanded.includes(key);
            const ms = callMs(c, at);
            const mark = !run ? '› ' : `${isOpen ? sign.open : sign.shut} `;
            const glyph = isRunning ? frame : sign[CALL_SIGN[c.status]];
            const tool = `${isGraphical ? '' : ' '}${toolName(c.tool)}`;
            const target = c.target && fit(` ${c.target}`, leftColumns(indent) - cellsOf(`${mark}${glyph} ${tool}`), cell);
            const head = [
                h(Text, { key: "mark", color: MUTED }, mark),
                isGraphical ? null : (h(Text, { key: "glyph", color: CALL_COLOR[c.status] }, glyph)),
                h(Text, { key: "tool", bold: true, color: VALUE }, tool),
                target ? (h(Text, { key: "target", color: MUTED }, target)) : null,
            ];
            return (h(Box, { key: c.id, flexDirection: "column" },
                h(Box, { flexDirection: "row", alignItems: "center", columnGap: 1 },
                    isGraphical && h(Text, { color: CALL_COLOR[c.status] }, glyph),
                    h(Button, { key: key, plain: true, dimColor: rowDim(false), onPress: () => (run ? toggle(key) : openDetail(c.id)) }, head),
                    h(Box, { flexGrow: 1 }),
                    metrics([
                        h(Text, { key: "took", color: isRunning ? YELLOW : ms >= SLOW_MS ? WARN : MUTED }, timeCell(ms)),
                    ])),
                run && isOpen && (h(Box, { flexDirection: "column", marginLeft: 2 },
                    ctxLine(run),
                    h(Button, { key: `${key}:open`, label: "\u203A Prompt and answer", plain: true, dimColor: true, onPress: () => openAgent(run.id) }),
                    callsOf(run).length > 0 ? (callList(`ac:${c.id}`, callsOf(run), indent + 2)) : (h(Text, { color: MUTED }, "no tool calls yet"))))));
        };
        const unfold = (list, label) => (h(Button, { key: allKey(list), label: label, plain: true, dimColor: true, onPress: () => toggle(allKey(list)) }));
        const callList = (key, list, indent = 0) => {
            const shown = v.expanded.includes(allKey(key)) ? list : list.slice(-MAX_ROWS);
            const hidden = list.length - shown.length;
            return (h(Box, { key: key, flexDirection: "column" },
                hidden > 0 && unfold(key, `… ${hidden} earlier tool calls`),
                shown.map(c => callRow(c, 'a', indent))));
        };
        const stepBlock = (s, own) => {
            const key = stepKey(s.n);
            const isOpen = v.expanded.includes(key);
            const isRunning = s.status === 'streaming';
            const after = s.input !== undefined ? s.input + (s.output ?? 0) : undefined;
            const percent = after !== undefined ? (after / windowOf(s.model)) * 100 : 0;
            const isBusy = isRunning || own.some(c => c.status === 'running');
            const endedAt = Math.max(s.endedAt ?? at, ...own.map(c => c.endedAt ?? at));
            const took = timeCell((isBusy ? at : endedAt) - s.startedAt);
            const needsLook = s.status === 'failed' || isCacheRewrite(s) || failedOf(own) > 0;
            const context = after !== undefined ? fmtCount(after) : '';
            const label = fit(`${isOpen ? sign.open : sign.shut} #${s.seq ?? s.n} ${gist(s)}`, leftColumns(2), cell);
            const timing = s.endedAt === undefined
                ? []
                : s.firstChunkAt === undefined
                    ? [item('took', 'Time', fmtDuration(s.endedAt - s.startedAt))]
                    : [
                        item('wait', 'Wait', fmtDuration(s.firstChunkAt - s.startedAt)),
                        item('write', 'Write', fmtDuration(s.endedAt - s.firstChunkAt)),
                    ];
            const io = [
                item('in', 'In', s.input !== undefined ? fmtCount(s.input) : '…'),
                item('out', 'Out', s.output !== undefined ? fmtCount(s.output) : '…'),
            ];
            const model = item('model', 'Model', s.effort ? `${modelName(s.model)} · ${s.effort}` : modelName(s.model));
            return (h(Box, { key: key, flexDirection: "column" },
                h(Box, { flexDirection: "row", justifyContent: "space-between", columnGap: 1 },
                    h(Button, { key: key, label: label, plain: true, dimColor: rowDim(!isOpen && !isRunning), onPress: () => toggle(key) }),
                    metrics([
                        needsLook && h(Text, { key: "look", color: WARN }, `${sign.warn} `),
                        context && h(Text, { key: "context", color: usedLevel(percent) }, context),
                        context && h(Text, { key: "dot", color: MUTED }, ' · '),
                        h(Text, { key: "took", color: isBusy ? YELLOW : MUTED }, took),
                    ])),
                isOpen && (h(Box, { flexDirection: "column", marginLeft: 2, marginBottom: 1 },
                    own.length > 0 && callList(`c${s.n}`, own, 4),
                    isGraphical
                        ? items('facts', [...io, ...timing, model])
                        : [items('io', io), timing.length > 0 ? items('time', timing) : null, items('model', [model])],
                    isCacheRewrite(s) && h(Text, { color: WARN }, `${sign.warn} cache written again ${fmtCount(s.cacheWrite ?? 0)}`),
                    s.isCompacted && h(Text, { color: WARN }, "compacted before this request")))));
        };
        const promptBlock = (p, own = allCalls.filter(c => c.turnId === p.turnId)) => {
            const ownSteps = stepList.filter(s => s.turnId === p.turnId);
            const loose = own.filter(c => c.step === undefined || !ownSteps.some(s => s.n === c.step));
            const isOpen = v.expanded.includes(p.turnId);
            const isRunning = p.endedAt === undefined;
            const time = timeCell((p.endedAt ?? at) - p.startedAt);
            const failed = failedOf(own);
            const cost = promptCost(p);
            const needsLook = failed > 0 || p.isAborted || ownSteps.some(s => s.status === 'failed' || isCacheRewrite(s));
            const lastDone = ownSteps.findLast(s => s.input !== undefined);
            const after = lastDone?.input !== undefined ? lastDone.input + (lastDone.output ?? 0) : undefined;
            const price = cost > 0 ? `≈${fmtCost(cost)}` : '';
            const text = p.text ? promptTitle(p.text) : '(continuation)';
            const head = `${isOpen ? sign.open : sign.shut} `;
            const sent = `${fmtSentAt(p.startedAt)} `;
            const label = fit(text, leftColumns(0) - cellsOf(head) - cellsOf(sent), cell);
            return (h(Box, { key: p.turnId, flexDirection: "column", marginBottom: isOpen ? 1 : 0 },
                h(Box, { flexDirection: "row", justifyContent: "space-between", columnGap: 1 },
                    h(Button, { key: p.turnId, plain: true, dimColor: rowDim(!isOpen && !isRunning), onPress: () => toggle(p.turnId) },
                        h(Text, { bold: true, color: MUTED }, head),
                        h(Text, { color: MUTED }, sent),
                        h(Text, null, label)),
                    metrics([
                        needsLook && h(Text, { key: "look", color: WARN }, `${sign.warn} `),
                        price && h(Text, { key: "price", color: VALUE }, price),
                        price && h(Text, { key: "dot", color: MUTED }, ' · '),
                        h(Text, { key: "time", color: isRunning ? YELLOW : MUTED }, time),
                    ])),
                isOpen && (h(Box, { flexDirection: "column", marginLeft: 2 },
                    items('sum', [
                        p.n !== undefined && item('turn', 'Turn', String(p.n)),
                        item('req', 'Req', String(ownSteps.length)),
                        item('tools', 'Tool', String(own.length)),
                        failed > 0 && item('failed', 'Failed', String(failed), ALERT),
                        after !== undefined &&
                            item('context', 'Context', fmtCount(after), usedLevel((after / windowOf(lastDone?.model ?? '')) * 100)),
                        p.isAborted && h(Text, { key: "aborted", color: ALERT }, "stopped"),
                    ]),
                    ownSteps.map(s => stepBlock(s, own.filter(c => c.step === s.n))),
                    loose.length > 0 && callList(`l:${p.turnId}`, loose, 2)))));
        };
        const agentMetrics = (a) => {
            const cost = runCost(a);
            const isRunning = a.status === 'running';
            return metrics([
                a.status === 'failed' && h(Text, { key: "look", color: WARN }, `${sign.warn} `),
                cost > 0 && h(Text, { key: "price", color: VALUE }, `≈${fmtCost(cost)}`),
                cost > 0 && h(Text, { key: "dot", color: MUTED }, ' · '),
                h(Text, { key: "time", color: isRunning ? YELLOW : MUTED }, timeCell((a.endedAt ?? at) - a.startedAt)),
            ]);
        };
        const agentCard = (a) => {
            return (h(Box, { key: a.id, flexDirection: "column" },
                h(Box, { flexDirection: "row", justifyContent: "space-between", columnGap: 1 },
                    h(Button, { key: agentKey(a.id), plain: true, dimColor: rowDim(false), onPress: () => openAgent(a.id) },
                        h(Text, { color: MUTED }, "\u203A "),
                        h(Text, { color: YELLOW }, frame),
                        h(Text, { bold: true, color: VALUE }, ` ${a.type}`),
                        h(Text, { color: MUTED }, fit(` · ${runModel(a)}`, leftColumns(0) - cellsOf(`›   ${a.type}`), cell))),
                    agentMetrics(a)),
                h(Box, { flexDirection: "column", marginLeft: 2 },
                    h(Text, { color: MUTED, wrap: "truncate-end" }, a.description || '—'),
                    ctxLine(a))));
        };
        const agentLine = (a) => {
            const model = ` · ${runModel(a)} · `;
            const descRoom = leftColumns(0) - cellsOf(`›   ${a.type}${model}`);
            return (h(Box, { key: a.id, flexDirection: "row", justifyContent: "space-between", columnGap: 1 },
                h(Button, { key: agentKey(a.id), plain: true, dimColor: rowDim(false), onPress: () => openAgent(a.id) },
                    h(Text, { color: MUTED }, "\u203A "),
                    h(Text, { color: AGENT_COLOR[a.status] }, sign[AGENT_SIGN[a.status] ?? 'on']),
                    h(Text, { bold: true, color: VALUE }, ` ${a.type}`),
                    h(Text, { color: MUTED }, model),
                    h(Text, { color: MUTED }, fit(a.description || '—', descRoom, cell))),
                agentMetrics(a)));
        };
        const running = agentList.filter(a => a.status === 'running').reverse();
        const finished = agentList.filter(a => a.status !== 'running').reverse();
        const agentCost = agentList.reduce((s, a) => s + a.costUsd, 0);
        const subagents = agentList.length > 0 && (h(Box, { key: "agents", flexDirection: "column", marginBottom: 1 },
            items('agents', [
                item('sub', 'Subagent', running.length ? `${running.length} running` : `${finished.length} done`),
                item('cost', 'Cost', `≈${fmtCost(agentCost)}`),
            ]),
            running.map(agentCard),
            finished.length > 0 && running.length > 0 && (h(Button, { key: "done", label: `${v.isDoneCollapsed ? sign.shut : sign.open} Done: ${finished.length}`, plain: true, dimColor: true, onPress: () => update($, view, prev => ({ ...prev, isDoneCollapsed: !prev.isDoneCollapsed })) })),
            (running.length === 0 || !v.isDoneCollapsed) && finished.map(agentLine)));
        const background = allCalls.filter(c => c.taskId !== undefined);
        const countOf = (status) => background.filter(c => c.status === status).length;
        const backgroundCounts = [
            [countOf('background'), 'running'],
            [countOf('ok'), 'done'],
            [countOf('error'), 'failed'],
            [countOf('stopped'), 'stopped'],
        ];
        const shownBackground = v.expanded.includes(allKey('background')) ? background : background.slice(-MAX_ROWS);
        const hiddenBackground = background.length - shownBackground.length;
        const backgroundBlock = background.length > 0 && (h(Box, { key: "background", flexDirection: "column", marginBottom: 1 },
            items('background', [
                item('bg', 'Background', backgroundCounts
                    .filter(([n]) => n > 0)
                    .map(([n, label]) => `${n} ${label}`)
                    .join(' · '), countOf('background') > 0 ? YELLOW : MUTED),
            ]),
            hiddenBackground > 0 && unfold('background', `… ${hiddenBackground} earlier background tasks`),
            shownBackground.map(c => callRow(c, 'b'))));
        const newest = [...mainPrompts].reverse();
        const shownPrompts = v.expanded.includes(allKey('prompts')) ? newest : newest.slice(0, MAX_PROMPTS_SHOWN);
        const hiddenPrompts = newest.length - shownPrompts.length;
        const header = (key, label, t, tax) => {
            if (isGraphical) {
                const figure = (name, title, value, tone = 'calm') => (h(Box, { key: name, flexDirection: "column", width: "25%", flexShrink: 1, minWidth: 0 },
                    h(Text, { size: "caption", color: paint.muted, wrap: "truncate-end" }, title),
                    h(Text, { weight: "semibold", tabular: true, color: paint.ink[tone], wrap: "truncate-end" }, value)));
                return (h(Box, { key: key, flexDirection: "column", marginBottom: 1, borderStyle: "round", borderColor: paint.edge, backgroundColor: paint.sheet, paddingX: 0, paddingY: 0, overflow: "hidden" },
                    Svg ? (h(Box, { key: "light", position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" },
                        h(Svg, { source: backdrop(skin, CARD_LIGHT), alt: "", width: SPAN, height: CARD_LIGHT }))) : null,
                    h(Box, { key: "sheet", flexDirection: "column" },
                        Svg ? h(Box, { key: "shine", position: "absolute", top: 0, left: 0, right: 0, height: 0.05, backgroundColor: SHINE }) : null,
                        h(Box, { key: "head", backgroundColor: paint.head, paddingX: "md", paddingY: 0.6 },
                            h(Text, { weight: "semibold", color: paint.headText, wrap: "truncate-end" }, label)),
                        h(Box, { key: "body", flexDirection: "column", rowGap: 0.8, paddingX: "md", paddingTop: isLit ? 0.2 : 0.8, paddingBottom: 0.9 },
                            h(Box, { flexDirection: "row" },
                                figure('cost', 'Cost', `≈${fmtCost(t.costUsd)}`),
                                figure('time', 'Time', fmtDuration(t.durationMs)),
                                figure('steps', 'Steps', String(t.tools)),
                                figure('failed', 'Failed', String(t.failed), t.failed > 0 ? 'warn' : 'calm')),
                            tax && (h(Text, { size: "caption", color: paint.muted, tabular: true, wrap: "wrap" }, `Next prompt: ≈${fmtCost(tax.warm)} to re-read this chat, ≈${fmtCost(tax.expired)} if the cache expires first`))))));
            }
            return (h(Box, { key: key, flexDirection: "column", marginBottom: 1 },
                items('spent', [
                    item('cost', label, `≈${fmtCost(t.costUsd)}`),
                    item('time', 'Time', fmtDuration(t.durationMs)),
                    item('steps', 'Steps', String(t.tools)),
                    t.failed > 0 && h(Text, { key: "failed", bold: true, color: ALERT }, `${t.failed} failed`),
                ]),
                tax &&
                    items('tax', [
                        item('tax', 'Next prompt', `≈${fmtCost(tax.warm)}`),
                        h(Text, { key: "expired", color: MUTED }, `≈${fmtCost(tax.expired)} if the cache expires first`),
                    ])));
        };
        const agentScreen = (a, hasBack) => {
            const isRead = shownAgentBody?.id === a.id;
            const whole = isRead && shownAgentBody.isWhole ? shownAgentBody : undefined;
            const prompt = whole ? whole.prompt : a.prompt;
            const answer = whole ? (whole.answer ?? a.answer) : a.answer;
            const isRunning = a.status === 'running';
            const own = callsOf(a);
            const runs = a.agentId === undefined ? [] : promptList.filter(p => p.agentId === a.agentId);
            const rows = runs.length
                ? [...runs].reverse()
                : [
                    {
                        turnId: runKey(a.id),
                        agentId: a.agentId,
                        text: a.prompt ?? a.description,
                        startedAt: a.startedAt,
                        endedAt: a.endedAt,
                        isAborted: a.status === 'failed',
                        costUsd: a.costUsd,
                    },
                ];
            const loose = runs.length ? own.filter(c => !runs.some(p => p.turnId === c.turnId)) : [];
            const children = agentList.filter(x => own.some(c => c.id === x.toolUseId));
            const counted = totalsOf(noTotals(''), { prompts: runs, steps: a.agentId === undefined ? [] : stepList, calls: own, agents: children }, at, a.agentId);
            const sum = (of) => children.reduce((n, x) => n + of(x), 0);
            const t = {
                ...counted,
                durationMs: (a.endedAt ?? at) - a.startedAt,
                costUsd: runCost(a),
                tokens: a.tokens + sum(x => x.tokens),
                output: a.output + sum(x => x.output),
            };
            return (h(Box, { flexDirection: "column" },
                hasBack && h(Button, { key: BACK, label: "\u2039 Back", plain: true, onPress: () => closeAgent(a.id) }),
                h(Box, { marginTop: hasBack ? 1 : 0, marginBottom: 1, flexDirection: "column" },
                    h(Text, { wrap: "truncate-end" },
                        h(Text, { color: AGENT_COLOR[a.status] }, isRunning ? frame : sign[AGENT_SIGN[a.status] ?? 'on']),
                        h(Text, { bold: true, color: VALUE }, ` ${a.type}`),
                        h(Text, { color: MUTED }, ` · ${runModel(a)}`)),
                    a.description && (h(Box, { marginLeft: 2 },
                        h(Text, { color: MUTED, wrap: "truncate-end" }, a.description)))),
                header('agent', 'Subagent', t),
                rows.map(p => promptBlock(p, runs.length ? undefined : own)),
                loose.length > 0 && callList(`l:${a.id}`, loose),
                isRead && !whole && prompt !== undefined && (h(Box, { marginTop: 1 },
                    h(Text, { color: WARN, wrap: "wrap" }, "Only the first lines are shown: the subagent's files could not be read."))),
                prompt ? (excerptBlock('prompt', 'Prompt', prompt, MUTED)) : (h(Box, { marginTop: 1 },
                    h(Text, { color: MUTED, wrap: "wrap" }, "Prompt: not kept; the subagent started before this version of the mod loaded."))),
                answer ? (excerptBlock('answer', 'Answer', answer, a.status === 'failed' ? ALERT : undefined)) : (h(Box, { marginTop: 1 },
                    h(Text, { color: MUTED, wrap: "wrap" }, isRunning ? 'Answer: still running; its report shows here once it ends.' : 'Answer: none kept.')))));
        };
        const detailed = v.detail !== undefined ? allCalls.find(c => c.id === v.detail) : undefined;
        if (detailed)
            return detailScreen(detailed);
        const opened = v.agent !== undefined ? agentList.find(a => a.id === v.agent) : undefined;
        if (opened)
            return agentScreen(opened, true);
        const viewed = e.props.view.agentId;
        if (viewed !== undefined) {
            const run = agentList.find(a => a.agentId === viewed);
            if (run)
                return agentScreen(run, false);
            const own = allCalls.filter(c => c.agentId === viewed);
            return (h(Box, { flexDirection: "column" },
                h(Text, { bold: true, color: VALUE }, "Subagent"),
                h(Box, { marginTop: 1, flexDirection: "column" }, own.length ? callList('own', own) : h(Text, { color: MUTED }, "No tool calls yet."))));
        }
        const before = (await read($, carried)) ?? noTotals('');
        const t = totalsOf(before, { prompts: promptList, steps: stepList, calls: allCalls, agents: agentList }, at);
        const current = stepList.findLast(s => s.agentId === undefined && s.input !== undefined);
        const tax = current?.input !== undefined ? cacheTaxOf(current.model, current.input + (current.output ?? 0)) : undefined;
        const session = (mainPrompts.length > 0 || before.prompts > 0 || before.tools > 0) && header('session', 'Session', t, tax);
        return (h(Box, { flexDirection: "column", paddingX: 1 },
            session,
            backgroundBlock,
            subagents,
            mainPrompts.length === 0 && before.prompts === 0 && h(Text, { color: MUTED }, "No prompts yet: send one to start."),
            shownPrompts.flatMap((p, i) => {
                const above = i === 0 ? at : shownPrompts[i - 1].startedAt;
                if (dayOf(p.startedAt) === dayOf(above))
                    return [promptBlock(p)];
                const day = `── ${fmtDay(p.startedAt)} `;
                return [
                    isGraphical ? (h(Text, { key: `day:${p.turnId}`, size: "caption", color: MUTED }, fmtDay(p.startedAt))) : (h(Text, { key: `day:${p.turnId}`, wrap: "truncate-end" },
                        h(Text, { color: TRACK }, "\u2500\u2500 "),
                        h(Text, { color: MUTED }, fmtDay(p.startedAt)),
                        h(Text, { color: TRACK }, ` ${'─'.repeat(Math.max(0, cols - day.length))}`))),
                    promptBlock(p),
                ];
            }),
            hiddenPrompts > 0 && unfold('prompts', `… ${hiddenPrompts} older prompts`),
            before.prompts > 0 && (h(Text, { key: "before", color: MUTED }, `… ${before.prompts} prompts before the resume, counted above, not listed`)),
            mainPrompts.length > 0 && (h(Box, { key: "footer", flexDirection: "column", marginTop: 1 },
                rule('rule'),
                h(Button, { key: "collapse", plain: true, dimColor: rowDim(v.expanded.length === 0), onPress: () => update($, view, prev => ({ ...prev, isFollowing: false, expanded: [] })) },
                    h(Text, { bold: true, color: MUTED }, `${sign.up} `),
                    h(Text, { color: VALUE }, "Collapse all"))))));
    });
};
