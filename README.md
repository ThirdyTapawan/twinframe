![Twinframe: Reactor makes your limits last, Breach tracks what broke](assets/hero.png)

# Twinframe

A mod for [Claude Code](https://code.claude.com) that adds a band above the prompt. It answers two questions while you work: **how much do I have left?** and **what still needs fixing?**

Without it, you find out about a limit when you hit it, and a failed test scrolls away. Twinframe keeps both in view, in the desktop app and in any terminal.

## Install

You need Claude Code 2.1.358 or later. Pick your system:

| System | Paste this |
|---|---|
| **macOS**, in Terminal | `curl -fsSL https://raw.githubusercontent.com/ThirdyTapawan/twinframe/main/install/install.sh \| sh` |
| **Linux** or WSL, in a shell | `curl -fsSL https://raw.githubusercontent.com/ThirdyTapawan/twinframe/main/install/install.sh \| sh` |
| **Windows**, in PowerShell | `irm https://raw.githubusercontent.com/ThirdyTapawan/twinframe/main/install/install.ps1 \| iex` |

Then open a new session. The same line updates an installed copy.

<details>
<summary><b>Other ways to install</b></summary>

**With Claude Code's own command, on any system:**

```
claude plugin install twinframe --marketplace ThirdyTapawan/twinframe
```

**In the desktop app, without a terminal:** click **+** beside the prompt box, then **Plugins**, **Add marketplace**, enter `ThirdyTapawan/twinframe`, then **Add plugin**.

**On Windows, by double-click:** choose **Code**, then **Download ZIP** on this page, unzip it, and open `install\install.cmd`.

</details>

<details>
<summary><b>Remove it</b></summary>

```
claude plugin uninstall twinframe@twinframe
claude plugin marketplace remove twinframe
```

</details>

The installers only run Claude Code's own plugin commands. Read them first if you like: [install.sh](install/install.sh), [install.ps1](install/install.ps1).

## Two modes

![Reactor shows limits, context, cache and cost. Breach shows failing checks, Claude's work and edited files.](assets/modes.png)

| | **Reactor** (Barbatos) | **Breach** (Ash) |
|---|---|---|
| **For** | Making your limits last | Finding and fixing what broke |
| **Only here** | **Reactor charge:** your 5-hour limit counted in prompts | **Open breaches:** failed tests, builds and checks stay listed until they pass |
| **Colours** | Claude's own in Default; white, blue and yellow in the other looks | Grey armour, a crimson and yellow stripe and visor blue, in every look |
| **Buttons** | **Compact** shortens the chat | **Fix** and **Run checks** write a prompt for you to send; **Copy recap** sums up the session |

Press a mode's name or emblem to switch, or type `/frame barbatos` or `/frame ash`.

## Minimized

![The slim row: 5-hour limit, weekly limit, context, cache, prompts left and failing checks](assets/minimized.png)

One slim row holds the main figure of both. Press an emblem to open its mode.

## What it does for you

- **Warns you in time.** A notification at 75% and 90% of a limit, when a limit resets, before the prompt cache expires, and when the same step has failed three times in a row. The bell turns them off.
- **Tells you if a limit will last** at the pace you are going, and when it resets.
- **Shows what a late reply costs.** Once the cache expires, Claude has to read the whole chat again.
- **Lists everything Claude did** in a side pane: each prompt, its steps, and what they cost.

## Three looks

![Default, Solid and Catalyst, each in both modes](assets/looks.png)

## In a terminal

![Both modes as plain text in a terminal](assets/terminal.png)

Plain text on your terminal's own background, with symbols every system's fonts have. Breach keeps Ash's colours here too: crimson, yellow, visor blue and grey. It fits itself to narrow and short windows.

## Commands

| Type | To |
|---|---|
| `/frame` | Show or hide the activity pane |
| `/frame full`, `/frame mini` | Open the details, or minimize |
| `/frame barbatos`, `/frame ash` | Change the mode |
| `/frame default`, `/frame solid`, `/frame catalyst` | Change the look |
| `/frame alerts on`, `/frame alerts off` | Turn alerts on or off |
| `/frame recap` | Copy a recap of the session |

## Good to know

- **Privacy.** The mod sends nothing anywhere itself. Alerts go through Claude Code's own notifications, and name your project folder at most. While a session runs, each tool call's input and output is kept in your system's temporary folder for the side pane, which can include secrets a command printed. It is removed when the session ends.
- **What Claude Code will warn you about.** It says a hook "may approve or rewrite every tool call". Twinframe's hook records each call for the side pane and passes it on unchanged. It approves nothing.
- **Estimates.** Prompts left and costs are estimates. Costs are at API prices, which a subscription does not charge you. The limit gauges need a Claude subscription.
- **Tested** on macOS. The Windows and Linux installers have not been tried on those systems yet, so please open an issue if one fails.
- **This repository** holds the built mod and its installers. The pictures are drawn by the mod itself, with sample figures.

## Credits

Twinframe grew out of [session-band](https://github.com/KhoaaTran/session-band) by Tran Duc Khoa, whose band adapts [claude-kit](https://github.com/JohnnyVizz/claude-kit) by johnnyvizz. MIT licence; see [LICENSE](LICENSE).

The emblems and colours are fan tributes to the Gundam Barbatos and to Ash's Project 19 skin in Apex Legends. This is an unofficial project, not affiliated with or endorsed by their owners or by Anthropic.
