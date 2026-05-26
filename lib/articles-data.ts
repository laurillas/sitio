export interface Article {
  id: string
  slug: string
  image: string
  source: string
  sourceIcon: string
  sourceColor?: string
  time: string
  title: string
  description: string
  content: string
  category: string
  categoryColor: string
  readTime: string
  author: {
    name: string
    avatar: string
    role: string
  }
  publishedAt: string
  relatedArticles?: string[]
}

export const articles: Article[] = [
  {
    id: "1",
    slug: "verstappen-backs-alonso",
    image: "/photo.jpg",
    source: "Formula 1",
    sourceIcon: "F1",
    sourceColor: "bg-red-600",
    time: "3 hours ago",
    title: "'He deserves a lot more' Verstappen backs Alonso",
    description: "Max Verstappen believes his fellow two-time world champion Fernando Alonso \"deserves a lot more\" victories in Formula 1 and has backed the Spaniar...",
    content: `Max Verstappen has voiced his support for Fernando Alonso, stating that the two-time world champion "deserves a lot more" success in Formula 1.

The Red Bull driver, who is currently dominating the 2023 season, spoke highly of Alonso's abilities and his remarkable return to form this year with Aston Martin.

"Fernando is an incredible driver," Verstappen said in a press conference. "He's been so consistent this year, and it's great to see him back on the podium regularly. He deserves a lot more victories than he's had in recent years."

Alonso, who turns 42 in July, has been one of the standout performers of the season, securing multiple podium finishes and challenging for race wins. His partnership with Aston Martin has rejuvenated his career after difficult spells at McLaren and Alpine.

"What he's doing at his age is remarkable," Verstappen continued. "He's still one of the fastest drivers on the grid, and his racecraft is second to none. I have a lot of respect for him."

The Dutch driver also reflected on their battles on track, saying: "Racing against Fernando is always tough but fair. He knows exactly where to position his car, and you always have to be at your best to get past him."

Alonso has previously expressed his admiration for Verstappen, calling him one of the most talented drivers he's ever raced against. The mutual respect between the two champions has been evident throughout the season.

With Verstappen looking set to secure his third consecutive world title, the focus has turned to the battle for second place in the championship, where Alonso is very much in contention.`,
    category: "Sport",
    categoryColor: "text-red-500",
    readTime: "8 min read",
    author: {
      name: "James Mitchell",
      avatar: "/photo.jpg",
      role: "F1 Correspondent"
    },
    publishedAt: "2023-04-17T10:30:00Z",
    relatedArticles: ["2", "3"]
  },
  {
    id: "2",
    slug: "liverpool-hammer-leeds",
    image: "/photo.jpg",
    source: "BBC",
    sourceIcon: "BBC",
    sourceColor: "bg-red-600",
    time: "12 hours ago",
    title: "Liverpool hammer Leeds for first win in five games",
    description: "Mohamed Salah and Diogo Jota both scored twice as Liverpool claimed a first league win in five games by inflicting a second successive home hammering o...",
    content: `Liverpool returned to winning ways in emphatic style as they hammered Leeds United 6-1 at Anfield, ending a four-game winless run in the Premier League.

Mohamed Salah was the star of the show with a brace, while Diogo Jota also netted twice. Cody Gakpo and Darwin Nunez completed the rout as Liverpool produced their best attacking display in weeks.

The victory was a much-needed confidence boost for Jurgen Klopp's side, who had drawn their previous three league games and lost once. Leeds, meanwhile, slip deeper into relegation trouble after a second consecutive heavy defeat.

"We needed this," Klopp said after the match. "The boys have been working so hard, and it was just a matter of time before things clicked. Today everything came together."

Salah opened the scoring in the 15th minute with a trademark curling effort from the edge of the box. Jota doubled the lead shortly before half-time with a close-range header.

The floodgates opened in the second half. Salah added his second from the penalty spot after Gakpo was fouled in the area. Jota then scored his second with a well-placed finish before Gakpo got on the scoresheet himself.

Nunez rounded off the scoring in stoppage time, tapping in from close range after excellent work from Trent Alexander-Arnold down the right.

For Leeds, it was a nightmare afternoon that leaves them just two points above the relegation zone with six games remaining.`,
    category: "Sport",
    categoryColor: "text-red-500",
    readTime: "8 min read",
    author: {
      name: "Sarah Johnson",
      avatar: "/photo.jpg",
      role: "Football Reporter"
    },
    publishedAt: "2023-04-16T22:00:00Z",
    relatedArticles: ["1", "3"]
  },
  {
    id: "3",
    slug: "papua-kidnapped-nz-pilot",
    image: "/photo.jpg",
    source: "IDN Times",
    sourceIcon: "IDN",
    sourceColor: "bg-green-600",
    time: "April 17, 2023",
    title: "Papua: At least one killed in hunt for kidnapped NZ pilot",
    description: "At least one Indonesian soldier has been killed in a rebel attack while searching for a kidnapped New Zealand pilot in the Papua region, officials say...",
    content: `At least one Indonesian soldier has been killed in a rebel attack while security forces searched for a kidnapped New Zealand pilot in the remote Papua region, officials have confirmed.

The pilot, Philip Mehrtens, was taken hostage by the West Papua National Liberation Army (TPNPB) on February 7 when his small passenger plane landed at a remote airstrip in Nduga regency.

Indonesian military spokesman Colonel Herman Taryaman confirmed that one soldier died and another was wounded in a firefight with rebels on Monday. The incident occurred as troops were conducting search operations in the mountainous terrain.

"Our forces encountered armed rebel fighters while patrolling the area," Colonel Taryaman said. "Despite the setback, we remain committed to securing the safe release of the hostage."

The TPNPB has demanded that Indonesia recognize Papua's independence in exchange for releasing Mehrtens. Indonesia has rejected this demand, calling it "impossible to meet."

Negotiations for Mehrtens' release have stalled multiple times. The rebel group has released several videos showing the pilot alive but appearing distressed, surrounded by armed fighters.

International concern for Mehrtens' safety has grown as the standoff continues. New Zealand's Foreign Minister has called on Indonesia to prioritize diplomatic solutions over military action.

The Papua insurgency dates back to the 1960s when the region was incorporated into Indonesia following a controversial UN-supervised vote. The conflict has claimed thousands of lives over the decades.`,
    category: "Crime",
    categoryColor: "text-red-500",
    readTime: "8 min read",
    author: {
      name: "Ahmad Wijaya",
      avatar: "/photo.jpg",
      role: "Asia Correspondent"
    },
    publishedAt: "2023-04-17T08:00:00Z",
    relatedArticles: ["4", "5"]
  },
  {
    id: "4",
    slug: "israel-unclear-road-ahead",
    image: "/photo.jpg",
    source: "BBC",
    sourceIcon: "BBC",
    sourceColor: "bg-red-600",
    time: "April 15, 2023",
    title: "Jeremy Bowen: Israel's unclear road ahead",
    description: "Tensions between Israel and the Palestinians are on the rise once more, with hopes of peace and a two-state solution as far away as ever....",
    content: `The situation in the Middle East has taken another troubling turn, with tensions between Israel and the Palestinians reaching new heights in recent weeks.

Violence has flared in multiple locations, from Jerusalem to the West Bank, and the prospect of a peaceful resolution seems more distant than ever. The two-state solution, long championed by the international community, appears increasingly unrealistic to many observers.

Israel's current government, the most right-wing in the country's history, has taken a hardline approach to the Palestinian question. Settlement expansion in the West Bank has accelerated, and there have been numerous raids into Palestinian territories.

Meanwhile, Palestinian armed groups have stepped up attacks against Israeli targets. The cycle of violence has left dozens dead on both sides and shows no signs of abating.

International mediators have struggled to bring the two sides to the negotiating table. The United States, traditionally Israel's closest ally, has expressed concern about the direction of Israeli policy but has stopped short of applying significant pressure.

European nations have been more vocal in their criticism, but their influence in the region is limited. Arab states, some of which normalized relations with Israel in recent years, have largely remained silent.

For ordinary people on both sides, the situation is increasingly desperate. Israelis live with the constant threat of attack, while Palestinians face checkpoints, restrictions, and the reality of occupation.

The path forward remains unclear. Without serious engagement from international powers and a genuine commitment from both Israeli and Palestinian leaders, the conflict seems destined to continue.`,
    category: "Middle East",
    categoryColor: "text-red-500",
    readTime: "8 min read",
    author: {
      name: "Jeremy Bowen",
      avatar: "/photo.jpg",
      role: "Middle East Editor"
    },
    publishedAt: "2023-04-15T14:00:00Z",
    relatedArticles: ["3", "5"]
  },
  {
    id: "5",
    slug: "john-wick-chapter-4-streaming",
    image: "/photo.jpg",
    source: "Netflix",
    sourceIcon: "N",
    sourceColor: "bg-red-600",
    time: "12 minutes ago",
    title: "Where To Watch 'John Wick: Chapter 4'",
    description: "There's been no official announcement regarding John Wick: Chapter 4's streaming release. However, given it's a Lionsgate film, John Wick: Chapter 4 will eventually be released on Starz...",
    content: `John Wick: Chapter 4 has been a massive box office success, but fans who missed it in theaters are eager to know when they can watch it at home.

The fourth installment in the beloved action franchise starring Keanu Reeves has grossed over $400 million worldwide, making it the highest-grossing film in the series. Critics and audiences alike have praised its breathtaking action sequences and stunning visuals.

So when can you watch John Wick: Chapter 4 from the comfort of your couch?

**Theatrical Window**

The film is still performing well in theaters, so Lionsgate is likely to maintain its theatrical run for several more weeks. Typically, major releases have a theatrical window of 45-90 days before moving to home release.

**Digital Release**

Based on Lionsgate's previous release patterns, John Wick: Chapter 4 will likely be available for digital purchase and rental approximately 45-60 days after its theatrical debut. This would put the digital release sometime in May or June 2023.

**Streaming**

As a Lionsgate film, John Wick: Chapter 4 will eventually stream on Starz in the United States. However, this typically happens several months after the theatrical release, possibly not until fall 2023.

**Physical Media**

A Blu-ray and DVD release usually follows the digital release by a few weeks. Expect physical copies to be available in late spring or early summer.

For now, the best way to experience John Wick: Chapter 4 is still on the big screen, where its incredible action choreography and visual spectacle truly shine.`,
    category: "Movies",
    categoryColor: "text-red-500",
    readTime: "4 min read",
    author: {
      name: "Michael Chen",
      avatar: "/photo.jpg",
      role: "Entertainment Writer"
    },
    publishedAt: "2023-04-17T11:45:00Z",
    relatedArticles: ["6", "7"]
  },
  {
    id: "6",
    slug: "taylor-swift-eras-tour-message",
    image: "/photo.jpg",
    source: "CNN",
    sourceIcon: "CNN",
    sourceColor: "bg-red-700",
    time: "5 hours ago",
    title: "Taylor Swift is sending a powerful message to women on the Eras Tour",
    description: "My first stingings of discomfort at Taylor's show in Las Vegas hit after the infectious beat faded from fan-favorite 'Cruel Summer,' the...",
    content: `Taylor Swift's Eras Tour is more than just a concert—it's a cultural phenomenon that's sending powerful messages to women around the world.

The tour, which spans Swift's entire discography from her debut album to her latest release "Midnights," has become a celebration of female empowerment, artistic evolution, and the power of reclaiming one's narrative.

At each show, Swift takes her audience on a journey through her career, showcasing how she's grown as an artist and as a person. The setlist is carefully curated to highlight themes of independence, self-worth, and resilience.

"This tour is about celebrating all the eras of who I've been," Swift told the crowd at her Las Vegas show. "And reminding you that you're allowed to reinvent yourself as many times as you want."

The message has resonated deeply with fans, particularly young women. Social media is filled with posts from concertgoers describing how the show made them feel seen and empowered.

Beyond the music, Swift's business acumen has been on full display. The Eras Tour is one of the highest-grossing concert tours of all time, and Swift has maintained creative control over every aspect of the production.

Her decision to re-record her earlier albums after a dispute with her former record label has been praised as a masterclass in taking ownership of one's work. It's a lesson that extends far beyond the music industry.

As the tour continues around the world, Swift's influence shows no signs of waning. She's proving that success and authenticity can go hand in hand—and that's a message worth hearing.`,
    category: "Entertainment",
    categoryColor: "text-red-500",
    readTime: "10 min read",
    author: {
      name: "Lisa Park",
      avatar: "/photo.jpg",
      role: "Entertainment Editor"
    },
    publishedAt: "2023-04-17T06:00:00Z",
    relatedArticles: ["5", "7"]
  },
  {
    id: "7",
    slug: "qatar-city-of-future",
    image: "/photo.jpg",
    source: "BBC News",
    sourceIcon: "BBC",
    sourceColor: "bg-red-600",
    time: "20 hours ago",
    title: "Inside Qatar's 'city of the future'",
    description: "Qatar is building a futuristic new city from scratch, designed to be sustainable and smart from the ground up...",
    content: `In the desert north of Doha, Qatar is building something unprecedented: a city designed from scratch to be the most sustainable and technologically advanced urban center in the world.

Lusail City, as it's called, will eventually house 200,000 people and is being built at a cost of $45 billion. It's an ambitious project that showcases Qatar's vision for a post-oil future.

The city features state-of-the-art infrastructure, including a fully integrated district cooling system that dramatically reduces energy consumption. All major facilities are connected by a light rail system, reducing the need for private vehicles.

Smart technology is embedded throughout the city. Sensors monitor everything from traffic flow to air quality, allowing for real-time adjustments to improve efficiency and quality of life.

"Lusail represents our commitment to sustainable development," says Abdullah Al-Thani, the project's director. "We're proving that you can build a modern city that works in harmony with the environment."

The city's centerpiece is the Lusail Iconic Stadium, which hosted the 2022 FIFA World Cup final. The stadium features a cooling system that can reduce temperatures inside by 20 degrees Celsius.

Residential areas are designed with pedestrians in mind, featuring shaded walkways, green spaces, and access to public transportation. The waterfront district includes beaches, marinas, and entertainment facilities.

Critics have questioned the environmental impact of building an entirely new city from scratch. But proponents argue that starting fresh allowed planners to incorporate sustainable features that would be impossible to retrofit into existing urban areas.

As the first residents begin moving in, the world is watching to see whether Lusail can deliver on its ambitious promises.`,
    category: "Travel",
    categoryColor: "text-red-500",
    readTime: "4 min read",
    author: {
      name: "David Williams",
      avatar: "/photo.jpg",
      role: "Travel Correspondent"
    },
    publishedAt: "2023-04-16T15:00:00Z",
    relatedArticles: ["8", "9"]
  },
  {
    id: "8",
    slug: "wrexham-promotion",
    image: "/photo.jpg",
    source: "Goal",
    sourceIcon: "G",
    sourceColor: "bg-blue-600",
    time: "22 hours ago",
    title: "Wrexham secures promotion in front of Hollywood owners",
    description: "Wrexham AFC has secured promotion to League One after a dramatic final day of the season, with Hollywood owners Ryan Reynolds and Rob McElhenney celebrating in the stands...",
    content: `Wrexham AFC has completed a fairytale season by securing promotion to League One, with Hollywood owners Ryan Reynolds and Rob McElhenney celebrating wildly in the stands.

The Welsh club, which has been the subject of the hit documentary series "Welcome to Wrexham," needed just a point on the final day to guarantee their place in League Two. They got three, winning 3-1 against Boreham Wood to finish as champions.

Reynolds and McElhenney, who purchased the club in 2020, were emotional as the final whistle blew. The pair have invested millions in the club and have become beloved figures among supporters.

"This is what it's all about," Reynolds said after the match. "This community, these fans, this club—they deserve everything. We're just lucky to be along for the ride."

The promotion caps a remarkable transformation for Wrexham. When Reynolds and McElhenney took over, the club had spent 15 years in non-league football. Now they're on their way to League One, just two promotions away from the second tier of English football.

Manager Phil Parkinson praised his players' mentality throughout the season. "They've been brilliant," he said. "The pressure has been immense with all the attention we've received, but they've handled it magnificently."

The documentary series has brought Wrexham to a global audience, with fans from around the world now following the club's progress. Merchandise sales have skyrocketed, and home games regularly sell out.

For the town of Wrexham, the impact goes beyond football. The club's success has brought investment and attention to an area that had been economically struggling.

As celebrations continued late into the night, thoughts were already turning to next season and the challenges of League One. But for now, Wrexham and their Hollywood owners are savoring the moment.`,
    category: "Sport",
    categoryColor: "text-red-500",
    readTime: "6 min read",
    author: {
      name: "Tom Bradley",
      avatar: "/photo.jpg",
      role: "Football Writer"
    },
    publishedAt: "2023-04-16T18:00:00Z",
    relatedArticles: ["1", "2"]
  },
  {
    id: "9",
    slug: "iphone-15-rumors-2023",
    image: "/photo.jpg",
    source: "Tech Today",
    sourceIcon: "T",
    sourceColor: "bg-purple-600",
    time: "6 hours ago",
    title: "Rumors about the iPhone 15, expected in 2023",
    description: "Apple in 2022 released the iPhone 14 and iPhone 14 and 14 Pro models, but we've been hearing rumors about the iPhone 15 since well before the iPhone 14s were available for purchase...",
    content: `Apple's iPhone 15 lineup is expected to launch in September 2023, and the rumor mill has been working overtime with predictions about what to expect.

**Design Changes**

The most significant rumored change involves the charging port. Apple is expected to finally switch from Lightning to USB-C, partly due to EU regulations requiring standardized charging ports by 2024.

The Dynamic Island, introduced on the iPhone 14 Pro models, is expected to come to all iPhone 15 models. This means even the base iPhone 15 will feature the interactive pill-shaped cutout instead of the notch.

**Camera Upgrades**

The iPhone 15 Pro models are rumored to feature a periscope telephoto lens, allowing for significantly improved optical zoom capabilities. This technology has been available on competing Android devices for several years.

The standard iPhone 15 models may finally receive the 48-megapixel main camera that's currently exclusive to the Pro models.

**Performance**

Apple's A17 chip, built on a 3nm process, is expected to power the Pro models. This should bring significant improvements in both performance and power efficiency.

The standard models may use an upgraded version of the A16 chip currently found in the iPhone 14 Pro.

**Other Features**

There are rumors of improved satellite connectivity features, building on the emergency SOS capabilities introduced with the iPhone 14.

Some reports suggest the Pro models may finally get solid-state buttons that use haptic feedback instead of physical mechanisms.

**Pricing**

Pricing is expected to remain similar to current models, though some analysts predict a slight increase for the Pro Max variant due to the periscope lens.

As always, nothing is confirmed until Apple makes its official announcement, expected in September.`,
    category: "Technology",
    categoryColor: "text-purple-500",
    readTime: "8 min read",
    author: {
      name: "Alex Turner",
      avatar: "/photo.jpg",
      role: "Tech Reporter"
    },
    publishedAt: "2023-04-17T05:00:00Z",
    relatedArticles: ["10", "11"]
  },
  {
    id: "10",
    slug: "chatgpt-generative-ai-hiring",
    image: "/photo.jpg",
    source: "BBC News",
    sourceIcon: "BBC",
    sourceColor: "bg-red-600",
    time: "11 hours ago",
    title: "ChatGPT: How generative AI could change hiring as we know it",
    description: "The rapid advancement of AI technology is transforming how companies recruit and evaluate candidates...",
    content: `The rise of generative AI tools like ChatGPT is poised to transform the hiring landscape in ways we're only beginning to understand.

Companies are already experimenting with AI-powered recruitment tools that can screen resumes, conduct initial interviews, and even predict candidate success. But the implications of this technology extend far beyond streamlining HR processes.

**The Promise**

Proponents argue that AI can remove human bias from hiring decisions. Algorithms don't care about a candidate's name, age, or appearance—they evaluate based purely on qualifications and fit.

AI can also dramatically speed up the hiring process. What once took weeks of resume screening can now be done in hours, allowing companies to move faster in competitive job markets.

**The Concerns**

Critics worry that AI hiring tools could actually perpetuate bias rather than eliminate it. These systems are trained on historical data, which often reflects past discriminatory practices.

There are also concerns about transparency. When an AI rejects a candidate, can they understand why? Do they have any recourse?

**The Candidate Side**

Job seekers are already adapting to this new reality. Many are using AI tools to optimize their resumes and cover letters, knowing they'll be screened by algorithms before reaching human eyes.

Some are even using AI to prepare for interviews, practicing with chatbots that simulate common interview questions.

**Looking Ahead**

As generative AI becomes more sophisticated, the line between human and AI-generated content will blur further. How will recruiters distinguish between a candidate's genuine abilities and their skill at using AI tools?

The answer may be that AI proficiency itself becomes a valued skill—one that candidates will need to demonstrate in new and creative ways.`,
    category: "Work",
    categoryColor: "text-blue-500",
    readTime: "16 min read",
    author: {
      name: "Emma Richardson",
      avatar: "/photo.jpg",
      role: "Business Reporter"
    },
    publishedAt: "2023-04-17T00:00:00Z",
    relatedArticles: ["9", "11"]
  },
  {
    id: "11",
    slug: "disney-verified-twitter",
    image: "/photo.jpg",
    source: "CNN",
    sourceIcon: "CNN",
    sourceColor: "bg-red-700",
    time: "12 hours ago",
    title: "Twitter gives fake Disney account verified status",
    description: "A fake Disney account was briefly verified on Twitter, highlighting ongoing issues with the platform's paid verification system...",
    content: `Twitter's ongoing verification troubles continued this week when a fake Disney account was granted a blue checkmark, raising fresh questions about the platform's paid verification system.

The account, which impersonated the official Disney+ streaming service, was able to purchase verification through Twitter Blue despite clearly violating the platform's impersonation policies.

Before being suspended, the fake account had posted several misleading tweets that were amplified by the verification badge, which many users still associate with authenticity and official status.

**A Pattern of Problems**

This isn't the first time Twitter's verification system has been exploited since Elon Musk took over the platform. Fake accounts impersonating major brands, celebrities, and even government officials have repeatedly obtained verification.

In the early days of the new system, fake accounts impersonating pharmaceutical companies, news organizations, and tech giants caused stock prices to fluctuate and spread misinformation.

**Twitter's Response**

Twitter has attempted to address these issues by requiring accounts to be older than 90 days before purchasing verification, and by implementing additional review processes for accounts with large followings.

However, critics argue these measures are insufficient. The fundamental problem, they say, is that verification is now tied to payment rather than identity verification.

**Impact on Brands**

Major brands have expressed frustration with the situation. Many have reduced their Twitter presence or suspended advertising, citing concerns about appearing alongside inappropriate content or being impersonated.

Disney did not immediately respond to requests for comment about the fake account.

**The Bigger Picture**

The incident reflects broader concerns about trust and authenticity on social media platforms. As AI-generated content becomes more sophisticated, distinguishing real from fake will only become more challenging.`,
    category: "Technology",
    categoryColor: "text-purple-500",
    readTime: "9 min read",
    author: {
      name: "Mark Stevens",
      avatar: "/photo.jpg",
      role: "Tech Correspondent"
    },
    publishedAt: "2023-04-16T23:00:00Z",
    relatedArticles: ["9", "10"]
  },
  {
    id: "12",
    slug: "shakespeare-first-edition-display",
    image: "/photo.jpg",
    source: "CNN",
    sourceIcon: "CNN",
    sourceColor: "bg-red-700",
    time: "13 hours ago",
    title: "First edition Shakespeare text from 1623 goes on display",
    description: "A rare first edition of Shakespeare's collected works, known as the First Folio, has gone on public display for the first time in decades...",
    content: `A rare First Folio of William Shakespeare's plays, printed in 1623, has gone on public display at a major museum exhibition celebrating 400 years of the Bard's enduring legacy.

The First Folio is one of the most important books in English literature. Published seven years after Shakespeare's death, it preserved 36 of his plays, 18 of which had never been printed before and might otherwise have been lost to history.

Without the First Folio, we would have no copies of Macbeth, The Tempest, Julius Caesar, Twelfth Night, or Antony and Cleopatra, among others.

**The Exhibition**

The current exhibition brings together multiple copies of the First Folio from collections around the world, allowing visitors to see how different copies have been preserved and annotated over the centuries.

"Each First Folio tells its own story," explains the exhibition curator. "You can see the marks left by readers over 400 years, from corrections to notes to doodles in the margins."

**Rarity and Value**

Of the approximately 750 copies originally printed, only 235 are known to survive today. Complete copies in good condition are extremely rare and valuable—one sold at auction in 2020 for nearly $10 million.

The copies on display represent various conditions, from well-preserved examples kept in controlled environments to heavily worn copies that show evidence of frequent use.

**Shakespeare's Legacy**

The exhibition also explores Shakespeare's continuing influence on literature, theater, film, and popular culture. Interactive displays allow visitors to explore adaptations across different media and time periods.

"Shakespeare's works remain relevant because they explore fundamental human experiences," notes a scholar involved in the exhibition. "Love, jealousy, ambition, mortality—these themes resonate across cultures and centuries."

The exhibition runs through the end of the year and is expected to attract visitors from around the world.`,
    category: "Culture",
    categoryColor: "text-green-500",
    readTime: "6 min read",
    author: {
      name: "Catherine Mills",
      avatar: "/photo.jpg",
      role: "Arts Correspondent"
    },
    publishedAt: "2023-04-16T22:00:00Z",
    relatedArticles: ["6", "7"]
  },
  {
    id: "13",
    slug: "employee-engagement-managers",
    image: "/photo.jpg",
    source: "BBC",
    sourceIcon: "BBC",
    sourceColor: "bg-red-600",
    time: "17 hours ago",
    title: "Low employee engagement? Managers can help turn it around",
    description: "Employee engagement has hit record lows, but research suggests that managers hold the key to reversing this troubling trend...",
    content: `Employee engagement has plummeted to its lowest levels in years, with recent surveys showing that barely a third of workers feel engaged at their jobs. But new research suggests that the solution may be simpler than organizations think: better management.

**The Engagement Crisis**

Multiple studies confirm that employee engagement is in decline globally. Workers report feeling disconnected from their companies' missions, undervalued by leadership, and uncertain about their futures.

The COVID-19 pandemic accelerated many of these trends. Remote work, while offering flexibility, has also made it harder for employees to feel connected to their colleagues and organizations.

**The Manager Factor**

Research from Gallup and other organizations consistently shows that managers account for 70% of the variance in employee engagement. In other words, the quality of one's direct manager is far more important than company policies, perks, or even pay.

"Employees don't leave companies—they leave managers," the old saying goes. The data backs this up.

**What Great Managers Do**

The most effective managers share several key behaviors:

They provide regular, meaningful feedback rather than saving it for annual reviews. They take an interest in employees' career development and help them grow. They recognize good work and celebrate wins. And they create psychological safety, allowing team members to take risks and speak up without fear.

**Training and Support**

Many managers are promoted based on their technical skills rather than their people skills. Organizations need to invest in management training that focuses on emotional intelligence, communication, and coaching.

This investment pays dividends. Companies with highly engaged workforces significantly outperform their competitors in productivity, profitability, and customer satisfaction.

**The Path Forward**

Turning around engagement won't happen overnight. It requires sustained commitment from organizational leadership and a willingness to hold managers accountable for team engagement metrics.

But the potential rewards—higher retention, better performance, and happier employees—make the effort worthwhile.`,
    category: "Business",
    categoryColor: "text-blue-500",
    readTime: "12 min read",
    author: {
      name: "Robert Hayes",
      avatar: "/photo.jpg",
      role: "Business Editor"
    },
    publishedAt: "2023-04-16T18:00:00Z",
    relatedArticles: ["10", "14"]
  },
  {
    id: "14",
    slug: "chelsea-american-billionaire",
    image: "/photo.jpg",
    source: "Goal",
    sourceIcon: "G",
    sourceColor: "bg-blue-600",
    time: "3 hours ago",
    title: "'We need to stop': Chelsea star's plea to American billionaire",
    description: "A Chelsea player has reportedly made a plea to the club's new American ownership to slow down the spending...",
    content: `A senior Chelsea player has reportedly urged the club's American ownership group to reconsider their spending strategy, warning that the constant influx of new signings is destabilizing the squad.

The Blues have spent over $600 million on new players since Todd Boehly's consortium took over from Roman Abramovich last year. While this lavish spending was initially welcomed by fans, the results on the pitch have been disappointing.

**The Spending Spree**

Chelsea have signed over 30 players in just three transfer windows, breaking numerous records along the way. The club signed several players to eight-year contracts, an unprecedented move designed to spread transfer fee amortization but criticized by some as financially risky.

Despite this investment, Chelsea find themselves struggling in mid-table, having already sacked two managers this season.

**Player Frustration**

According to sources, several experienced players have expressed concerns about the revolving door policy. With so many new arrivals, building team chemistry and a coherent playing style has proven impossible.

"You can't build a winning team when half the squad is new every few months," one source close to the players told reporters. "There needs to be stability."

**Ownership Response**

Representatives for the Boehly-Clearlake ownership group have defended their approach, arguing that they are building for the long term. They point to the young age profile of their signings as evidence of a strategic vision.

"We're building a squad that will compete for titles for the next decade," a club spokesperson said.

**Fan Reaction**

Chelsea supporters are divided. Some appreciate the ambition and financial commitment, while others worry about the club's direction and identity.

The coming transfer window will be a key test of whether the ownership has heard the concerns and is willing to adjust their approach.`,
    category: "Sport",
    categoryColor: "text-red-500",
    readTime: "10 min read",
    author: {
      name: "Sarah Johnson",
      avatar: "/photo.jpg",
      role: "Football Reporter"
    },
    publishedAt: "2023-04-17T08:00:00Z",
    relatedArticles: ["8", "15"]
  },
  {
    id: "15",
    slug: "raducanu-coach-tursunov",
    image: "/photo.jpg",
    source: "BBC",
    sourceIcon: "BBC",
    sourceColor: "bg-red-600",
    time: "12 hours ago",
    title: "Emma Raducanu's former coach Dmitry Tursunov says he left",
    description: "Dmitry Tursunov has revealed the reasons behind his split from British tennis star Emma Raducanu...",
    content: `Dmitry Tursunov, the former coach of British tennis star Emma Raducanu, has opened up about the reasons behind their split, citing a desire to spend more time with his family.

The Russian-American coach worked with Raducanu for several months in 2022, helping her return from injury and rediscover some of her form. Their partnership was seen as promising, with Tursunov's experience and tactical acumen complementing Raducanu's natural talent.

**The Split**

In an interview, Tursunov explained that the decision to part ways was mutual and amicable. The demanding travel schedule of professional tennis had kept him away from his young family for extended periods.

"It's not an easy life, following the tour," Tursunov said. "I have two kids, and I was missing too much. At some point, you have to make a choice about what's most important."

**Raducanu's Journey**

Since her shock US Open victory in 2021, Raducanu has struggled with injuries and consistency. She has worked with multiple coaches, leading to criticism about her approach and questions about whether she can recapture her best form.

Tursunov defended Raducanu against her critics. "She's incredibly talented and works very hard," he said. "The expectations after the US Open were unrealistic. She's still developing as a player."

**Looking Ahead**

Raducanu has since hired another new coaching team and is gradually returning to competition. Her results have been mixed, but there have been flashes of the brilliance that captivated tennis fans in 2021.

Tursunov, meanwhile, has not ruled out returning to coaching in the future but says he is currently enjoying time at home with his family.

"Tennis isn't going anywhere," he said. "But my kids are growing up fast. That's where I need to be right now."`,
    category: "Sport",
    categoryColor: "text-red-500",
    readTime: "8 min read",
    author: {
      name: "Tom Bradley",
      avatar: "/photo.jpg",
      role: "Tennis Correspondent"
    },
    publishedAt: "2023-04-16T23:00:00Z",
    relatedArticles: ["8", "14"]
  }
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(article => article.slug === slug)
}

export function getArticleById(id: string): Article | undefined {
  return articles.find(article => article.id === id)
}

export function getRelatedArticles(articleId: string, limit: number = 3): Article[] {
  const article = getArticleById(articleId)
  if (!article || !article.relatedArticles) return []
  
  return article.relatedArticles
    .map(id => getArticleById(id))
    .filter((a): a is Article => a !== undefined)
    .slice(0, limit)
}
