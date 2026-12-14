import { Link } from '@tanstack/react-router'
import { Button } from "@/components/ui/button";
import { ShieldCheck, Hash, X, Check, ChevronDown } from "lucide-react";
import { ButtonGroup } from "./ui/button-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { DISCORD_BOT_INVITE_URL, DISCORD_INVITE_URL_, GITHUB_REPO_URL } from "@/lib/constants";
import { DiscordIcon } from "@/components/icons";
import { HeroPot } from "@/components/hero-pot";


export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 sm:grid-cols-5 lg:grid-cols-2 lg:gap-16">
          {/* Left: the pitch, in ink. The one orange thing here is the button. */}
          <div className="max-w-xl col-span-3 lg:col-span-1">
            <div className="relative mx-auto mb-10 w-[35%] sm:hidden">
              <div className="absolute -inset-4 rounded-full bg-primary/15 blur-2xl dark:bg-primary/10" aria-hidden="true" />
              <div className="relative flex justify-center">
                <HeroPot width={120} height={120} orbitScale={0.5} imgClassName="relative" />
              </div>
            </div>

            <h1 className="text-5xl font-heading font-bold tracking-tight text-foreground md:text-6xl max-sm:text-center">
              The bot that
              <br />
              <span className="text-primary">catches bots.</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-sm:mx-auto text-balance max-sm:text-center">
              Honeypot is a Discord bot that automatically catches and removes
              spam bots by monitoring a dedicated{" "}
              <span className="font-medium text-primary">#honeypot</span> channel.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 max-sm:justify-center">
              <Button
                size="lg"
                asChild
                className="shrink"
              >
                <a
                  href={DISCORD_BOT_INVITE_URL}
                  target="_blank"
                >
                  <DiscordIcon className="mr-2 size-5" />
                  Invite Honeypot
                </a>
              </Button>
              <ButtonGroup>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="px-5 shrink"
                >
                  <Link
                    to="/docs/setup-guide"
                  >
                    Read the Guide
                  </Link>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      size="icon-lg"
                      variant="outline"
                      aria-label="More options"
                    >
                      <ChevronDown className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-50">
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="text-muted-foreground">Key Links:</DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                        <Link to="/docs">
                          Documentation
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <a
                          href={DISCORD_INVITE_URL_}
                          target="_blank"
                        >
                          Support Server
                        </a>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link
                          to="/docs/setup-guide"
                        >
                          Setup Guide
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <a
                          href={GITHUB_REPO_URL}
                          target="_blank"
                        >
                          GitHub
                        </a>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </ButtonGroup>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground max-sm:justify-center">
              <ShieldCheck className="size-4 shrink-0" />
              <span><a href={GITHUB_REPO_URL} className="underline-offset-4 hover:underline">Open source</a> • Actively maintained.</span>
            </div>
          </div>

          {/* Right: the pot, with the three moments that matter around it */}
          <div className="relative flex items-center justify-center col-span-2 max-sm:hidden lg:col-span-1 xl:me-20">
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <div className="size-100 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_26%,transparent),transparent_70%)] dark:bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_68%)]" />
            </div>

            <div className="relative z-10">
              <HeroPot width={280} height={280} imgClassName="relative drop-shadow-2xl" />

              {/* Spammer card */}
              <div className="hero-card hero-card-spammer absolute -right-8 -top-4 rounded-lg border border-border bg-card p-3 shadow-xl md:-right-50 max-xl:hidden">
                <div className="flex items-center gap-2">
                  <div className="flex size-8 items-center justify-center rounded-full bg-surface-hover text-lg">
                    🤖
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-medium text-foreground">
                        <span className="sr-only">{"Compromised Account "}</span>
                        Spammer
                      </span>
                      <span className="text-xs text-muted-foreground">#1337</span>
                    </div>
                    <p className="text-xs leading-snug text-muted-foreground">
                      Get some free crypto
                      <br />
                      from MrBeast! $$
                    </p>
                  </div>
                  <div className="ml-2 flex size-5 items-center justify-center rounded-full bg-red-500">
                    <X className="size-3 text-white" />
                  </div>
                </div>
              </div>

              {/* Honeypot response */}
              <div className="hero-card hero-card-ban absolute -right-4 top-26 rounded-lg border border-border bg-card p-3 ps-4 shadow-xl md:-right-46 max-xl:hidden">
                <div className="flex items-start gap-2">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">Honeypot</span>
                      <span className="flex items-center rounded bg-[#5865f2] px-1 py-px text-[10px] font-medium text-white">
                        <Check className="mr-1 size-3 self-center" /> APP
                      </span>
                    </div>
                    <p className="text-xs leading-snug text-muted-foreground">
                      User banned and
                      <br />
                      messages deleted.
                    </p>
                  </div>
                  <div className="ml-2 flex size-5 items-center justify-center rounded-full bg-green-500 my-auto">
                    <Check className="size-3 text-white" />
                  </div>
                </div>
              </div>

              {/* Channel card */}
              <div className="hero-card absolute -right-4 -bottom-4 rounded-lg border border-border bg-card p-2 px-2.5 shadow-xl md:-right-30 max-xl:hidden">
                <div className="flex items-center gap-2">
                  <div>
                    <span className="flex text-sm font-medium text-foreground">
                      <Hash className="mr-2 size-4 self-center text-primary" />
                      honeypot
                    </span>
                    <p className="flex text-xs leading-snug text-muted-foreground">
                      <span className="mr-3 size-3" />
                      {"Don't send messages"}
                      <br />
                      in this channel.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

