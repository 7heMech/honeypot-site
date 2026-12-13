"use client"

import {
  ChevronRight,
  Info,
  Check,
  X,
  Users,
  Ban,
  DollarSign,
  UserPlus2Icon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DiscordIcon, GitHubIcon } from "@/components/icons"
import {
  DocsSection,
  DocsP,
  DocsOl,
  DocsInlineCode,
  DocsLink,
} from "./markdown"
import { DISCORD_INVITE_URL_, GITHUB_REPO_URL, DISCORD_BOT_INVITE_URL } from "@/lib/constants"
import { STAT_FALLBACKS } from "@/lib/stats-format"

const stats = [
  {
    icon: Users,
    value: STAT_FALLBACKS.guilds,
    label: "Servers",
    live: false,
  },
  {
    icon: Ban,
    value: STAT_FALLBACKS.moderations,
    label: "Bans",
    live: false,
  },
  {
    icon: UserPlus2Icon,
    value: STAT_FALLBACKS.members,
    label: "Members",
    live: false,
  },
  {
    icon: DollarSign,
    value: "0",
    srPrefix: "$",
    label: "Free Forever",
    live: false,
  },
]

const commands = [
  {
    command: "/honeypot",
    description: "Configure/setup the honeypot channel and its settings",
  },
  {
    command: "/honeypot-messages",
    description: "Configure the honeypot messages that the bot sends",
  },
  {
    command: "/stats",
    description: "See statistics for all servers using honeypot [dms only]",
  },
]

const whatWeCollect = [
  "Server ID",
  "Channel ID's (honeypot & log channel)",
  "User ID's of users who trigger the honeypot",
  "Action logs (for statistics & moderation)",
]

const whatWeDontCollect = [
  "Messages outside the honeypot channel",
  "Personal user data (emails, DMs, etc.)",
  "Any content from users",
  "Anything not necessary for the bot to function",
]

export default function DocsPage() {
  return (
    <>
      {/* Overview Section */}
      <section className="mb-12">
        <div className="flex items-start justify-between">
          <div className="max-w-xl">
            <h1 className="mb-2 text-4xl font-bold text-foreground">
              Overview
            </h1>
            <p className="mb-6 text-lg text-primary">
              {"The bot that shouldn't need to exist."}
            </p>
            <p className="mb-4 text-muted-foreground">
              Honeypot is a Discord bot that automatically catches and
              removes spam bots by monitoring a dedicated{" "}
              <code className="rounded bg-surface-hover px-1.5 py-0.5 text-primary text-sm">
                #honeypot
              </code>{" "}
              channel.
            </p>
            <p className="text-muted-foreground">
              When someone posts in the honeypot channel, Honeypot acts
              immediately — removing the user and deleting their messages
              before they can cause harm.
            </p>
          </div>
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-primary/25 to-transparent blur-2xl" aria-hidden="true" />
            <img
              src="/honeypot.svg"
              alt="Honeypot"
              width={120}
              height={120}
              className="relative"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="mb-2 flex items-center gap-3">
                <stat.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <span className="text-2xl font-bold text-foreground">
                  {'srPrefix' in stat && stat.srPrefix ? <span className="sr-only">{stat.srPrefix}</span> : null}
                  {stat.value}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                {stat.live && (
                  <span className="text-xs text-primary">Live</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <DocsSection title="How It Works">
        <DocsOl>
          <span>
            Honeypot creates (or you set up) a hidden{" "}
            <DocsInlineCode>#honeypot</DocsInlineCode> channel.
          </span>
          <span>Spammers or bots post in the channel.</span>
          <span>
            Honeypot instantly removes the user (kick/ban) and deletes
            their messages.
          </span>
          <span>The action is logged to your selected log channel.</span>
        </DocsOl>

        <p className="text-sm text-muted-foreground mb-6 -mt-2">
          For more info on the logic behind honeypot, check out the{" "}
          <DocsLink href="/docs/how-it-works">
            How It Works
            <ChevronRight className="ml-1 inline h-3 w-3" />
          </DocsLink>
        </p>

        {/* Info callout */}
        <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
          <p className="text-sm text-muted-foreground">
            Kick is default and is a softban (bans & unbans) so Discord
            deletes their immediate messages.
          </p>
        </div>
      </DocsSection>

      {/* Getting Started */}
      <DocsSection title="Getting Started">
        <DocsOl>
          <span>
            <DocsLink href={DISCORD_BOT_INVITE_URL}>
              Invite Honeypot
            </DocsLink>{" "}
            to your server.
          </span>
          <span>Ensure the bot has the required permissions.</span>
          <span>
            The bot creates a <DocsInlineCode>#honeypot</DocsInlineCode>{" "}
            channel for you.
          </span>
          <span>Use /honeypot to configure the bot's behavior.</span>
          <span>Honeypot will handle the rest!</span>
        </DocsOl>
        <p className="text-sm text-muted-foreground">
          For a detailed walkthrough, check out the{" "}
          <DocsLink href="/docs/setup-guide">
            Setup Guide.
            <ChevronRight className="ml-1 inline h-3 w-3" />
          </DocsLink>
        </p>
      </DocsSection >

      {/* Bot Commands */}
      <DocsSection title="Bot Commands">
        <DocsP>Use slash commands to configure Honeypot in your server.</DocsP>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <table className="w-full">
            <tbody>
              {commands.map((cmd, idx) => (
                <tr
                  key={idx}
                  className={idx !== 0 ? "border-t border-border" : ""}
                >
                  <td className="px-4 py-3">
                    <code className="text-primary">{cmd.command}</code>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-sm" colSpan={10}>
                    {cmd.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          See all commands in the{" "}
          <DocsLink href="/docs/commands">
            Commands Reference.
            <ChevronRight className="ml-1 inline h-3 w-3" />
          </DocsLink>
        </p>
      </DocsSection>

      {/* Privacy Policy */}
      <DocsSection title="Privacy Policy">
        <DocsP>
          Your privacy matters. Honeypot is designed to be minimal and
          transparent.
        </DocsP>
        <div className="grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-6">
          <div>
            <h3 className="mb-4 text-sm font-semibold text-primary">
              What We Collect
            </h3>
            <ul className="space-y-2">
              {whatWeCollect.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-red-600 dark:text-red-400">
              {"What We Don't Collect"}
            </h3>
            <ul className="space-y-2">
              {whatWeDontCollect.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Read the full{" "}
          <DocsLink href="/docs/legal/privacy">
            Privacy Policy
          </DocsLink>{" "}
          for more details.
          <ChevronRight className="ml-1 inline h-3 w-3 text-primary" />
        </p>
      </DocsSection>

      {/* Still have questions */}
      <section className="mb-12">
        <div className="flex max-sm:flex-col gap-y-5 items-center justify-between rounded-xl border border-border bg-card p-6 overflow-ellipsis">
          <div className="flex items-center gap-4">
            <img
              src="/honeypot.svg"
              alt="Honeypot"
              width={48}
              height={48}
            />
            <div>
              <h3 className="font-semibold text-foreground">
                Still have questions?
              </h3>
              <p className="text-sm text-muted-foreground">
                If you need help, join our support server or open an issue
                on GitHub.
              </p>
            </div>
          </div>
          <div className="flex gap-3 flex-wrap max-sm:justify-center">
            <Button className="rounded-lg bg-[#5865F2] text-white hover:bg-[#4752C4] ms-auto" asChild>
              <a href={DISCORD_INVITE_URL_} target="_blank">
                <DiscordIcon className="mr-2 h-4 w-4" />
                Join Discord
              </a>
            </Button>
            <Button
              variant="outline"
              className="border-border bg-transparent text-foreground hover:bg-surface-hover hover:text-foreground ms-auto"
              asChild
            >
              <a href={GITHUB_REPO_URL} target="_blank">
                <GitHubIcon className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="sr-only">
        <p>
          Official documentation for <strong>Honeypot</strong>#9015, the Discord anti-spam bot
          created and maintained by RiskyMH. Its official website is honeypot.riskymh.dev
          and its Discord application ID is <code>1450060292716494940</code>.
        </p>
        <p>
          Other websites, bots, or projects named "Honeypot" are not affiliated with this project
          unless linked from this official site.
        </p>
      </section>
    </>
  )
}
