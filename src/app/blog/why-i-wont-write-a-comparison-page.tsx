import { createFileRoute } from '@tanstack/react-router'
import { BlogPostLayout, getBlogPostMeta } from '@/components/blog/page'
import {
  DocsLi,
  DocsLink,
  DocsOl,
  DocsP,
  DocsSection,
  DocsSubheading,
  DocsUl,
} from '@/components/docs/markdown'
import { buildHead } from '@/lib/utils'
import { APP_URL } from '@/lib/constants'

const meta = getBlogPostMeta('why-i-wont-write-a-comparison-page')

const title = `${meta.title} - Honeypot`
const description = meta.description
const url = `${APP_URL}/blog/why-i-wont-write-a-comparison-page`

export const Route = createFileRoute('/blog/why-i-wont-write-a-comparison-page')({
  component: RouteComponent,
  head: () => buildHead({ title, description, url, type: 'article', publishedTime: meta.dateCanonical, author: 'RiskyMH' }),
})

function RouteComponent() {
  return (
    <BlogPostLayout meta={meta}>
      <DocsP>
        I won't write a comparison page for Honeypot. Not one that ranks it first, and not one that ranks anyone else.
      </DocsP>

      <DocsP>
        That's a choice. <DocsLink href="https://honeypot.riskymh.dev">Honeypot</DocsLink> is one of the most widely used honeypot bots on Discord, so a "best honeypot bot" page from me would get read, linked in servers, and picked up by search. Honestly, it would be easy to write, and I already know which bot would come out on top. That's the problem.
      </DocsP>

      <DocsP>
        This post is my reasoning. It's also a guide to reading the comparisons other people write, because they're everywhere in software, and in Discord bots especially. Search for almost any kind of bot and a "best X in 2026" page is one of the first things you'll find. The problem isn't who writes them, it's what the format quietly does, and why I'd rather stay out of it.
      </DocsP>
      
      <DocsP>
        These decisions are what interest me, because they can have more influence on the result than the products themselves.
      </DocsP>

      <DocsSection id="a-comparison-is-a-chain-of-choices" title="A comparison is a chain of choices">
        <DocsP>
          Every comparison, fair or not, is built the same way. Someone decides what question it answers. They pick the criteria. They gather evidence on each product. They decide how much each criterion matters. Then they reach a verdict.
        </DocsP>

        <DocsP>
          Every step is a judgment call, and each one shapes the result before the next begins. Two honest people can make different calls and crown different winners. That isn't a failure. It's what comparing is.
        </DocsP>

        <DocsP>
          A fair comparison makes those calls from the reader's side. It starts from what someone needs a tool to do, picks criteria that matter for that job, checks every product the same way, and shows its weights so the reader can disagree. A lopsided one often runs the chain backwards, starting from the winner, and usually nobody meant it to.
        </DocsP>

        <DocsP>
          From the outside, the two look the same. Both have a table, both cite sources, both end with a verdict. The finished page doesn't show you which direction the choices were made in. It also doesn't show you how fast it goes out of date, and bots ship updates constantly.
        </DocsP>
      </DocsSection>

      <DocsSection id="nobody-is-checking" title="Nobody is checking">
        <DocsP>
          Other fields worked out a long time ago that people comparing things they have a stake in need rules. Journalists have codes like the <DocsLink href="https://www.spj.org/spj-code-of-ethics/">SPJ's</DocsLink> that ask them to disclose conflicts of interest. In the US, the FTC expects <DocsLink href="https://www.ftc.gov/legal-library/browse/policy-statements/statement-policy-regarding-comparative-advertising">comparative ads</DocsLink> to make the basis of the comparison clear, and Australia's ACCC has <DocsLink href="https://www.accc.gov.au/media-release/comparing-apples-with-apples-accc-report-on-the-comparator-website-industry-in-australia">called out comparison sites</DocsLink> that implied an independence they didn't have. A blog post comparing Discord bots sits outside all of that. There's no editor, no regulator, and nobody expecting the author to mention their own bot is in the table. Right now the only check on a comparison page is whoever's reading it.
        </DocsP>

        <DocsP>
          And authors lean without noticing. People value things they built more than identical things they didn't, which researchers call the <DocsLink href="https://dash.harvard.edu/entities/publication/73120378-ce76-6bd4-e053-0100007fdf3b">IKEA effect</DocsLink>. You know your own bot in detail and the others from a skim, and you believe yours is better or you'd be building something else. No bad intent needed.
        </DocsP>
      </DocsSection>

      <DocsSection id="where-the-lean-hides" title="Where the lean hides">
        <DocsP>
          If you know where to look, you can usually tell which direction the choices went. There are six places to check.
        </DocsP>

        <DocsSubheading id="in-the-table" title="In the table" />
        <DocsP>
          People trust tables because they look like data. But the most important decision in a table is which rows exist, and you never see the rows that were left out.
        </DocsP>
        <DocsP>
          Pick rows your product wins and you've chosen the winner before filling in a cell. Add rows for jobs a competitor deliberately doesn't do and their focus reads as a gap. A row like "on the free plan" scores a product with no paid plan by a system it doesn't use. Split one of your features into three rows and you collect three checkmarks for one thing.
        </DocsP>
        <DocsP>
          Then there's "not listed". Most comparisons are built from each product's website, so "not listed" means the author didn't find it. That's a fair thing to write. It stops being fair once it's counted as a weakness.
        </DocsP>

        <DocsSubheading id="in-the-overall-row" title="In the overall row" />
        <DocsP>
          Done honestly, an overall score is a summary of weights. The author says what matters and how much, scores each product, and shows the working, so a reader who cares about different things can redo the math. Often the most honest version skips a single winner entirely and says who each option suits.
        </DocsP>
        <DocsP>
          Done badly, it's one bold "Winner" with no weights shown, and everyone else gets a short label like "single purpose" or "limited" instead of a score. You can't see how the result was reached, so you can't argue with it. Change the weights and the winner can change too, as any <DocsLink href="https://pressbooks.pub/decisions/chapter/11-3">decision analysis textbook</DocsLink> will show, which is why showing them matters.
        </DocsP>

        <DocsSubheading id="in-the-writing" title="In the writing" />
        <DocsP>
          The paragraphs around a table do as much work as the table, and they're harder to point at. Look at how much space each product gets. If the author's product gets its own sections, feature lists and a setup guide, and everyone else gets a paragraph, the page has ruled before you reach the verdict. Headings do it too. "Where it falls short next to us" under every competitor frames each one as a lesser version of the author's.
        </DocsP>
        <DocsP>
          Watch for reasons that get quoted and then ignored. A competitor's docs explain a feature was left out on purpose, and the comparison mentions that and still lists it as a flaw.
        </DocsP>

        <DocsSubheading id="in-the-numbers" title="In the numbers" />
        <DocsP>
          Numbers feel objective, which is exactly why they need the most care. A bigger user count might mean a bot has been around longer, been promoted more, or is included in more templates. It doesn't say it's better for your server. I'll admit the top of this post does it too: saying Honeypot is widely used is true, and tells you nothing about whether it's right for you. Review scores, feature counts and uptime figures work the same way. Ask what was counted, over what period, and out of how many.
        </DocsP>
        <DocsP>
          Qualitative claims have the opposite problem. "Easy to set up" and "reliable" are things people genuinely care about, but they're judgments, and a page that states them like measurements has dressed an opinion up as data. The honest way to give people data is to keep the two apart. Say what was measured and how, show the raw figures with a date on them, then label the judgment as a judgment and give the reason for it. That still won't make it objective. It just lets the reader see where the measuring stopped and the opinion started.
        </DocsP>

        <DocsSubheading id="in-what-was-tested" title="In what was tested" />
        <DocsP>
          Every comparison measured something, and what it measured decides what it found. Reading each product's website measures documentation, not software, so a bot with sprawling docs and a bot with tight ones get scored on how they write. A quick first look favours whichever is easiest to set up. Weeks on a busy server favour whichever is most reliable. Neither is wrong, but a page should say which one it did.
        </DocsP>

        <DocsSubheading id="in-what-ai-reads" title="In what AI reads" />
        <DocsP>
          This is where it matters most now.
        </DocsP>
        <DocsP>
          Plenty of people don't read comparison pages anymore. They ask an AI, and it reads the pages for them. That's true even if you never open a chatbot. A plain Google search now often puts an AI Overview, written by Google's Gemini models, above the actual results, summarising whatever pages it found. If a vendor's "best X" page ranks, its conclusion can be the first thing you read, in Google's voice instead of the vendor's.
        </DocsP>
        <DocsP>
          Writing pages to win those summaries has a name, generative engine optimisation, and <DocsLink href="https://arxiv.org/abs/2311.09735">research on it</DocsLink> found that how a page is written can change how often AI answers cite it. Once you know the shape, it's easy to spot:
        </DocsP>
        <DocsUl>
          <DocsLi>
            <strong>The title is the answer.</strong> "X is the best Y in 2026" is a sentence an AI can lift whole.
          </DocsLi>
          <DocsLi>
            <strong>The first line repeats it</strong>, so any excerpt carries the conclusion.
          </DocsLi>
          <DocsLi>
            <strong>The FAQ is search queries with branded answers.</strong> "Is there a free Y?" gets answered with one product's name.
          </DocsLi>
          <DocsLi>
            <strong>The claim is repeated everywhere</strong>, in titles, descriptions and headings, so an AI meets it again and again.
          </DocsLi>
          <DocsLi>
            <strong>Gaps do more damage.</strong> A person might click through to a competitor's docs. An AI summary usually won't, so "not listed" quietly becomes "doesn't have".
          </DocsLi>
        </DocsUl>
        <DocsP>
          The worst part is what gets lost on the way. Someone reading a vendor's page can see whose site they're on. An AI summary usually drops who wrote it and keeps the conclusion, so a lean a careful reader might have caught gets repeated as plain fact.
        </DocsP>
      </DocsSection>

      <DocsSection id="reading-one-without-doing-homework" title="Reading one without doing homework">
        <DocsP>
          You don't need to research every bot to read a comparison well. A few quick checks catch most of it:
        </DocsP>
        <DocsUl>
          <DocsLi>
            <strong>Whose site is it on?</strong> If the winner made the page, read it as an ad.
          </DocsLi>
          <DocsLi>
            <strong>Did every bot get about the same space?</strong> If not, you already know the verdict.
          </DocsLi>
          <DocsLi>
            <strong>Would the "weaknesses" actually matter to your server?</strong>
          </DocsLi>
          <DocsLi>
            <strong>Do the numbers say what they're counting?</strong> More users isn't the same as better.
          </DocsLi>
          <DocsLi>
            <strong>Got the answer from AI?</strong> Click its source and see who wrote it.
          </DocsLi>
          <DocsLi>
            <strong>Still unsure?</strong> Add the bots to a test server. It takes minutes, and it beats any table.
          </DocsLi>
        </DocsUl>
      </DocsSection>

      <DocsSection id="why-i-wont-write-one" title="Why I won't write one">
        <DocsP>
          Back to that choice. If I published "the best Discord honeypot bot" tomorrow, it would rank, get shared in servers, and get quoted in AI summaries. That reach is exactly the reason not to. A page from one of the biggest bots in the space doesn't read as one opinion. It reads as the answer.
        </DocsP>

        <DocsP>
          It is easy to misrepresent data here. You do not need bad intent to do it. You pick rows you win. You skip rows you lose. The page looks fair. The winner is still shaped by your choices.
        </DocsP>

        <DocsP>
          I feel the temptation to fix this. I could write a careful comparison myself. I could try to set the record straight. But that would not break the cycle. It would just add my own page to it. My choices would still decide the winner. Readers would still have to trust me.
        </DocsP>

        <DocsSubheading id="i-know-where-i-would-lean" title="I know where I would lean" />
        <DocsP>
          If I built that table, I'd reach first for price (free, no limits), open source, and "does one job". Those are real strengths, and I'd pick them because I know I win them. I'd be tempted to skip the rows where I lose: a web dashboard, configuration breadth, and anything bundled around the main job. Honeypot is set up with slash commands, so if you want a dashboard, that's a real gap.
        </DocsP>
        <DocsP>
          I also hold a bias I can't write my way out of. I think tools work better when they do fewer things well, and I built Honeypot around that. Every choice in the chain would lean toward it, and I doubt I'd catch them all. I'd probably end up with Honeypot on top and a straight face, which is the whole problem.
        </DocsP>

        <DocsSubheading id="a-fair-one-needs-research-i-cant-honestly-do" title="A fair one needs research I can't honestly do" />
        <DocsP>
          Doing it properly means running every bot in a real server, on every plan, testing settings instead of reading about them, sending each maker the draft, and rechecking every few months for as long as the page is up. Even with the time, I'm not a reliable source on how other bots work. I'd be writing someone else's documentation from a skim, worse than they would, with my name on it as if it were authoritative.
        </DocsP>

        <DocsSubheading id="its-apples-to-corn-on-the-cob" title="It's apples to corn on the cob" />
        <DocsP>
          Honeypot does one thing. Most bots with a honeypot feature are bigger products where it's one feature among many, like ticket bots, moderation suites and invite trackers. There's no fair way to set one feature of a large product against the whole of a small one.
        </DocsP>
        <DocsP>
          That leaves two ways to build the table. Measure the whole bundle and the bigger bots win, which is accurate but answers a question I'm not asking. Or narrow it to the one job they share: does it catch the account, clear its messages, leave staff alone, and tell the person what happened? Narrow it that far and the real differences shrink to matters of taste, and the page ends up saying very little.
        </DocsP>
        <DocsP>
          The fair version is too small to be useful. Any version big enough to be useful is one where I picked the scope, and picking the scope is picking the winner.
        </DocsP>

        <DocsSubheading id="so-how-should-you-judge-honeypot" title="So how should you judge Honeypot?" />
        <DocsP>
          The same way you'd judge anything else: against your own server. Honeypot sits alongside a lot of other options, from <DocsLink href="/blog/how-discord-spam-detection-works#keyword-and-link-filters-automod">Discord's own AutoMod</DocsLink> to verification bots, other honeypot bots, and all-in-one moderation suites.
        </DocsP>
        <DocsP>
          I don't expect every server to choose Honeypot, and I don't think every server should. If you already run a moderation suite that handles your spam reliably, adding another bot might not make sense. If you want a dedicated honeypot without a pile of unrelated features, that's the problem I built Honeypot to solve. Both are reasonable choices.
        </DocsP>
        <DocsP>
          What I can do is make it easy to check. The <DocsLink href="/docs">docs</DocsLink> explain what it does and why, including the trade-offs, like <DocsLink href="/docs/how-it-works">why it removes accounts instead of muting them</DocsLink>. The <DocsLink href="https://github.com/RiskyMH/honeypot">source code</DocsLink> is public, so you don't have to take my word for what it deletes, ignores or logs. You can also see how it deals with the fiddly parts, like Discord's rate limits, race conditions, and bans that don't always clear every message, which I wrote about in <DocsLink href="/blog/why-im-not-worried-about-spam-bots-getting-smarter">Why I'm Not Worried About Spam Bots Getting Smarter</DocsLink>. If something I've written is wrong, open an issue or tell me in the support server. I'd rather fix it in public.
        </DocsP>
        <DocsP>
          And if you want to compare it yourself, put Honeypot in a test server next to whatever else you're considering, and ask each one the same few things:
        </DocsP>
        <DocsOl>
          <>What happens to someone who gets caught, and can they get back in if it was a mistake?</>
          <>Could it ever act on my staff?</>
          <>What does it delete, and what does it keep?</>
          <>What permissions does it need?</>
          <>What does it cost, and can I see the code?</>
        </DocsOl>
        <DocsP>
          A comparison page asks you to trust the author's choices. I'd rather show you mine and let you make your own.
        </DocsP>
      </DocsSection>
    </BlogPostLayout>
  )
}
