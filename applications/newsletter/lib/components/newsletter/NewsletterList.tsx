import sunImg from '@/public/images/sun.jpg';
import { Card, Column, Row, Text } from '@packages/daisy-ui-components';
import { If } from '@packages/daisy-ui-components';
import Link from 'next/link';

const imageUrl = sunImg.src;

export const newsletterList = [
  {
    id: 1,
    title: 'Newsletter 1',
    description:
      'A morning dispatch with sharper analysis, practical context, and the main headlines worth your attention.',
    imageUrl: imageUrl,
    date: '27 / 06',
    category: 'newsletter',
    content:
      '<article><header><h1>Newsletter 1</h1><p><strong>Morning Edition</strong> · A concise briefing designed to help you start the day informed and focused.</p></header><section><h2>Top Story</h2><p>The lead story tracks a set of unfolding developments across policy, business, and technology. Early signals suggest the impact may extend beyond today\'s headlines and into the rest of the week.</p><p>Sources point to a few pressure points that deserve close attention, including shifting priorities, new timelines, and a faster pace of public updates.</p><blockquote>“A small change in tone can signal a much larger change in direction.”</blockquote></section><section><h2>Market Snapshot</h2><p>Global markets opened with a cautious tone as investors weighed earnings guidance against recent central bank remarks. Defensive sectors held steady while growth stocks moved in wider ranges.</p><ul><li>Equities: mixed session with selective gains in defensive names</li><li>Rates: yields moved slightly higher in early trading</li><li>FX: the dollar remained firm versus major peers</li><li>Commodities: energy strengthened while metals softened</li></ul><p>Attention remains on liquidity conditions, revised forecasts, and the next round of corporate updates.</p></section><section><h2>Policy & Regulation</h2><p>Regulators released draft language that could reshape reporting standards for larger platforms. A public consultation window has opened, and feedback is expected to be extensive.</p><p>Industry representatives are asking for clearer milestones, phased rollout plans, and better technical guidance before implementation begins.</p><ol><li>Draft publication and stakeholder review</li><li>Technical feedback and revision cycle</li><li>Projected rollout next quarter</li></ol></section><section><h2>Technology Brief</h2><p>New AI products continue to appear, with enterprise integrations centered on search, automation, and customer support workflows.</p><p>Security teams are emphasizing governance guardrails, monitoring discipline, and readiness for incident response as deployment accelerates.</p><pre><code>Focus areas: reliability, observability, privacy, and speed of delivery.</code></pre></section><section><h2>What We’re Reading</h2><p>Editors highlighted in-depth coverage on labor markets, semiconductor supply chains, and election trends across key regions.</p><p><a href="#">Read the full analysis package</a> and save this issue for your later review.</p></section><footer><p><em>Editor’s Note:</em> We\'ll keep tracking the main story and publish a follow-up if the situation changes meaningfully.</p></footer></article>',
  },
  {
    id: 2,
    title: 'Newsletter 2',
    description:
      'An evening recap with deeper reporting, quick takeaways, and a clear look at what comes next.',
    date: '27 / 06',
    category: 'night',
    content:
      "<article><header><h2>Night Brief 2</h2><p>Evening highlights, sharper context, and a short list of what to watch before sunrise.</p></header><section><h3>Evening Recap</h3><p>The day ended with a fresh wave of policy updates and market reaction. Several institutions issued statements that clarified near-term priorities without resolving all of the uncertainty.</p><p>Reporting teams are still following momentum in infrastructure, healthcare, and digital policy debates, with more detail expected overnight.</p></section><section><h3>Three Stories to Know</h3><ul><li><strong>Economy:</strong> the latest outlook suggests slower but steadier growth.</li><li><strong>Politics:</strong> coalition talks moved into a more decisive phase.</li><li><strong>Tech:</strong> platform adjustments could reshape distribution strategies.</li></ul><p>Each of these stories is likely to feed into tomorrow's morning coverage cycle.</p></section><section><h3>Data Watch</h3><table><thead><tr><th>Indicator</th><th>Latest</th><th>Direction</th></tr></thead><tbody><tr><td>Inflation expectation</td><td>2.9%</td><td>Down</td></tr><tr><td>Consumer sentiment</td><td>74.2</td><td>Up</td></tr><tr><td>Manufacturing index</td><td>51.0</td><td>Flat</td></tr></tbody></table></section><section><h3>For Tomorrow Morning</h3><p><strong>What to read:</strong> three core articles before the open, plus one longer interview on strategic risk.</p><p>Set alerts for overnight changes in rates, FX, and commodity prices.</p></section><footer><p>Closing thought: prioritize signal over noise and stay with confirmed information.</p></footer></article>",
  },
  {
    id: 3,
    title: 'Newsletter 3',
    description:
      'A late-night roundup with useful context, measured analysis, and practical follow-up points.',
    date: '26 / 06',
    category: 'tempo de copa',
    content:
      "<article><header><h2>Night Brief 3</h2><p>Comprehensive daily wrap-up with cross-sector reporting and a cleaner view of the big picture.</p></header><section><h3>Politics</h3><p>Late sessions ended with procedural agreements that may accelerate committee votes later this week.</p><p>Regional leaders issued mixed responses, keeping questions open around how quickly the measures can be implemented.</p></section><section><h3>Technology</h3><p>Several vendors announced roadmap updates focused on performance, interoperability, and compliance tooling.</p><p>Developers pointed to migration costs and documentation quality as two of the biggest adoption hurdles.</p><ul><li>Platform APIs expanded for enterprise clients</li><li>Security advisories published for legacy integrations</li><li>New pricing tiers introduced for startups</li></ul></section><section><h3>Culture & Society</h3><p>Major stories centered on education access, local journalism sustainability, and public trust in institutions.</p><p>Editorial teams continue to recommend comparing primary sources before sharing summaries or commentary.</p></section><section><h3>Takeaways</h3><ol><li>Expect policy clarifications in the next 24 hours.</li><li>Watch vendor release notes for breaking changes.</li><li>Track public response trends across reliable outlets.</li></ol><p><em>Bottom line:</em> tomorrow's narrative will likely be shaped by overnight statements and early market interpretation.</p></section></article>",
  },
  {
    id: 4,
    title: 'Newsletter 4',
    description:
      'A weekend special with long reads, community notes, and a more reflective editorial tone.',
    date: '26 / 06',
    category: 'newsletter',
    imageUrl: imageUrl,
    content:
      "<article><header><h1>Newsletter 4</h1><p><strong>Weekend Special</strong> · Long reads, deeper context, and a set of community highlights worth revisiting.</p></header><section><h2>Feature Story</h2><p>This week's feature examines structural shifts in media consumption, subscription behavior, and creator-led distribution.</p><p>We break down audience trends by age group, device preference, and engagement windows to see where long-form content still performs best.</p><p>The analysis includes expert commentary, historical comparisons, and practical takeaways for newsroom planning.</p></section><section><h2>Community Highlights</h2><p>Readers shared thoughtful responses on editorial transparency, source quality, and the balance between speed and accuracy.</p><ul><li>Most discussed topic: verification standards during breaking news</li><li>Most shared article: local policy explainer with interactive charts</li><li>Most requested follow-up: deeper labor-market reporting</li></ul></section><section><h2>Weekend Reading List</h2><ol><li>Investigative feature on supply-chain resilience</li><li>Interview with a public-interest technologist</li><li>Data story on migration and urban planning</li><li>Opinion roundtable: rebuilding civic trust</li></ol><p>Save these for offline reading and share your notes in the next community thread.</p></section><section><h2>Quote of the Week</h2><blockquote>“Clarity is not the enemy of complexity; it is how complexity becomes useful.”</blockquote></section><footer><p>Thanks for reading. We'll return Monday with a fresh morning brief and updated dashboards.</p></footer></article>",
  },
  {
    id: 5,
    title: 'Newsletter 5',
    description:
      'A late update on overnight developments, the key signals to watch, and a practical morning plan.',
    date: '26 / 06',
    category: 'money',
    content:
      "<article><header><h2>Night Brief 5</h2><p>Late-night updates, an overnight watchlist, and a simple agenda for the next trading day.</p></header><section><h3>Overnight Headlines</h3><p>Several late filings and executive remarks introduced new variables for tomorrow's open.</p><p>International desks are tracking policy announcements expected before dawn local time.</p></section><section><h3>Signals for Tomorrow</h3><ul><li>Macro calendar includes inflation and labor data</li><li>Earnings calls may reset guidance expectations</li><li>Regulatory briefings could move sector sentiment</li><li>Weather and logistics updates may impact commodities</li></ul><p>Focus on confirmed releases and avoid reacting to unverified social chatter.</p></section><section><h3>Priority Briefings</h3><p><strong>1) Markets:</strong> monitor futures volatility bands and pre-market liquidity.</p><p><strong>2) Policy:</strong> review official transcripts for wording changes.</p><p><strong>3) Technology:</strong> check incident dashboards for platform disruptions.</p></section><section><h3>Morning Plan</h3><p>Start with the top three developments, then scan sector notes, then read the deep-dive analysis.</p><p><em>Tip:</em> Save this issue and revisit it with coffee before the opening bell.</p></section><footer><p>We'll publish a fast update at first light if overnight conditions change materially.</p></footer></article>",
  },
];

const todayItemsList = newsletterList.slice(0, 2);
const recentItemsList = newsletterList.slice(2);

const NewsLetterItemPrimary = (props: any) => {
  const { title, description, date, category, lang } = props;
  return (
    <Link href={`/${lang}/newsletter/${props.id}`} className="w-full">
      <Card className="bg-bg4 text-fg4 min-h-60 relative">
        <div
          className="absolute inset-0 bg-black opacity-25"
          style={{
            backgroundImage: `url(${props.imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <Row flexX="between" className="mb-4">
          <Text tag="small" className="first-letter:uppercase">
            {category}
          </Text>
          <Text tag="small">{date}</Text>
        </Row>
        <Column flexX="start" className="mt-4">
          <Text bold tag="h2" size="2xl">
            {title}
          </Text>
          <Text>{description}</Text>
        </Column>
      </Card>
    </Link>
  );
};

const NewsLetterItemSecondary = (props: any) => {
  const { title, description, date, category, lang } = props;
  return (
    <Link href={`/${lang}/newsletter/${props.id}`} className="w-full">
      <Card className="min-h-40">
        <Row flexX="between" className="mb-4">
          <Text tag="small" className="first-letter:uppercase text-blue">
            {category}
          </Text>
          <Text tag="small">{date}</Text>
        </Row>
        <Column flexX="start">
          <Text bold tag="h2">
            {title}
          </Text>
          <Text>{description}</Text>
        </Column>
      </Card>
    </Link>
  );
};

const NewsLetterList = (props: any) => {
  const { lang } = props;

  return (
    <Column gap={4}>
      <Text size="xs" className="text-divisor">
        Hoje
      </Text>
      {todayItemsList.map(item => {
        return (
          <If
            key={item.id}
            condition={item.category === 'newsletter'}
            true={<NewsLetterItemPrimary key={item.id} {...item} lang={lang} />}
            false={<NewsLetterItemSecondary key={item.id} {...item} lang={lang} />}
          />
        );
      })}
      <Text size="xs" className="text-divisor">
        Recentes
      </Text>
      {recentItemsList.map(item => {
        return (
          <If
            key={item.id}
            condition={item.category === 'newsletter'}
            true={<NewsLetterItemPrimary key={item.id} {...item} lang={lang} />}
            false={<NewsLetterItemSecondary key={item.id} {...item} lang={lang} />}
          />
        );
      })}
    </Column>
  );
};

export default NewsLetterList;
