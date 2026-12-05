export type ResourceSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: string;
  table?: { caption: string; columns: string[]; rows: string[][] };
};

export type ResourceArticle = {
  slug: string;
  seoTitle: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  readTime: string;
  auditLandingCta?: boolean;
  publishedAt?: string;
  modifiedAt?: string;
  sections: ResourceSection[];
  related: Array<{ href: string; label: string; copy: string }>;
};

export const resourceArticles: ResourceArticle[] = [
  {
    slug: "instagram-audit-example",
    seoTitle: "Instagram Audit Example: What We Found | Project Monet",
    title: "Instagram Audit Example: What We Found and What We’d Fix First",
    description: "See a real, anonymized Instagram audit: what we found, three fixes we recommended, and what to measure beyond Reel views.",
    eyebrow: "Worked Instagram Audit",
    intro: "A service business wanted more enquiries from Instagram. It was already making original content, but two Reels accounted for almost half the public plays we reviewed. The profile also offered two competing next steps, and several Reels took too long to show why the topic mattered to a potential buyer.",
    readTime: "2 min read",
    auditLandingCta: true,
    publishedAt: "2026-12-05",
    sections: [
      {
        heading: "Give interested visitors one next step",
        paragraphs: ["Make the service clear in the bio, pin an example of the work, and point visitors to one enquiry route."],
      },
      {
        heading: "Get to the useful part sooner",
        paragraphs: ["Open with the buyer’s problem or show a concrete example. Explain the background once the viewer has a reason to stay."],
      },
      {
        heading: "Measure reach and enquiries separately",
        paragraphs: ["Use non-follower reach to see whether the Reels are finding new people. Track link taps, relevant DMs, and booked calls to see what happens next."],
      },
      {
        heading: "What we could verify",
        paragraphs: ["A few posts attracted most of the attention. Public play counts couldn’t tell us where viewers stopped watching or whether anyone booked. Those questions need Instagram Insights and enquiry records."],
        callout: "Adapted from a real Project Monet audit. The business is anonymized, and this example shows recommendations, not results after implementation.",
      },
    ],
    related: [],
  },

  {
    slug: "b2b-saas-instagram-content-strategy",
    seoTitle: "B2B SaaS Instagram Content Strategy: 30-Day Test | Project Monet",
    title: "A 30-day Instagram content strategy test for B2B SaaS",
    description: "A practical 30-day B2B SaaS Instagram content test: check buyer fit, choose company or founder accounts, plan useful formats and measure the path to demos.",
    eyebrow: "B2B SaaS Instagram Playbook",
    intro: "You do not need to post every day to learn whether Instagram deserves a role in your SaaS marketing. Run a focused test that makes the audience, content, responsibilities and business action explicit.",
    readTime: "8 min read",
    publishedAt: "2026-10-16",
    sections: [
      {
        heading: "Does Instagram make sense for your SaaS?",
        paragraphs: [
          "Instagram can help B2B SaaS teams make an unfamiliar problem, product or founder more understandable. It is not automatically the right channel for every SaaS company, and attention should not be confused with a sales pipeline. Start by identifying the people who buy, use, recommend or influence your software and whether they are likely to encounter relevant content here.",
          "Decide what a useful next action would be before producing anything. Depending on the product, that might mean visiting a product explanation, starting a self-serve trial, saving a demo walkthrough, subscribing to an educational series, or requesting a demo. A relevant viewer who understands the product is more useful than unrelated reach.",
        ],
        callout: "A 30-day test is a learning plan, not a promise of growth, demos or new customers.",
      },
      {
        heading: "Choose a company account, founder account or both",
        paragraphs: [
          "A company account explains what the product solves and lets prospective buyers inspect features, use cases, comparisons and proof. A founder account can explain decisions, industry lessons and the perspective behind the company. Running both is worthwhile only when each has a distinct editorial job and the team can supply material without duplicating the same posts.",
        ],
        table: {
          caption: "Pick the smallest account setup that can answer the buyer's questions",
          columns: ["Account approach", "Best content job", "Check before committing"],
          rows: [
            ["Company", "Product walkthroughs, buyer questions, category education and real evidence", "Can the team provide accurate demos and approve claims?"],
            ["Founder", "Experience, judgment, industry observations and founder-led stories", "Can the founder contribute a genuine point of view in notes, interviews or recordings?"],
            ["Both", "Connect founder perspective with product explanations without duplicate feeds", "Is there an owner for each account and a clear next action?"],
          ],
        },
      },
      {
        heading: "Week 1: document the audience and establish a baseline",
        paragraphs: [
          "Write one buyer or user role, one recurring problem and one action your Instagram profile should make easier. Inspect questions from sales conversations, onboarding calls, support requests and product demos. These are stronger starting points than generic motivational posts or copied industry trends.",
          "Record available baseline numbers without turning them into promises: recent reach, profile visits, content saves, link clicks, relevant messages, trial starts or demo enquiries, depending on what can actually be measured. Check whether the profile bio, pinned explanation and destination page make sense to somebody encountering the software for the first time.",
        ],
        bullets: [
          "Define one audience and one decision you want to help them make.",
          "List five real buyer questions and the evidence or screenshots needed to answer them.",
          "Choose one primary next action and confirm that the destination works on mobile.",
          "Assign content inputs, factual review and publishing responsibility to named owners.",
        ],
      },
      {
        heading: "Week 2: publish explanations, not feature announcements",
        paragraphs: [
          "Start with a small set of repeatable, useful formats. A software screen recording can show a workflow rather than a menu of features. A carousel can compare two ways to solve a buyer problem. A founder commentary post can explain a product trade-off with supporting context. A short Reel can answer a recurring implementation objection.",
          "For example, imagine a hypothetical AI support tool. Instead of saying 'our automation is powerful,' show an anonymized, permissioned example of a ticket being classified, explain what still requires human review and link to a fuller product walkthrough. This is an illustrative brief, not a Project Monet client case study or performance claim.",
        ],
        bullets: [
          "Problem-to-workflow demo: what changed between the starting problem and the product-assisted process?",
          "Buyer objection: where does the tool fit, and where does it not fit?",
          "Founder decision: why was one design trade-off made, and who benefits?",
          "Comparison: which approach fits which situation, without invented benchmarks?",
        ],
      },
      {
        heading: "Week 3: test the journey from content to a useful action",
        paragraphs: [
          "For each post, make the relationship between the hook, substance, profile and next step clear. A Reel about a workflow might invite viewers to a longer demo; a founder observation might lead to a category explainer; a decision checklist might lead to a transparent sales conversation. The next step must fit the viewer's stage of interest.",
          "Use source tags or UTMs where your analytics stack permits, and distinguish website enquiries from activity that stays inside Instagram. A click does not prove a sale, and attribution can be incomplete when privacy choices or platform handoffs prevent tracking. Keep a simple manual note of relevant inbound conversations alongside reported metrics.",
        ],
      },
      {
        heading: "Week 4: review quality, not just reach",
        paragraphs: [
          "Compare posts against the original buyer question. Did the right people engage, save, ask useful questions or visit the product path? Separate strong content signals from actual business actions; one highly viewed Reel may be less useful than a modest demo that attracts relevant buyers. Do not infer campaign ROI where revenue attribution is unavailable.",
        ],
        table: {
          caption: "A simple review scorecard for a SaaS Instagram test",
          columns: ["Signal", "Question to ask", "Possible next decision"],
          rows: [
            ["Reach and retention", "Did people stay for the explanation?", "Improve the hook or shorten the setup."],
            ["Saves and shares", "Was the information worth keeping or passing on?", "Develop a deeper example of the useful topic."],
            ["Profile visits", "Did the post create enough curiosity to inspect the brand?", "Align the post promise with the bio and pinned proof."],
            ["Qualified messages", "Were questions relevant to the product and buyer role?", "Repeat topics that attract the right questions."],
            ["Trials or demos", "Are there attributable actions and a reliable baseline?", "Improve the destination and handoff before increasing volume."],
          ],
        },
      },
      {
        heading: "When should you stop, adjust or expand?",
        paragraphs: [
          "If you cannot identify a plausible audience or business role for Instagram, do not force an expensive program. If the right people see the content but cannot tell what the software does, fix clarity. If viewers understand the offer but take no useful action, inspect the profile and destination. If content repeatedly attracts unrelated viewers, change the topic choices before posting more.",
          "One month may be too short to judge a long B2B buying cycle; it is enough to review process quality and early signals. Make the next decision based on what was learned, not an arbitrary follower target. For broader SaaS account support, see the dedicated Instagram marketing for B2B SaaS service page and our guide to evaluating agency responsibilities.",
        ],
      },
    ],
    related: [
      { href: "/instagram-marketing-for-b2b-saas", label: "Instagram marketing for B2B SaaS", copy: "Review the service, company-versus-founder setup and qualification questions." },
      { href: "/resources/how-to-get-leads-from-instagram", label: "How to get leads from Instagram", copy: "Connect useful attention to the profile and the next business action." },
      { href: "/resources/instagram-content-strategy-for-business", label: "Instagram content strategy for businesses", copy: "Build content pillars and production responsibilities beyond a single test." },
      { href: "/resources/how-to-choose-an-instagram-agency", label: "How to evaluate an Instagram agency", copy: "Check proof, scope, approvals and reporting before signing." },
    ],
  },
  {
    slug: "instagram-manager-vs-agency",
    seoTitle: "Instagram Manager vs Agency vs In-House | Project Monet",
    title: "Who should manage your Instagram: freelancer, agency or in-house?",
    description: "Compare an Instagram manager, agency and in-house team by responsibility, production inputs, approvals and reporting before choosing who to hire.",
    eyebrow: "Choosing Instagram Support",
    intro: "Hire for the responsibilities your business cannot currently cover. A freelancer, agency or employee can each be the right choice; the title alone does not tell you what they will own.",
    readTime: "5 min read",
    publishedAt: "2026-10-07",
    sections: [
      { heading: "Start with the missing responsibility", paragraphs: ["Write down where work stops today. Are there no useful ideas? Are scripts waiting for footage? Are finished posts waiting for approval? Or does the account publish consistently without anyone checking what happened next? These are different jobs.", "If you already have a strategy, an approver and good footage, hiring an editor may solve the problem. If nobody owns the audience, profile, content direction or review process, another pair of editing hands leaves those decisions with you. More production capacity helps only if someone can direct it."], callout: "Before choosing a provider, name the work that currently has no owner." },
      { heading: "Compare operating models, not job titles", paragraphs: ["These are practical starting points, not rules about every provider. Some freelancers offer strategy and management; some agencies only produce assets. Read the actual scope and ask who does each task."], table: { caption: "Which working arrangement fits your team?", columns: ["Option", "Can fit when", "What to check"], rows: [
        ["Freelance Instagram manager", "You need a defined set of account tasks and can supply the other inputs.", "Strategy, production range, availability, cover during absence and reporting ownership."],
        ["Instagram agency", "You need several responsibilities coordinated across strategy, content and management.", "The named delivery team, approval process, production scope and who learns from results."],
        ["In-house team", "You need ongoing access to the business and have capacity to recruit, direct and support the role.", "Creative leadership, equipment, editing support and whether one role is being given too many jobs."],
        ["Creator or Reels editor", "You have a brief, source material and someone who owns the account.", "Whether ideation, scripts, captions, publishing and analysis are included or remain with you."],
      ] } },
      { heading: "An editor, creator and manager solve different problems", paragraphs: ["A Reels editor turns footage and a brief into a finished video. A content creator may also develop ideas and record or design assets. An account manager may coordinate planning, publishing, community work and reporting. These responsibilities can overlap, but they should never be assumed.", "A Reels agency may own the wider video system: audience, ideas, scripts, production direction, editing, packaging and iteration. Ask which of those you are actually buying. Paying an agency fee for editing alone can still make sense for complex production, but it should be an informed choice."] },
      { heading: "Use a responsibility sheet before accepting a quote", paragraphs: ["Give each activity one accountable owner. Write the person's name or role, the input they need and when a decision is due. An entry that says ‘both’ still needs one person responsible for resolving it."], table: { caption: "Questions to settle in the scope", columns: ["Activity", "Decision to record"], rows: [
        ["Audience and offer", "Who decides who the account should attract and what it should be known for?"],
        ["Ideas and scripts", "Who supplies expertise, checks facts and approves the angle?"],
        ["Footage and production", "Who records, provides product access, secures permission and delivers usable files?"],
        ["Approval and publishing", "Who has final approval, how long do they have, and who schedules?"],
        ["Community and enquiries", "Who handles routine engagement and who answers sales or support questions?"],
        ["Reporting and iteration", "Who collects available results and decides the next change?"],
      ] } },
      { heading: "Compare the full cost of the arrangement", paragraphs: ["Compare the fee alongside the work your own team must still do. A smaller production quote might require you to research topics, write scripts, record footage, approve edits and publish. A broader quote may cover more of that work, but check the exclusions.", "For an employee, include recruitment, tools, management and any additional production support. For a freelancer or agency, check meetings, revisions, special shoots, talent and third-party software. These costs depend on your location and scope; a single worldwide average would hide the differences.", "Project Monet Standard Management starts at $1,000 per month with agreed scope and no virality guarantee. The cost guide explains the separate qualified Viral Mandate offer. These are Project Monet prices, not market benchmarks."] },
      { heading: "Three situations to test the choice", paragraphs: ["If a founder has a clear point of view, usable weekly recordings and an internal publishing owner, a specialist editor may be enough. If the same founder has expertise but no account direction, first resolve strategy and the profile path.", "If a business already has content and a coherent plan but repeatedly misses publishing, management support may be the priority. If content is published on time but attracts irrelevant viewers, investigate audience and topic choices before adding volume.", "These are illustrative decisions, not client case studies. The useful question is which responsibility changes hands and which bottleneck remains."] },
      { heading: "Where Project Monet fits", paragraphs: ["Project Monet fits founders and businesses looking for an Instagram specialist to connect strategy, profile, content, publishing and review. Standard Management uses structured approvals, weekly status visibility, a monthly report and one monthly review call by default. Cadence and production are agreed for the account.", "A narrow edit or scheduling requirement may be better served by narrower support. Managing several platforms, selling followers or guaranteeing sales is outside our current offer. If the account's main problem is unclear, start with the human audit before deciding who to hire."] },
    ],
    related: [
      { href: "/resources/instagram-marketing-cost", label: "Compare Instagram management costs", copy: "Understand scope, exclusions and actual Project Monet starting prices." },
      { href: "/resources/how-to-choose-an-instagram-agency", label: "Questions to ask before hiring", copy: "Check evidence, responsibilities and the written scope." },
      { href: "/instagram-management-services", label: "Instagram Management", copy: "See the responsibilities Project Monet can take on." },
      { href: "/instagram-reels-agency", label: "Reels strategy and production", copy: "See how a video system differs from isolated editing." },
    ],
  },
  {
    slug: "how-to-choose-an-instagram-agency",
    seoTitle: "How to Choose an Instagram Agency: Hiring Checklist | Project Monet",
    title: "How to choose an Instagram agency before you sign",
    description: "A practical Instagram agency hiring checklist: verify proof, define scope, agree approvals, compare reporting and write a brief providers can answer.",
    eyebrow: "Instagram Agency Hiring Checklist",
    intro: "Ask an agency to show how it will make decisions, what your team must supply and what its evidence actually proves. A portfolio and a post count are only part of the decision.",
    readTime: "5 min read",
    publishedAt: "2026-10-07",
    sections: [
      { heading: "Define the job before making a shortlist", paragraphs: ["Start with the business problem: the wrong audience, an unclear profile, inconsistent production, weak founder visibility or no useful next action after discovery. Choose one primary objective and explain why it matters. ‘Grow Instagram’ leaves too much room for two parties to mean different things.", "Then decide whether you need organic Instagram management, content production, paid advertising or several platforms. Project Monet specialises in Instagram management and content. If your requirement is broader, confirm that a provider genuinely covers it rather than assuming that every agency does." ] },
      { heading: "Ask what the proof actually proves", paragraphs: ["For each example, ask who owned the account, who produced the work, when the result occurred and whether distribution was organic or paid. Ask for the starting point and measurement window. A lifetime view total does not by itself show the change caused by an engagement.", "Creator experience can demonstrate an understanding of attention. It does not establish results for a client business. A client logo does not establish revenue or leads. Project Monet labels its founder/team creator proof separately and does not present it as Project Monet client outcomes.", "A provider may need to protect confidential client data. Redacted evidence or a clear explanation of its limits is more useful than an unsupported claim. Never ask the provider to share a client's private data without permission." ] },
      { heading: "Use these questions in the call", table: { caption: "Questions that reveal the working arrangement", columns: ["Ask", "Look for in the answer"], rows: [
        ["What would you inspect before proposing content?", "A review of the audience, offer, current account, available inputs and next action."],
        ["Who supplies the ideas, facts, footage and approvals?", "Named responsibilities and a realistic production route."],
        ["How does a topic get approved and produced?", "Written stages, one final approver and a distinction between minor corrections and a new direction."],
        ["What happens when a Reel performs poorly?", "A hypothesis tied to audience, hook, watch behaviour or profile response; no automatic demand for more posts."],
        ["What will you report besides views?", "Available profile visits, follows, engagement and business actions, with attribution limits stated."],
        ["What is excluded from the price?", "Clear treatment of shoots, talent, tools, extra revisions and source files."],
        ["What happens if we stop working together?", "Written notice, access removal, paid-deliverable ownership and a clear handover scope."],
      ] } },
      { heading: "Ask for one decision, not a free strategy", paragraphs: ["A useful evaluation question is: ‘What would you investigate first on this account, and why?’ The answer should connect an observation to a next check. For example, if views are healthy but profile visits are weak, the provider might inspect audience relevance and the reason to visit before changing the posting schedule.", "This is an illustrative diagnostic path, not a finding about your account. A provider should state what it cannot know from a public profile. Do not expect a complete unpaid content calendar, scripts or production plan. Project Monet's free audit is a diagnosis; detailed strategy belongs in paid work." ] },
      { heading: "Check the written scope against the sales conversation", bullets: ["The account and primary business objective are named.", "Strategy, scripts, footage, editing, publishing and community responsibilities are explicit.", "Production formats, cadence and capacity are defined without assuming unlimited work.", "Approvals, included revisions and client-caused delays have clear treatment.", "Reports have a baseline, a cadence and someone responsible for the next decision.", "Fees, separate costs, cancellation, ownership and any performance remedy match the agreement."], paragraphs: ["If you discussed managing both a founder and company account, make sure both appear in the scope. If founder filming is unavailable, record the alternative inputs. If an avatar or synthetic voice is proposed, establish authorization and disclosure before production."] },
      { heading: "Treat these as questions to resolve before signing", paragraphs: ["Be cautious when someone sells a guaranteed follower number without explaining acquisition, presents creator results as client outcomes, or claims private audience knowledge from a public handle alone. Ask for the basis of the claim and stop if the explanation remains unclear.", "An offer can include a specific contractual performance commitment, but its definition matters. Project Monet's Viral Mandate requires qualification and a signed account-specific target, measurement terms, eligibility conditions and creative guardrails. It is not a sales guarantee. Standard Management has no virality guarantee.", "High views with no reporting path, unlimited production for an undefined fee, and approvals described only as ‘we will figure it out’ are unresolved scope risks. Clarify them before money or production time is committed."] },
      { heading: "Copy this brief when requesting a proposal", bullets: ["Account(s): [profile links; founder, company or both]", "Business and intended buyer: [what we sell and who can buy]", "Primary Instagram objective: [the useful action or change we want]", "Current problem and evidence: [what we observe; what remains unknown]", "Available inputs: [expert time, footage, demos, permissions and assets]", "Work we already own: [strategy, creation, publishing or reporting]", "Approver and availability: [one person; realistic review window]", "Budget and timing: [range and constraints]", "Proposal requested: [responsibilities, deliverables, exclusions, measurement and terms]"], paragraphs: ["Send the same brief to each shortlisted provider so the answers can be compared. Do not choose by post count alone. Choose the arrangement your team can actually support, with evidence and responsibilities both clear."] },
    ],
    related: [
      { href: "/resources/instagram-manager-vs-agency", label: "Freelancer, agency or in-house?", copy: "Choose the operating model before comparing providers." },
      { href: "/resources/instagram-marketing-cost", label: "Compare pricing and scope", copy: "Put quotes on the same basis." },
      { href: "/about", label: "About Project Monet", copy: "Understand our creator experience and proof boundaries." },
      { href: "/instagram-marketing-for-founders", label: "Founder Instagram support", copy: "Turn expertise into an account people can recognise." },
      { href: "/instagram-audit", label: "Request a human Instagram audit", copy: "Identify the clearest account problem before buying." },
    ],
  },

  {
    slug: "instagram-marketing-cost",
    seoTitle: "Instagram Management Cost & Agency Pricing | Project Monet",
    title: "What does Instagram management cost?",
    description: "Understand what changes Instagram marketing and management costs, and how Project Monet’s $1,000 and $2,500 offers differ.",
    modifiedAt: "2026-10-07",
    eyebrow: "Instagram Marketing Cost",
    intro: "The honest answer is that price depends on the work. A plan, six simple posts, and a full strategy-production-management system are not the same service.",
    readTime: "8 min read",
    sections: [
      { heading: "Project Monet starting prices at a glance", paragraphs: ["Instagram manager cost depends on the responsibilities and production involved. These are our current starting prices, not a survey of what every freelancer or agency charges."], table: { caption: "Project Monet offers in USD", columns: ["Offer", "Starting fee and term", "Performance terms"], rows: [
        ["Standard Management", "$1,000/month. Planned three-month initial period, then month-to-month; 14-day notice before the next billing period. A paid one-month pilot is discretionary.", "Agreed work and structured approvals. No guaranteed virality, reach, followers, leads or revenue."],
        ["Viral Mandate", "$2,500/month. Qualified six-month engagement with monthly payment in advance.", "Account-specific target and eligibility under signed terms. Conditional 50% refund of collected management fees if the qualifying result is not delivered."],
      ] } },
      { heading: "What a $500, $1,000 or $2,500 budget tells you", paragraphs: ["A $500 quote does not establish what a provider includes. It could cover a narrow task, but ask for the actual scope rather than assuming a complete management service. $500 is below Project Monet's published Standard starting price.", "At Project Monet, $1,000 is the Standard Management starting fee, not an unlimited asset allowance. $2,500 is the Viral Mandate starting fee for qualified accounts, not automatic eligibility or a promise of sales. A complex Standard scope can also cost more than its starting price.", "Compare responsibility, production and terms at each budget. Do not assume that paying more always buys more posts or that another provider uses the same pricing model."] },
      { heading: "Start with the scope, not the post count", paragraphs: ["A monthly price means little until you know who is responsible for strategy, ideas, production, approvals, publishing, and improvement. Two proposals can promise the same number of posts while containing very different levels of thinking and work.", "Ask what problem the engagement is meant to solve. An account that needs a positioning reset, founder filming, regular Reels, editing, profile work, publishing, and reporting needs more support than an account with an in-house team and a clear plan."], callout: "The number of assets matters. The system around those assets matters more." },
      { heading: "What usually changes the price", bullets: ["Strategy depth and account research", "Number and type of Reels, carousels, stories, or static assets", "Scriptwriting, hooks, captions, and creative direction", "Filming, remote production support, travel, locations, or talent", "Editing complexity, graphics, sound, and versioning", "Profile optimization, publishing, community work, and reporting", "Approval speed, stakeholder count, and account complexity", "Testing cadence and the amount of ongoing improvement required"], paragraphs: ["A responsible proposal should show which of these are included. It should also show client responsibilities. Delayed footage or approvals can reduce what any team can publish and learn."] },
      { heading: "Strategy changes the value of production", paragraphs: ["Production can make weak content look polished. It cannot make the wrong topic useful. Strategy decides who the content is for, why that person should care, what the account should become known for, and what should happen after a view.", "This is why Project Monet uses a Funnel-First approach. We improve the account path before treating output as the goal."], callout: "Good production helps a good idea travel. It does not replace the idea." },
      { heading: "Approvals and management have a real cost", paragraphs: ["Content rarely moves from idea to published post in one step. Someone must collect information, check facts, manage feedback, prepare files, publish at the right time, and record what happened.", "Structured approvals reduce waste. Endless subjective revisions do the opposite. A clear engagement says when the client approves, what is being approved, and who makes the final call." ] },
      { heading: "How Project Monet prices the two offers", paragraphs: ["Standard Management starts at $1,000 per month. Depending on scope, it can include strategy, content, profile work, publishing, reporting, and ongoing optimization. The client keeps structured approval rights. There is no performance guarantee.", "Viral Mandate starts at $2,500 per month and uses a qualified six-month performance structure. For eligible accounts, the qualifying result is written for that account after baseline review. If it is not delivered and eligibility remains intact through the completed engagement, the client is eligible for a 50% refund of collected Viral Mandate management fees under the signed terms."], callout: "More performance risk means more creative control." },
      { heading: "How to compare proposals", bullets: ["Is the audience and account goal clearly defined?", "Who creates the ideas, scripts, footage, edits, captions, and reports?", "Which deliverables and revisions are included?", "Who owns approvals and how fast must they happen?", "What will be measured besides views?", "Are results, guarantees, and exclusions written clearly?", "Does the team explain what it will not do?"], paragraphs: ["The lowest quote is not automatically the cheapest choice. Rework, unused assets, wrong-audience growth, and unclear responsibility can cost more than a well-defined engagement."] },
      { heading: "Choose the next useful step", paragraphs: ["If you are unsure what level of support the account needs, start with the account itself. A Free Instagram Audit can show whether the clearest problem is positioning, profile, content, production, management, or the path to an enquiry."] },
    ],
    related: [
      { href: "/resources/instagram-manager-vs-agency", label: "Compare provider models", copy: "See which responsibilities stay with your own team." },
      { href: "/resources/how-to-choose-an-instagram-agency", label: "Agency hiring checklist", copy: "Use the same brief and scope questions for each quote." },
      { href: "/instagram-management-services", label: "Instagram Management", copy: "See what the $1,000+ standard offer may include." },
      { href: "/viral-mandate", label: "Viral Mandate", copy: "Understand the qualified $2,500+ six-month offer." },
      { href: "/instagram-audit", label: "Free Instagram Audit", copy: "Find the account’s clearest needs before buying." },
    ],
  },
  {
    slug: "instagram-reels-strategy-for-business",
    seoTitle: "Instagram Reels Strategy for Business | Project Monet",
    title: "A practical Instagram Reels strategy for business",
    description: "Build a business Reels strategy around the audience, hook, retention, profile visit, follow, next action, testing, and what not to post.",
    eyebrow: "Instagram Reels Strategy",
    intro: "A Reel should do more than collect views. It should reach a useful person, hold attention long enough to make one point, and create a reason to visit or act.",
    readTime: "9 min read",
    sections: [
      { heading: "Decide who the Reel is for", paragraphs: ["Do not begin with the trend, camera, or edit. Begin with the person. What do they already know? What problem, desire, doubt, or curiosity would make them stop?", "A broad topic may produce broad reach. That can be useful for some accounts. For most businesses, relevance matters more than reaching everyone."], callout: "The right viewer is more valuable than a random viewer." },
      { heading: "Make the hook earn attention", paragraphs: ["The opening should help the intended viewer decide quickly. A hook can name a problem, make a useful promise, challenge a belief, show an outcome, or begin a story. It should match what the Reel actually delivers.", "A misleading opening may increase early retention and damage trust. Packaging matters, but the content must pay off the package."] },
      { heading: "Retention comes from useful progression", bullets: ["Remove slow context that the viewer does not need", "Give each sentence or shot a reason to remain", "Use specific examples instead of repeating the claim", "Create visual change when it supports understanding", "Move from problem to explanation to useful conclusion", "End when the point is complete"], paragraphs: ["Fast editing is not the same as good retention. The viewer stays when the next moment feels worth seeing."] },
      { heading: "Choose a topic the account should own", paragraphs: ["A business needs enough topic consistency for people and Instagram to understand the page. Random trends can create isolated spikes while making the account harder to remember.", "Build repeatable topic areas around customer questions, problems, buying decisions, expertise, proof, and useful points of view. Repeat the territory without repeating the same Reel." ] },
      { heading: "Plan the profile visit", paragraphs: ["A Reel can work and the account can still fail. When someone visits, the profile image, name, bio, pinned posts, highlights, proof, and link should continue the same story.", "If the Reel promises help with a problem but the profile looks unrelated, the visit is wasted. If the page is clear but gives no reason to follow, attention leaves."], callout: "The Reel earns the visit. The profile earns the next step." },
      { heading: "Use a next action that fits", bullets: ["Follow for a clear repeated benefit", "Save a useful process or checklist", "Share with a specific person", "Comment when a real conversation helps", "DM a useful word or question", "Visit a relevant page or booking path"], paragraphs: ["Do not force a sales action into every Reel. Match the request to the viewer’s level of trust and the content they just watched."] },
      { heading: "Test ideas, not only edits", paragraphs: ["Testing can change the topic, audience angle, first line, structure, length, visual format, presenter, caption, cover, or call to action. Record what changed so the result teaches you something.", "One post does not prove a format. Look for patterns across several useful tests and compare reach, retention, profile visits, follows, DMs, and business actions." ] },
      { heading: "Know what not to post", paragraphs: ["Do not publish a trend simply because it is popular. Do not keep a topic because one wrong audience made it spike. Do not turn every idea into a Reel when a carousel, story, pinned post, or direct answer would work better.", "A strategy creates choices. It also creates exclusions." ] },
    ],
    related: [
      { href: "/instagram-reels-agency", label: "Instagram Reels Agency", copy: "See the idea-to-testing production system." },
      { href: "/instagram-management-services", label: "Instagram Management", copy: "Connect Reels to the full account path." },
      { href: "/instagram-audit", label: "Free Instagram Audit", copy: "Find where your Reel-to-profile path breaks." },
    ],
  },
  {
    slug: "instagram-content-strategy-for-business",
    seoTitle: "Instagram Content Strategy for Business | Project Monet",
    title: "How to build an Instagram content strategy for business",
    description: "A plain-language Funnel-First Instagram content strategy covering audience, positioning, pillars, formats, profile, CTAs, measurement, and iteration.",
    modifiedAt: "2026-09-02",
    eyebrow: "Instagram Content Strategy",
    intro: "A content strategy is a set of useful choices. It explains who the account is for, what it should become known for, what to publish, and what the content should make easier.",
    readTime: "10 min read",
    sections: [
      { heading: "Start with the audience you can help", paragraphs: ["Describe the people the business can realistically serve. Use their situation, problem, level of knowledge, location where relevant, and buying context. Avoid a vague audience such as ‘everyone who wants to grow.’", "The useful audience shapes the examples, language, proof, format, and call to action." ] },
      { heading: "Make the page position clear", paragraphs: ["Positioning answers three questions quickly: Who is this for? What does the account help with? Why should someone believe or remember it?", "The name, bio, pinned posts, highlights, visual direction, and repeated topics should support the same answer. Content cannot compensate forever for a page that sends mixed signals."], callout: "A visitor should not need ten posts to understand the account." },
      { heading: "Build content pillars from real jobs", bullets: ["Help the audience understand a problem", "Teach a useful decision or process", "Show proof, experience, or how the work happens", "Answer doubts and buying objections", "Express a relevant point of view", "Make the offer and next step easier to understand"], paragraphs: ["Pillars are not labels for decoration. Each one should serve a repeatable audience or business need."] },
      { heading: "Choose the right format for the idea", paragraphs: ["Use Reels when motion, voice, demonstration, story, or broad discovery helps. Use carousels when the reader benefits from steps, comparisons, examples, or saving. Use Stories for timely context, conversation, reminders, and lighter proof.", "The strongest format is the one that helps the idea land. A strategy should not force every message into the current popular format." ] },
      { heading: "Connect content to the profile", paragraphs: ["Every useful piece of content creates an expectation. The profile should confirm it. Pinned posts can orient a new visitor. Highlights can answer common questions. The link and contact path should match the action the business wants.", "If the content attracts one audience and the profile speaks to another, growth becomes noisy." ] },
      { heading: "Give the viewer a reasonable next action", bullets: ["Follow for a specific ongoing benefit", "Save or share a useful resource", "Read the pinned explanation", "Send a DM with a real question", "Book, buy, visit, or enquire when trust is sufficient"], paragraphs: ["A call to action is not always a command at the end of a caption. The entire page can make the next step obvious." ] },
      { heading: "Measure the path, not one number", paragraphs: ["Track reach, profile visits, follows, engagement, DMs, leads, and business actions. Compare the result with the job of the content. A trust-building answer may not need mass reach. A discovery Reel should do more than please existing followers.", "Use comments and DMs as qualitative evidence too. They can reveal which point was clear, confusing, useful, or attractive to the wrong people." ] },
      { heading: "Iterate without losing the strategy", paragraphs: ["Change hooks, examples, structures, formats, presenters, topics, and calls to action when evidence gives you a reason. Keep the audience and account position stable long enough to learn.", "Do not rebuild the plan after every weak post. Do not repeat a failing format just because it is on the calendar. Improvement needs both consistency and judgment."], callout: "Growth is knowing what to post — and what not to post." },
    ],
    related: [
      { href: "/instagram-content-creation-services", label: "Content Creation", copy: "Turn the strategy into scripts, Reels, carousels, and captions." },
      { href: "/instagram-management-services", label: "Instagram Management", copy: "See how publishing and iteration fit the system." },
      { href: "/resources/turn-instagram-reach-into-leads", label: "Turn Reach Into Leads", copy: "Connect content choices to profile visits, trust, and action." },
      { href: "/instagram-audit", label: "Free Instagram Audit", copy: "Find the clearest strategy gap in the current account." },
    ],
  },
  {
    slug: "instagram-profile-optimization",
    seoTitle: "Instagram Profile Optimization Guide | Project Monet",
    title: "Instagram profile optimization: turn visits into useful action",
    description: "Improve your Instagram profile image, name, username, bio, offer, proof, pinned posts, highlights, link, CTA, search relevance, and conversion path.",
    eyebrow: "Instagram Profile Optimization",
    intro: "Content earns attention. The profile helps a visitor decide whether to follow, trust, click, message, buy, book, or leave.",
    readTime: "9 min read",
    sections: [
      { heading: "Use a profile image people can recognise", paragraphs: ["A person-led account usually needs a clear face. A business account usually needs a legible approved mark. The image appears small, so tiny text and complicated scenes often fail.", "Keep the profile image consistent enough to be recognised across Reels, comments, DMs, and search results." ] },
      { heading: "Make the name and username usable", paragraphs: ["The username should be easy to type, say, and remember where possible. The name field can help people understand the person, business, category, or location without stuffing keywords.", "Do not change a recognised username casually. Balance clarity with the cost of breaking recognition or links." ] },
      { heading: "Write a bio that answers the visitor", bullets: ["Who is the account for?", "What does it help with or offer?", "What makes the promise credible or distinct?", "What should the visitor do next?"], paragraphs: ["A clever line is useful only when it remains clear. Avoid internal language the customer does not use. Keep claims accurate and current."], callout: "Clarity beats a bio that sounds impressive but says little." },
      { heading: "Show the offer and proof", paragraphs: ["The visitor should be able to find the product, service, expertise, result, process, or reason to trust. Proof can be creator experience, business credentials, demonstrations, authorised customer evidence, process transparency, or useful depth.", "Label proof honestly. Founder results are not client results. A business claim should connect to evidence the account can support." ] },
      { heading: "Use pinned posts as an orientation layer", bullets: ["Start here or what the account is about", "The core offer or how the business helps", "Strong proof, process, story, or answer to a major doubt"], paragraphs: ["Pinned posts should help a new visitor. They do not have to be the three most viral pieces of content." ] },
      { heading: "Make Highlights earn their space", paragraphs: ["Highlights can explain services, products, proof, FAQs, process, location, results, team, or how to buy. Remove outdated information and empty categories.", "Use names people understand. A beautiful cover does not help if the visitor cannot predict what is inside." ] },
      { heading: "Choose one clear link path", paragraphs: ["The link should continue the promise of the page. If several destinations matter, keep the choices limited and labelled. Do not make a warm visitor search through an unrelated company homepage.", "Check that the landing page works on mobile, loads quickly, matches the offer, and makes the next action clear." ] },
      { heading: "Support search and discovery naturally", paragraphs: ["The name, bio, topic consistency, captions, and visible profile structure can help Instagram and people understand the account. Use relevant words naturally. Do not repeat keywords until the page becomes hard to read.", "Instagram SEO can improve discoverability. The profile still needs to convert that discovery into understanding and action." ] },
      { heading: "Review the profile as one path", paragraphs: ["Open the account as if you know nothing about the business. Can you understand it in seconds? Do the most recent and pinned posts support the bio? Is the proof clear? Is the next action possible?", "Profile optimization is not a one-time decoration project. Update the page when the offer, audience, proof, or content direction changes." ] },
    ],
    related: [
      { href: "/instagram-seo-services", label: "Instagram SEO Services", copy: "Improve how people find and understand the page." },
      { href: "/instagram-management-services", label: "Instagram Management", copy: "Connect profile work to content and publishing." },
      { href: "/instagram-audit", label: "Free Instagram Audit", copy: "Get a human review of the current profile path." },
    ],
  },
  {
    slug: "instagram-seo-guide",
    seoTitle: "Instagram SEO Guide for Business | Project Monet",
    title: "Instagram SEO: what it is, what it is not, and how to use it",
    description: "A plain-language Instagram SEO guide covering profile relevance, content topics, captions, natural keywords, discoverability, and conversion.",
    modifiedAt: "2026-09-02",
    eyebrow: "Instagram SEO Guide",
    intro: "Instagram SEO helps the platform and people understand what an account and its content are about. It can support discovery. It cannot repair an unclear offer or guarantee reach.",
    readTime: "9 min read",
    sections: [
      { heading: "Instagram SEO is not Google SEO", paragraphs: ["Instagram and Google are different products with different ranking and discovery systems. Some ideas overlap: clear topics, useful language, relevance, and content people value. The tactics and results are not identical.", "Do not treat a caption like a web page that needs a repeated keyword. Write for the person first and give Instagram enough clear context to classify the content."], callout: "Instagram SEO is context and discoverability — not a magic ranking switch." },
      { heading: "Make the profile topic clear", paragraphs: ["The username, name field, bio, category, recent content, and pinned posts all send signals. They should make sense together.", "If the bio says one thing and the last twenty posts cover unrelated trends, the account is harder for people to understand and remember." ] },
      { heading: "Choose topics with consistent relevance", paragraphs: ["Topic consistency does not mean repeating one phrase. It means returning to a useful area from different angles: questions, examples, mistakes, stories, comparisons, demonstrations, and opinions.", "A clear topic history helps the audience know why to follow. It also gives the platform more context about where the content may be relevant." ] },
      { heading: "Use captions to add real context", bullets: ["Name the subject clearly", "Explain the point the Reel or carousel cannot show alone", "Use the words the intended audience naturally uses", "Add useful examples, distinctions, or next steps", "Avoid copied keyword blocks and unrelated hashtags"], paragraphs: ["A short caption can be enough when the visual content is clear. A longer caption can help when it adds meaning. Length is not the strategy." ] },
      { heading: "Use keywords naturally", paragraphs: ["Relevant words can appear in the name field, bio, on-screen text, spoken content, caption, and accessibility text where they genuinely fit. Use variations because people describe the same need in different ways.", "Do not sacrifice clarity to fit every possible phrase. Repetition that feels unnatural can make the content worse for the person it is supposed to help." ] },
      { heading: "Think beyond search results", paragraphs: ["People discover content through search, recommendations, Explore, shares, Reels, profiles, and other surfaces. Instagram SEO supports understanding across discovery, not only a typed query.", "That is why watch behaviour, relevance, response, and account consistency still matter. A keyword alone does not create useful distribution." ] },
      { heading: "Convert discovery after it happens", paragraphs: ["A discovered Reel can lead to a profile visit. The profile then needs a clear promise, reason to follow, proof, and next action. Search visibility without profile clarity produces shallow traffic.", "Track more than impressions. Look at profile visits, follows, saves, shares, DMs, link actions, and the quality of the people responding." ] },
      { heading: "A simple Instagram SEO workflow", bullets: ["Define the useful audience and main topic territory", "Review the profile name, bio, and pinned orientation", "Build repeatable content themes around real questions", "Use clear spoken, visual, and caption context", "Publish consistently enough to create a topic history", "Measure discovery and what happens after the visit", "Improve weak profile and content signals"], paragraphs: ["This work belongs inside a wider content and account strategy. It should make the page easier to find and easier to understand." ] },
    ],
    related: [
      { href: "/instagram-seo-services", label: "Instagram SEO Services", copy: "See how Project Monet improves discoverability and profile clarity." },
      { href: "/resources/instagram-profile-optimization", label: "Profile Optimization", copy: "Turn discovery into a clearer profile decision." },
      { href: "/instagram-audit", label: "Free Instagram Audit", copy: "Find the account’s clearest discoverability gaps." },
      { href: "/resources/why-instagram-is-not-growing", label: "Why Instagram Is Not Growing", copy: "Diagnose the account and discoverability problems that hold it back." },
    ],
  },
  {
    slug: "how-to-get-leads-from-instagram",
    seoTitle: "How to Get Leads from Instagram | Project Monet",
    title: "How to get leads from Instagram without judging success by views",
    description: "Build the path from Instagram reach to profile visits, trust, calls to action, DMs, leads, and business outcomes—and see why views alone can fail.",
    modifiedAt: "2026-09-02",
    eyebrow: "Instagram Leads",
    intro: "Instagram does not turn a view into a lead automatically. The viewer must be relevant, understand the account, trust the business, see a useful next step, and be able to take it.",
    readTime: "9 min read",
    sections: [
      { heading: "Reach the kind of person who may act", paragraphs: ["A large audience of people outside the market can create impressive numbers and few enquiries. Define the customer situation, location where relevant, problem, desire, and level of awareness before choosing topics.", "Content can reach beyond likely buyers and still be useful. The problem begins when the wrong audience becomes the main source of growth and shapes the account around irrelevant attention." ] },
      { heading: "Earn the profile visit", paragraphs: ["A Reel or carousel should create enough relevance, curiosity, or trust for the intended person to visit. That can come from a useful answer, credible opinion, demonstration, story, or clear connection to a problem.", "Do not hide the topic behind vague hooks. The right viewer needs to recognise why the content matters." ] },
      { heading: "Build trust on the page", bullets: ["A clear offer and intended audience", "Useful depth across recent posts", "Accurate proof and credentials", "Pinned explanations", "Visible people or process where appropriate", "Consistent facts, tone, and next steps"], paragraphs: ["Trust is not only a testimonial. It can come from clarity, specificity, demonstration, honest limits, and the quality of the thinking." ] },
      { heading: "Choose a call to action that matches trust", paragraphs: ["A cold viewer may be ready to follow or save, not book a call. A person who has watched several useful posts and understands the offer may be ready to DM, enquire, or buy.", "Use low-friction next steps when the decision is early. Use direct business actions when the content and profile have answered enough questions."], callout: "The best CTA is the next reasonable step, not the biggest possible ask." },
      { heading: "Make DMs easy to start and handle", paragraphs: ["A DM prompt should give the person a clear reason and enough context. ‘DM us’ is weaker than explaining what they can ask, receive, check, or discuss.", "The business also needs a response process. Decide who replies, how quickly, which questions qualify the lead, and where the conversation moves next. Do not collect DMs the team cannot handle." ] },
      { heading: "Remove landing-page friction", paragraphs: ["If the CTA uses a link, the destination should load well on mobile, match the message, explain the offer, and keep the action visible. Too many choices can stop a warm visitor.", "Track the handoff. A strong Instagram result can be lost by a broken form, slow page, unclear booking flow, or follow-up delay." ] },
      { heading: "Measure the complete path", bullets: ["Reach from relevant content", "Profile visits", "Follows and returning attention", "Saves, shares, and useful engagement", "DM starts and qualified conversations", "Form leads, calls, bookings, or purchases", "Lead quality and business outcome"], paragraphs: ["Not every account can connect every sale perfectly. Use the strongest available evidence and keep definitions consistent. Ask leads how they found the business when tracking is limited." ] },
      { heading: "Why high views can produce no leads", paragraphs: ["The content may attract entertainment seekers instead of buyers. The profile may be unclear. The offer may not appear. The proof may be weak. The CTA may ask too much, too early. The link or response process may fail.", "Do not solve every lead problem by making more Reels. Find the broken step in the path first." ] },
    ],
    related: [
      { href: "/instagram-management-services", label: "Instagram Management", copy: "Build and improve the complete account path." },
      { href: "/resources/instagram-reels-strategy-for-business", label: "Reels Strategy", copy: "Connect hooks and retention to profile action." },
      { href: "/resources/instagram-content-strategy-for-business", label: "Content Strategy", copy: "Choose topics and formats that support the wider account path." },
      { href: "/instagram-audit", label: "Free Instagram Audit", copy: "Find the clearest break between content and leads." },
    ],
  },
  {
    slug: "why-instagram-is-not-growing",
    seoTitle: "Why Your Instagram Is Not Growing | Project Monet",
    title: "Why your Instagram is not growing—and what to check first",
    description: "Diagnose wrong-audience reach, unclear positioning, weak hooks, random topics, poor profiles, no reason to follow, weak testing, and bad measurement.",
    modifiedAt: "2026-09-02",
    eyebrow: "Instagram Growth Problems",
    intro: "Posting more may increase output without fixing growth. The real problem may sit in the audience, page, topic, hook, profile, follow reason, testing, or measurement.",
    readTime: "10 min read",
    sections: [
      { heading: "The content reaches the wrong audience", paragraphs: ["A post can perform well with people who are unlikely to care about the business. If that audience follows, future content may be shown to more of the wrong people.", "Check which topics and formats create the spike. Read comments, profile actions, locations where relevant, and the kinds of accounts engaging. High reach is not automatically healthy growth." ] },
      { heading: "The page is hard to understand", paragraphs: ["A visitor may like one post and still leave because the profile does not explain who it is for, what it offers, or why following will be useful.", "Review the name, bio, recent topics, pinned posts, highlights, proof, and link. They should tell one connected story."], callout: "If people cannot understand the page, they cannot make a confident follow decision." },
      { heading: "The topics change too often", paragraphs: ["Random trends, personal updates, broad motivation, product posts, and unrelated tips can make the account feel active but forgettable. The audience cannot predict the benefit of following.", "Choose a useful topic territory and explore it through different questions, examples, stories, formats, and points of view." ] },
      { heading: "The hooks do not help the right person stop", paragraphs: ["A weak opening may be vague, slow, familiar, or focused on the creator instead of the viewer. A strong hook makes the subject and value clear quickly.", "Do not use misleading drama to force attention. Test specificity, problem framing, outcome, contrast, story tension, and visual demonstration." ] },
      { heading: "There is no reason to follow", bullets: ["The account does not promise a repeated benefit", "Recent posts do not support the same useful territory", "The best orientation content is not pinned", "Content answers one question but gives no reason to return", "The page looks like a catalogue or posting archive"], paragraphs: ["A follow is a future-value decision. Make the future value easy to see." ] },
      { heading: "The profile loses the visit", paragraphs: ["Content may be earning profile visits while the profile fails to convert them. Compare reach with profile visits, then compare profile visits with follows, link actions, or DMs.", "If visits are low, examine the content’s relevance and curiosity. If visits are healthy but follows are weak, examine positioning, proof, topic consistency, and reason to follow." ] },
      { heading: "The account chases random trends", paragraphs: ["A trend can be a useful format or distribution opportunity when it fits the audience and topic. It becomes harmful when the account bends its identity around whatever is popular.", "Ask whether the trend helps the intended person understand, trust, remember, or act. If not, skip it." ] },
      { heading: "There is no real testing system", paragraphs: ["Changing everything at once creates activity without learning. Test one meaningful variable: topic, hook, presenter, structure, length, cover, caption, or CTA.", "Record what was different and what happened across reach, retention, profile visits, follows, engagement, and actions. One result is a clue, not a law." ] },
      { heading: "The team measures the wrong thing", paragraphs: ["Follower count and views matter in context. They do not explain whether the account reached useful people or helped the business.", "Choose metrics that match the content job. A discovery Reel, proof post, objection answer, and direct offer should not be judged by one identical number." ] },
      { heading: "What to check first", bullets: ["Who is actually seeing and following the account?", "Can a new visitor understand the page quickly?", "Are the recent topics connected?", "Do the hooks make the value clear?", "Is there a repeated reason to follow?", "Does the profile make the next action easy?", "Are tests producing learning?", "Do the metrics reflect the business path?"], paragraphs: ["If several parts are unclear, start with an audit. Fixing the earliest broken step often makes later content more valuable." ] },
    ],
    related: [
      { href: "/instagram-audit", label: "Free Instagram Audit", copy: "Get a human diagnosis of the account’s clearest problems." },
      { href: "/instagram-management-services", label: "Instagram Management", copy: "Build a connected strategy, profile, and content system." },
      { href: "/resources/instagram-profile-optimization", label: "Profile Optimization", copy: "Check whether profile visits become follows and action." },
      { href: "/resources/instagram-seo-guide", label: "Instagram SEO Guide", copy: "Check whether the account is easy to understand and discover." },
    ],
  },
  {
    slug: "instagram-reels-for-small-business",
    seoTitle: "Instagram Reels for Small Business | Project Monet",
    title: "Instagram Reels for small businesses",
    description: "Practical Reel ideas for small businesses: local discovery, founder-led content, proof, FAQs, objections, education, trust, and useful CTAs.",
    modifiedAt: "2026-09-02",
    eyebrow: "Instagram Reels for Small Business",
    intro: "A small business does not need national fame from every Reel. It needs useful people to discover the offer, understand it, trust it, and know how to buy, book, visit, or ask.",
    readTime: "9 min read",
    sections: [
      { heading: "Use local relevance when the business is local", paragraphs: ["If the business serves a city, neighbourhood, or delivery area, make that context easy to understand. Show the place, service area, local use case, language where useful, and practical details a customer needs.", "Do not add a city name to unrelated content and call it local strategy. The Reel itself should be relevant to someone in that market." ] },
      { heading: "Let a founder or expert explain the business", paragraphs: ["People often trust people before company pages. A founder, specialist, maker, chef, consultant, doctor, trainer, or team member can explain choices, answer doubts, and show the thinking behind the service.", "This does not require becoming an influencer. Use a person when their knowledge, presence, or story makes the business easier to trust."], callout: "Be recognisable to the right people, not famous to everyone." },
      { heading: "Show product or service proof", bullets: ["A product in use", "A service process from start to finish", "Materials, ingredients, tools, or quality checks", "Before-and-after evidence you can support", "Customer proof you have permission to publish", "The outcome and the limits around it"], paragraphs: ["Proof should be accurate and specific. Avoid exaggerated claims that the business cannot support." ] },
      { heading: "Turn FAQs into Reels", paragraphs: ["Write down the questions people ask before buying, booking, visiting, or sending a DM. Each strong question can become a clear Reel.", "Answer price context, timing, process, fit, location, delivery, preparation, maintenance, comparison, and what happens next. A useful answer can reduce sales friction before the conversation begins." ] },
      { heading: "Answer objections without becoming defensive", paragraphs: ["Common objections reveal where trust or understanding is weak. Explain why the service costs what it does, who it is not for, what the process requires, and how to choose responsibly.", "Do not attack alternatives or shame the customer. Give them a better decision." ] },
      { heading: "Use behind-the-scenes content with a point", paragraphs: ["A random day-in-the-life clip may be pleasant but unclear. Show the part of the process that proves care, skill, speed, hygiene, quality, customisation, or reliability.", "Add enough context for a new viewer to understand why the moment matters." ] },
      { heading: "Teach what helps the buyer", bullets: ["How to choose the right option", "Mistakes to avoid before buying", "What affects price or timing", "How to prepare for the service", "How to use or care for the product", "What a good result realistically looks like"], paragraphs: ["Educational content works best when it connects expertise to a real customer decision. Avoid tips that attract people who will never need the business." ] },
      { heading: "Build trust across the account", paragraphs: ["One Reel cannot carry the whole business. The bio, pinned posts, highlights, recent content, proof, location, contact method, and link should support it.", "If a Reel reaches the right local person, make the profile ready for that visit." ] },
      { heading: "Give a clear, practical CTA", paragraphs: ["Tell people whether to DM, call, WhatsApp, book, visit, check availability, use a link, or follow for a specific reason. Include location, service area, timing, or qualification context when it prevents confusion.", "Choose one next action. Too many choices can turn interest into delay." ] },
      { heading: "Measure business usefulness", paragraphs: ["Track reach and watch behaviour, then look at profile visits, follows, saves, shares, DMs, WhatsApp starts, calls, bookings, store visits, or purchases where the business can measure them.", "A Reel with modest views can be valuable if it reaches local buyers and creates action. A broad viral Reel can be less valuable if it produces only distant, irrelevant attention." ] },
    ],
    related: [
      { href: "/instagram-marketing-for-small-business", label: "Instagram for Small Business", copy: "See the full find-understand-trust-act account path." },
      { href: "/instagram-reels-agency", label: "Instagram Reels Agency", copy: "Build and test Reels with a clear business job." },
      { href: "/instagram-audit", label: "Free Instagram Audit", copy: "Find what is holding the current account back." },
    ],
  },
  {
    slug: "when-instagram-virality-helps-a-business",
    seoTitle: "When Instagram Virality Helps a Business | Project Monet",
    title: "When Instagram virality helps a business—and when it doesn’t",
    description: "When broad Instagram reach supports a business, when it becomes vanity attention, and how audience, offer, profile, and measurement change the result.",
    eyebrow: "Useful Instagram Virality",
    intro: "Virality and business value are not opposites. Broad reach becomes useful when the content, audience, account, offer, and next action are connected. Without that connection, a large number can remain only a large number.",
    readTime: "11 min read",
    publishedAt: "2026-09-02",
    modifiedAt: "2026-09-02",
    sections: [
      { heading: "Start with the job of the reach", paragraphs: ["A business Reel can introduce a useful idea to people who did not know the company existed. It can make a founder recognisable, create category awareness, earn profile visits, answer a widespread problem, or give the right audience a reason to remember the offer.", "That is different from treating the highest possible view count as the only goal. Before scaling distribution, define what the account should become known for and what a relevant viewer should understand or do next."], callout: "Useful virality expands a relevant message. Random virality expands a number." },
      { heading: "Broad distribution can still find a specific audience", paragraphs: ["A Reel does not have to reach only immediate buyers to help a business. Useful ideas can travel through peers, employees, investors, partners, future customers, and people who influence a buying decision.", "The question is whether the content remains connected to the business territory. A B2B founder can use a broadly understandable problem, opinion, or story without turning the account into unrelated entertainment. The broad frame earns attention; the specific expertise and profile help the right people self-select." ] },
      { heading: "When broad reach becomes useful", bullets: ["The topic is connected to a real audience problem or desire", "The account clearly explains who it helps and what it offers", "The Reel creates a credible reason to visit the profile", "Pinned content and recent posts deepen the same useful territory", "The next action matches the viewer’s level of trust", "The business can handle the attention, questions, or leads that follow"], paragraphs: ["Not every viewer will become a buyer. The value comes from increasing the number of relevant people who can discover, understand, remember, and act—not from pretending every impression has the same commercial value." ] },
      { heading: "When virality becomes useless or harmful", paragraphs: ["Reach becomes weak business proof when the topic attracts people with no connection to the market, the hook promises something the account does not deliver, or the format trains the audience to expect unrelated entertainment.", "It can also expose an unprepared account. If the bio is unclear, the offer is hidden, recent posts contradict each other, proof is missing, or the CTA has nowhere sensible to go, a surge of profile visits may leave without understanding the business."], bullets: ["Random trend participation with no topic fit", "Misleading hooks that earn the wrong click", "Follower growth from an audience the business cannot serve", "No profile explanation or reason to follow", "No practical path from interest to conversation or action"] },
      { heading: "Prepare the profile before scaling reach", paragraphs: ["Project Monet uses Funnel-First thinking: build the machine before pouring traffic into it. That means clarifying the audience, positioning, offer connection, content territory, profile structure, proof, links, and next action before treating more distribution as the solution.", "The path can be simple: Reach → Profile visit → Understanding → Trust or follow → Relevant CTA → DM, lead, or business action. Each step can fail independently, so the account should be examined as a system." ] },
      { heading: "Founder and B2B virality needs context", paragraphs: ["A founder does not need to copy consumer entertainment to reach widely. Strong distribution can come from a sharp point of view, a costly mistake explained clearly, a useful contrast, a story with a business lesson, a category myth, or an expert answer to a problem many people recognise.", "For B2B accounts, the audience may be smaller and the buying path longer. Profile visits, saves, shares into relevant teams, qualified follows, repeat exposure, DMs, and sales conversations can matter alongside views. One Reel cannot be credited for every later decision, but the account can still measure whether the right signals improved." ] },
      { heading: "Some accounts need a baseline first", paragraphs: ["A performance engagement needs enough trustworthy history to understand the account and measure change fairly. An account with little comparable content, unclear positioning, unhealthy signals, or unreliable historical activity may not yet support a credible baseline.", "That does not mean virality is permanently wrong for the account. A period of controlled management can establish the funnel, test content territory, produce comparable organic history, and show whether broader distribution has a realistic role." ] },
      { heading: "How Project Monet evaluates fit", bullets: ["Audience and business objective", "Offer clarity and path after discovery", "Account history, health, and trustworthy baseline", "Niche and content opportunity", "Available footage, expertise, and spokesperson access", "Brand, factual, legal, and safety guardrails", "Capacity to test consistently", "Whether organic Instagram performance can be measured fairly"], paragraphs: ["Budget alone does not qualify an account. Viral Mandate is a six-month performance engagement for eligible accounts; Standard Management may be the better tool when the account first needs clarity, control, or a measurement foundation." ] },
      { heading: "Measure more than the biggest number", paragraphs: ["Views show distribution. They do not prove profile understanding, trust, leads, sales, or revenue. Review reach with profile visits, follows, saves, shares, relevant engagement, DMs, lead quality, and business actions where the data is available.", "Project Monet does not promise that virality automatically creates revenue. The practical goal is to pursue organic distribution inside a prepared account system, then judge whether the attention moved through the business path." ] },
    ],
    related: [
      { href: "/viral-mandate", label: "Viral Mandate", copy: "See how the qualified six-month performance engagement works." },
      { href: "/resources/turn-instagram-reach-into-leads", label: "Turn Reach Into Leads", copy: "Build the steps between discovery, trust, and action." },
      { href: "/instagram-management-services", label: "Instagram Management", copy: "Establish the account system and improve it over time." },
      { href: "/instagram-audit", label: "Free Instagram Audit", copy: "Find out which part of the current path needs attention first." },
    ],
  },
  {
    slug: "turn-instagram-reach-into-leads",
    seoTitle: "How to Turn Instagram Reach Into Leads | Project Monet",
    title: "How to turn Instagram reach into DMs, leads and demand",
    description: "Build the Funnel-First path from Instagram reach to profile understanding, trust, a relevant call to action, DMs, leads, and useful business demand.",
    eyebrow: "Instagram Reach to Leads",
    intro: "Reach creates an opportunity, not a lead. The account still has to help the right person understand the business, trust what they see, and take a sensible next step.",
    readTime: "11 min read",
    publishedAt: "2026-09-02",
    modifiedAt: "2026-09-02",
    sections: [
      { heading: "The complete path", paragraphs: ["Project Monet plans around a simple sequence: Reach → Profile visit → Profile understanding → Trust or follow → Relevant CTA → DM, lead, or business action.", "A weak result does not always mean the Reel failed. The break may happen after the view: few profile visits, an unclear bio, no useful proof, a mismatched CTA, a slow landing page, or poor follow-up. Find the broken step before asking for more volume."], callout: "Build the machine before pouring traffic into it." },
      { heading: "Reach people who can care", paragraphs: ["Start with the audience situation, not a generic demographic. What problem are they facing? What are they trying to decide? What belief, mistake, objection, or opportunity would make them stop?", "Broad reach can help when the topic remains connected to the offer and lets relevant people self-select. Random reach becomes noise when the format succeeds only by abandoning the account’s useful territory." ] },
      { heading: "Give the viewer a reason to visit", paragraphs: ["A Reel should create a clear bridge to the profile. That bridge can be expertise, a strong opinion, a useful story, a demonstration, a promised deeper explanation, or curiosity about how the business approaches the problem.", "Avoid hiding the real subject behind vague suspense. A high-quality profile visit comes from someone who understands enough of the topic to want more—not from someone tricked into checking who posted it." ] },
      { heading: "Make the profile understandable in seconds", bullets: ["A name and bio that identify the useful territory", "A clear audience or problem where appropriate", "An offer people can understand without decoding jargon", "Pinned posts that orient a first-time visitor", "Proof and limits that are accurately stated", "One practical link or contact path"], paragraphs: ["The profile does not need to explain the whole company. It needs to answer the visitor’s first questions: Is this relevant to me? Why should I trust it? What can I do next?" ] },
      { heading: "Use pinned content to deepen trust", paragraphs: ["Pinned posts can introduce the point of view, explain the offer, show how the process works, answer a major objection, or present proof with clear attribution. Recent content should support the same account promise instead of contradicting it.", "Trust can come from specificity, useful thinking, honest limits, demonstrated work, clear process, and consistent facts. It should not depend on fabricated testimonials or inflated claims." ] },
      { heading: "Match the CTA to the amount of trust", paragraphs: ["Someone discovering the account for the first time may reasonably follow, save, view a pinned post, or ask a simple question. A person who understands the offer and has seen enough proof may be ready to request an audit, send a qualified DM, book, or enquire.", "Do not make every post shout the largest possible ask. Choose the next reasonable action, state what the person will receive, and keep the path easy on mobile."], callout: "A CTA works better when the page has already answered the doubt behind it." },
      { heading: "Design DMs for a real conversation", paragraphs: ["A useful DM prompt gives context. Explain what the person can ask, check, receive, or discuss. Then decide who responds, what information qualifies the opportunity, and how the conversation moves into the business process.", "More DMs are not automatically better if they come from the wrong audience or the team cannot handle them. Measure relevant conversations and next steps, not only message count." ] },
      { heading: "Measure each handoff", bullets: ["Reach and watch behaviour", "Profile visits from relevant content", "Follows and returning attention", "Saves, shares, and useful engagement", "CTA taps and DM starts", "Qualified leads or conversations", "Bookings, calls, opportunities, or purchases where measurable"], paragraphs: ["No single dashboard proves the whole customer journey. Use Instagram Insights, link or form data, CRM records where available, and direct source questions consistently. Treat imperfect attribution honestly rather than assigning every sale to the last Reel viewed." ] },
      { heading: "Why viral views can still produce no leads", paragraphs: ["The audience may be unrelated, the topic may be entertaining but commercially disconnected, the profile may be unclear, the offer may be weak, the CTA may not match trust, or the business may fail to respond. The view count cannot repair those gaps by itself.", "This is why Project Monet connects distribution to Funnel-First positioning and profile work. Viral Mandate pursues qualified organic Instagram performance for eligible accounts; it does not promise sales or revenue merely because a signed Instagram performance result is achieved." ] },
      { heading: "Improve the earliest weak step", paragraphs: ["If reach is low, test topic, hook, packaging, retention, and distribution fit. If profile visits are low, strengthen the bridge between content and account. If visits are healthy but follows or DMs are weak, improve positioning, proof, offer clarity, pinned content, and the next action.", "Change one meaningful variable at a time where possible. The goal is not endless activity. It is a system that learns which content brings useful people closer to the business." ] },
    ],
    related: [
      { href: "/instagram-management-services", label: "Instagram Management", copy: "Build and improve the complete account path." },
      { href: "/resources/when-instagram-virality-helps-a-business", label: "When Virality Helps", copy: "See when broad reach supports a real business objective." },
      { href: "/viral-mandate", label: "Viral Mandate", copy: "Understand the qualified performance path and its limits." },
      { href: "/instagram-audit", label: "Free Instagram Audit", copy: "Find the earliest weak step in the current account." },
    ],
  },
];

export function getResourceArticle(slug: string) {
  return resourceArticles.find((article) => article.slug === slug);
}
