import { Link } from '@tanstack/react-router'
import { Button } from "@/components/ui/button";
import { ShieldCheck, ChevronDown, Play, ArrowLeftRight } from "lucide-react";
import { ButtonGroup } from "./ui/button-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { DISCORD_BOT_INVITE_URL, DISCORD_INVITE_URL_, GITHUB_REPO_URL } from "@/lib/constants";
import { DiscordIcon } from "@/components/icons";
import { HeroPot } from "@/components/hero-pot";
import { HeroMock } from "@/components/hero-mock";


export function Hero() {
  const flipSwitchClass =
    "cursor-pointer items-center gap-1.5 rounded-full border border-foreground/25 bg-surface-hover px-3 py-1.5 text-sm font-semibold text-foreground shadow-lg transition hover:opacity-90 active:scale-95";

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
              <span className="mb-3 block text-xl tracking-normal text-muted-foreground md:text-2xl">Honeypot Bot</span>{" "}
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

          {/* Right: the flippable hero visual (pot / mockup) */}
          <div className="relative flex items-center justify-center col-span-2 max-sm:hidden lg:col-span-1">
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <div className="size-72 rounded-full opacity-60 sm:size-80 sm:opacity-75 lg:size-100 lg:opacity-100 bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_26%,transparent),transparent_70%)] dark:bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_68%)]" />
            </div>

            {/* Flippable hero visual (xl only): simple big pot in front,
                channel mockup on the back — toggled by the floating
                Example button, pure CSS checkbox flip (globals.css) */}
            <input
              id="hero-demo-flip"
              type="checkbox"
              aria-label="Show example"
              className="hero-demo-toggle sr-only"
            />
            <div className="hero-flip-scene relative w-full xl:-my-15 xl:h-[25.75rem] xl:max-w-md">
              <div className="hero-flip-inner">
                <div className="hero-flip-face hero-flip-front flex items-center justify-center xl:absolute xl:inset-0">
                  <div className="relative">
                    <HeroPot width={280} height={280} imgClassName="relative drop-shadow-2xl" />
                    <label
                      htmlFor="hero-demo-flip"
                      className={`absolute -top-3 -right-12 z-10 hidden xl:inline-flex ${flipSwitchClass}`}
                    >
                      <Play className="size-3.5" /> Show Demo
                    </label>
                  </div>
                </div>
                <div className="hero-flip-face hero-flip-back hidden items-center justify-center max-xl:hidden xl:absolute xl:inset-0 xl:flex">
                  <HeroMock />
                  <label
                    htmlFor="hero-demo-flip"
                    className={`absolute -top-3 -right-3 z-30 inline-flex ${flipSwitchClass}`}
                  >
                    <ArrowLeftRight className="size-3.5" /> Show Pot
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

