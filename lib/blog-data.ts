import { carePlans, carePriceChoices } from './care-plans'

export interface BlogArticle {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt?: string
  readingTime: string
  content: string
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'how-much-does-a-website-cost-in-south-africa',
    title: 'How much does a website cost in South Africa?',
    description: 'A practical guide to website costs in South Africa. Understand what affects pricing, what you should expect at different budget levels, and how to avoid surprises.',
    publishedAt: '2026-10-09',
    updatedAt: '2026-10-10',
    readingTime: '8 min read',
    content: `
> **Pricing note:** The figures below are estimates as of October 2026 and may change. For current pricing, see our [pricing page](/pricing).

## Understanding website costs in South Africa

One of the first questions business owners ask when considering a new website is: "How much will it cost?" The answer depends on several factors, and there is no single price that fits every project. In this guide, we break down what affects website costs in South Africa and what you can expect at different budget levels.

## What affects the cost of a website?

Several factors influence the final price of a website:

**Complexity and functionality**
A simple starter website with a few pages and a contact form will cost significantly less than a full business website with multiple pages, blog functionality, and custom features. Online stores with product catalogues, shopping carts, and payment integration require more development time and therefore cost more.

**Design requirements**
Custom design work tailored to your brand costs more than using a pre-made template. If you need specific animations, interactive elements, or a unique visual identity, expect the design phase to take longer.

**Content creation**
Do you already have professional photos, copy, and branding materials ready? If not, content creation (photography, copywriting, logo design) adds to the overall project cost.

**Integrations and third-party services**
Connecting your website to external systems like booking platforms, payment gateways, CRM systems, or custom APIs requires additional development work.

**Ongoing maintenance and support**
Some developers include post-launch support in their pricing, while others charge separately for updates, backups, security patches, and technical support.

## Typical website cost ranges in South Africa

Here are the typical price ranges you can expect in the current South African market:

**Starter websites: from R2,500**
Professional websites for individuals, freelancers and small businesses. Usually includes pages for about, services, portfolio, and contact.

**Business websites: from R4,000**
Professional websites for small and medium businesses. Typically includes 5-7 pages (home, about, services, contact, plus additional pages), contact forms, Google Maps integration, and basic SEO setup.

**Online stores: from R7,000**
E-commerce websites with product catalogues, shopping carts, payment gateway integration, and order management. The final cost depends on the number of products and complexity of the checkout process.

**Custom web applications: from R10,000**
Dashboards, portals, booking systems, and custom functionality. These projects are priced based on the specific requirements and complexity of the system.

These are starting prices. Scope, extra pages and integrations move the final figure. Our [pricing page](/pricing) lists exactly what each package includes.

## What should be included in the price?

When comparing quotes, make sure you understand what is included. A comprehensive website package should include:

- Custom design tailored to your brand
- Mobile-responsive development (works on all devices)
- Basic SEO setup (meta tags, sitemap, search console)
- Contact form integration
- Image optimization for fast loading
- SSL certificate for security
- Launch to your domain
- Post-launch support (at least 14-30 days)

Some packages also include domain registration, launch setup, Google Business Profile setup, and training on how to update content yourself.

## Hidden costs to watch out for

Be cautious of quotes that seem too good to be true. Some developers advertise low starting prices but exclude essential features or charge extra for:

- Mobile responsiveness
- SEO setup
- Revisions and changes
- Post-launch support
- Training and documentation
- Domain setup

Always ask for a detailed breakdown of what is included in the quote before committing.

## How to get an accurate quote

The best way to get an accurate price for your specific project is to provide detailed information about your requirements. A good developer will ask about:

- Your business and goals
- Target audience
- Number of pages needed
- Specific features and functionality
- Design preferences and examples
- Timeline and budget constraints
- Content readiness

With this information, a professional developer can provide a tailored quote that reflects the actual scope of work.

## Is a website worth the investment?

For most businesses, a professional website is one of the highest-return investments you can make. Your website works 24/7, builds credibility, answers customer questions, and generates leads even when you are not available. Compared to traditional advertising, a website provides long-term value and grows with your business.

The key is to view your website as an investment in your business, not just an expense. A well-built website that clearly communicates your value proposition and makes it easy for customers to contact you can pay for itself many times over through new business opportunities.

## Next steps

If you are ready to discuss your project and get a tailored quote, reach out to us. We will review your requirements, answer your questions, and provide a clear quote with no hidden costs or surprises.
    `,
  },
  {
    slug: 'how-long-does-it-take-to-build-a-website',
    title: 'How long does it take to build a website?',
    description: 'A realistic timeline for building a website in South Africa. From initial consultation to launch day, understand each phase and what affects the timeline.',
    publishedAt: '2026-10-09',
    readingTime: '7 min read',
    content: `
## Understanding website development timelines

Another common question we hear is: "How long will it take to build my website?" The answer varies based on the complexity of the project, but most websites take between 2-6 weeks from initial consultation to launch. In this guide, we break down the typical timeline and what happens at each stage.

## The typical website development process

Most professional web development projects follow a similar process, though the exact steps may vary depending on the developer and project requirements.

**Phase 1: Discovery and planning (2-5 days)**
This is where we learn about your business, goals, target audience, and specific requirements. We discuss the scope of the project, review examples of websites you like, and clarify what success looks like for your project. By the end of this phase, we have a clear understanding of what needs to be built and a detailed project brief.

**Phase 2: Design (5-10 days)**
Based on the discovery phase, we create a custom design for your website. This includes the visual layout, colour scheme, typography, and overall user experience. We typically present the design as a mockup or prototype so you can see exactly how the website will look before development begins. This phase usually includes one or two revision rounds based on your feedback.

**Phase 3: Development (7-15 days)**
Once the design is approved, we build the website using clean, modern code. This includes setting up the structure, implementing the design, adding content, creating forms, and integrating any required functionality. For more complex projects like online stores or custom applications, this phase takes longer.

**Phase 4: Content and testing (3-5 days)**
We add all your content (text, images, videos) to the website and test everything thoroughly. This includes checking that the website works on different devices (mobile, tablet, desktop), testing all forms and links, verifying that pages load quickly, and ensuring there are no bugs or errors.

**Phase 5: Launch (1-2 days)**
Once everything is tested and approved, we launch the website to your domain and make it live. We also set up essential tools like Google Analytics and Search Console, and provide you with any training or documentation you need to manage the website going forward.

## Typical timelines by project type

**Starter websites: 1-2 weeks**
These typically include up to 4 pages and require time to showcase your work effectively. The timeline depends on how many projects you want to feature and whether you need help with content creation.

**Business websites: 3-4 weeks**
A standard business website with 5-7 pages usually takes about a month. This allows time for proper design, development, content integration, and testing. If you need custom features like booking systems or complex forms, add an extra week.

**Online stores: 4-6 weeks**
E-commerce websites take longer because of the additional functionality required: product catalogues, shopping carts, payment gateway integration, order management, and customer accounts. The timeline also depends on how many products you need to upload initially.

**Custom web applications: 6+ weeks**
Projects with custom functionality like dashboards, portals, or booking systems require more planning and development time. These projects are scoped individually based on the specific requirements.

## What can delay a website project?

Several factors can extend the timeline beyond the initial estimate:

**Slow feedback or approvals**
The development process requires your input at several stages. If feedback on designs or content takes weeks to come back, the project timeline extends accordingly. Clear communication and timely responses keep projects on track.

**Content not ready**
If you do not have your text, images, or other content prepared, we either need to wait for it or help you create it. Content creation (copywriting, photography, video production) adds time to the project.

**Scope changes**
Adding new features or pages after the project has started requires additional time. It is better to identify all requirements during the discovery phase to avoid delays later.

**Complex integrations**
Connecting your website to external systems (CRM, booking platforms, custom APIs) can take longer than expected, especially if the third-party systems have complex requirements or poor documentation.

**Revision rounds**
Most projects include 1-2 revision rounds for design. If you request significant changes after approval, or go through multiple revision cycles, the timeline extends.

## How to keep your project on schedule

**Prepare your content in advance**
Have your text, images, logo, and any other content ready before the project starts. This allows us to integrate everything during development rather than waiting for content later.

**Provide timely feedback**
When we send you designs or ask for input, respond as quickly as possible. Even a quick acknowledgment that you have received the information and will review it helps us plan the timeline.

**Be clear about requirements**
The more specific you can be about what you want at the start, the fewer surprises there will be during the project. Take time during the discovery phase to think through all your requirements.

**Trust the process**
Each phase of the project exists for a reason. Skipping steps or rushing through design and planning often leads to problems later that take more time to fix.

## What happens after launch?

Once your website is live, the build includes a defined support period for bugs and minor adjustments. After that, the site runs on a monthly website plan that covers hosting, security updates, backups, business email and technical support.

## Next steps

If you have a project in mind and want to understand the timeline, reach out to us. We will review your requirements, provide a realistic timeline, and answer any questions you have about the process.
    `,
  },
  {
    slug: 'do-i-need-a-website-or-is-a-facebook-page-enough',
    title: 'Do I need a website or is a Facebook page enough?',
    description: 'Should your business have a website, or is a Facebook page sufficient? We compare the benefits and limitations of each option for South African businesses.',
    publishedAt: '2026-10-09',
    updatedAt: '2026-10-10',
    readingTime: '9 min read',
    content: `
> **Pricing note:** The figures below are estimates as of October 2026 and may change. For current pricing, see our [pricing page](/pricing).

## The website vs social media debate

Many small business owners in South Africa ask themselves: "Do I really need a website, or is a Facebook page enough?" It is a valid question, especially when social media platforms are free and seem to offer everything a business needs to connect with customers. The answer depends on your goals, but for most businesses serious about growth, a website provides significant advantages that social media alone cannot match.

## The case for Facebook pages

Facebook pages are popular for good reasons. They are free to set up, easy to use, and provide a way to connect with customers where they already spend time. For some businesses, especially those just starting out or testing an idea, a Facebook page can be a good starting point.

**Advantages of Facebook pages:**
- Free to create and maintain
- Built-in audience of Facebook users
- Easy to post updates, photos, and promotions
- Customers can message you directly
- Reviews and ratings build social proof
- Good for local businesses with a strong community presence

**Limitations of Facebook pages:**
- You do not own the platform (Facebook can change rules, algorithms, or shut down your page)
- Limited customization and branding
- Harder to stand out among competitors and noise
- Not ideal for complex information or detailed service descriptions
- SEO benefits are limited (Facebook pages do not rank well in Google search)
- Difficult to integrate with other business systems
- Algorithm changes can reduce your visibility overnight

## The case for websites

A professional website gives you complete control over your online presence and provides a foundation for long-term business growth. While it requires an initial investment, the benefits far outweigh the costs for most businesses.

**Advantages of websites:**
- You own your website completely (no one can take it away or change the rules)
- Full customization to match your brand and communicate your value
- Better visibility in Google search results (SEO)
- Professional credibility (customers expect businesses to have websites)
- Ability to provide detailed information about your services
- Integration with email marketing, booking systems, and other tools
- Analytics and insights into customer behaviour
- Works 24/7 as a sales and information tool
- Not dependent on algorithm changes or platform policies

**Limitations of websites:**
- Requires an initial investment
- Needs domain registration (annual costs)
- Requires updates and maintenance
- You need to drive traffic to your site (through SEO, social media, or advertising)

## Why most businesses need both

The reality is that Facebook pages and websites serve different purposes, and most businesses benefit from having both. Your Facebook page is great for community engagement, quick updates, and reaching people where they already are. Your website is your professional home base, optimized for search engines, and designed to convert visitors into customers.

Think of it this way: social media is like renting space in a busy shopping mall. Lots of people walk by, but you do not control the environment, and the mall owner can change the rules whenever they want. Your website is like owning your own store. You control the experience, the branding, and the customer journey.

## When a Facebook page might be enough

There are some situations where a Facebook page alone might be sufficient, at least temporarily:

- You are testing a business idea and not sure if it will work
- You run a very local, community-based service and most customers find you through word of mouth
- You are a hobbyist or casual seller, not a serious business
- You have no budget for a website and cannot afford even the most basic option

However, even in these cases, a website becomes important as soon as you start growing and want to reach beyond your immediate network.

## When you definitely need a website

For most established businesses, a website is essential. You need a website if:

- You want to appear in Google search results when potential customers search for your services
- You offer multiple services or complex information that needs detailed explanation
- You want to build professional credibility and stand out from competitors
- You need to collect enquiries, bookings, or payments through your online presence
- You want to build an email list or integrate with marketing tools
- You want complete control over your online presence and branding
- You are serious about long-term business growth

## The cost comparison

Let us put the costs in perspective. A basic Facebook page is free, but a professional website starts at R2,500. Spread over a year, that is roughly R208 per month for an online presence that works for you 24/7 — and the price only rises with scope, not with time.

Compare that to the cost of traditional advertising: a single newspaper ad can cost R2,000-R5,000 and reaches people once. A website reaches people continuously, builds credibility, and generates leads for years.

## The SEO advantage

One of the biggest advantages of a website is search engine optimization. When someone in your area searches for your services on Google, you want your business to appear in the results. Facebook pages can appear in search results, but they are much harder to optimize and typically rank lower than dedicated websites.

A well-optimized website can appear on the first page of Google for relevant search terms, bringing you a steady stream of potential customers without paying for advertising. This organic traffic is one of the most valuable aspects of having a website.

## The credibility factor

In 2026, customers expect businesses to have websites. If someone is considering hiring you or buying from you, the first thing they will likely do is search for your business online. If they find a professional website, it builds trust and credibility. If they only find a Facebook page, they may wonder if you are a serious business or just a side hustle.

This is especially important for service providers, consultants, and professionals where trust is a key factor in the buying decision.

## Next steps

If you have been relying solely on a Facebook page and are ready to take your online presence to the next level, a website is the logical next step. It does not mean you need to abandon social media. In fact, your website and social media work best when they support each other.

If you are ready to discuss building a website for your business, reach out to us. We will review your current online presence, understand your goals, and recommend the best approach for your specific situation.
    `,
  },
  {
    slug: 'how-to-choose-a-web-developer-in-south-africa',
    title: 'How to choose a web developer in South Africa',
    description: 'A practical guide to choosing a web developer in South Africa: the questions to ask, the red flags to watch for and how to compare quotes fairly.',
    publishedAt: '2026-10-15',
    readingTime: '8 min read',
    content: `
> Looking for current pricing while you compare options? Our [pricing page](/pricing) lists every package and what it includes.

## Why the choice matters more than the quote

Almost every business can find someone who will build a website for less. The harder question is whether that website will still work in two years, whether anyone can update it, and whether the person who built it will answer the phone when a form stops sending enquiries.

Choosing a developer is closer to choosing a business partner than buying a product. You are trusting someone with your public face, your customer enquiries and a piece of your brand. The decision deserves more than a quick price comparison.

This guide covers the questions worth asking, the answers that should make you cautious and a fair way to compare quotes.

## Ask what is included, in writing

The single most useful question is also the most boring: what exactly is included?

A quote should list the number of pages, whether design is custom or template-based, whether mobile responsiveness is included, how many revision rounds you get, what happens after launch and who pays for hosting and domains. If the quote is a single number with no scope, you cannot compare it to anything.

At WEB-IN, for example, a Starter Website is R2,500 and covers up to four pages with a contact form and basic SEO. A Business Website starts at R4,000 and adds more pages and a fuller enquiry path. Those details are published so a business can compare before making contact.

## Ask who actually does the work

Some agencies sell the project and hand it to freelancers you never meet. That is not automatically bad, but you should know. Ask who will design, who will build, and who you will speak to when something needs changing.

If the answer changes at every stage, make sure there is a clear handover and that the person doing the work has seen your brief.

## Ask to see live work, not screenshots

Screenshots show the best possible version of a page. Live links let you test the real thing. Open the examples on your phone. Check whether the menu works, whether the pages load quickly and whether the contact form looks like it would work.

Pay attention to the boring pages too. An about page and a contact page reveal more about a developer's standards than a dramatic homepage.

## Ask how the site will be maintained

Websites are not static. Software needs updates, forms need testing, content changes and security patches are part of ownership. Ask how updates will be handled and what happens if you want to change a sentence six months after launch.

There are two reasonable answers. Either the site is built so you can update it yourself, or there is a maintenance arrangement with a clear monthly cost. What you want to avoid is a site that can only be changed by one person who is difficult to reach.

Our monthly website plans are ${carePriceChoices} per month depending on the site. Each includes business email on your own domain within the plan's mailbox allowance, plus hosting, updates, checks and support. Every website we build runs on one of these plans, so the cost is part of the project from the start.

## Ask about ownership and access

You should own your domain, your hosting account and the website content. Ask directly: if we stop working together, what do I keep?

A developer who registers the domain in their own name and controls the hosting account has leverage over your business. That is a risk worth avoiding. Domain registration in your name is a small detail that matters enormously later.

## Red flags worth taking seriously

A few patterns should make you pause:

- A price that is dramatically lower than everyone else, with no explanation of scope.
- No written scope, or a scope that changes after the deposit is paid.
- Refusal to show live examples or provide references.
- A contact form on their own site that does not work.
- Pressure to pay the full amount upfront.
- No mention of mobile design, search basics or post-launch support.
- A website that looks good on a desktop but breaks when you resize the window.

None of these is proof of dishonesty. Together, they suggest a process that will create problems later.

## Compare value, not only price

Two quotes can be the same number and describe completely different projects. One may include custom design, content entry and a month of support. The other may include a template, three pages and nothing after launch.

Make a simple list of what matters to you: page count, mobile quality, contact options, search basics, ownership, support and timeline. Score each quote against the list. The cheapest total is rarely the cheapest project.

## Set expectations about search rankings

Be cautious of anyone who guarantees first-page Google rankings. Nobody can guarantee rankings, because search engines change constantly and competitors are also working.

A good developer will explain the foundations they include: clear page titles, descriptions, headings, a sitemap, fast pages and crawlable structure. Those improve the conditions for ranking. They do not promise a position.

## Get the practical details settled early

Before work starts, agree on the deposit, the payment schedule, the content deadline, the revision process and the launch date. Put it in writing. A short contract protects both sides and makes the project calmer.

Also confirm what happens if the project pauses because content is not ready. Timelines usually start when the deposit and content are in place, and that should be clear from the beginning.

## The right developer is easy to talk to

Design and code can be fixed. A poor working relationship is harder. Choose someone who answers questions directly, explains trade-offs without jargon and tells you when something is outside the scope.

If a developer cannot explain why a decision was made, that is a warning sign. If they can explain it in plain language, you are probably in good hands.

## Next step

If you are comparing quotes, send us the brief and we will tell you what we would include, what we would leave out and what it would cost. A clear conversation is a better starting point than a suspiciously low number.
    `,
  },
  {
    slug: 'starter-vs-business-website-south-africa',
    title: 'Starter vs Business website: which one do you need?',
    description: 'A practical comparison of a Starter Website and a Business Website in South Africa, including what each includes, who each suits and how to decide.',
    publishedAt: '2026-10-20',
    readingTime: '7 min read',
    content: `
> Prices in this article are current starting prices. See the [pricing page](/pricing) for the full list and inclusions.

## Two packages, two different jobs

Most small businesses start with the same question: how much website do I actually need? At WEB-IN, the two most common starting points are the Starter Website at R2,500 and the Business Website from R4,000.

The difference is not just the number of pages. It is the job the website is expected to do. A Starter Website is designed to establish a credible presence and give people a way to contact you. A Business Website is designed to carry a fuller sales conversation across more pages.

Choosing the smaller package when it fits is sensible. Choosing it when it does not will cost more later.

## What the Starter Website includes

The Starter Website is R2,500 and covers up to four pages. That is usually a home page, an about page, a services or offerings page and a contact page.

It includes a mobile-first design, clear navigation, a tested contact form, basic search foundations and launch support. It is a real, customised website rather than a template with a logo dropped into the header.

It suits a freelancer, a consultant, a small service business or anyone who needs a professional place for people to land after a referral.

## What the Business Website includes

The Business Website starts at R4,000 and covers up to eight pages. The extra space is used for more detailed service pages, testimonials, Google Maps, analytics and a fuller enquiry path.

The difference is depth. Instead of one services page trying to explain everything, a Business Website can have a page per service, each written for the person searching for that specific thing. That structure helps both customers and search engines understand what the business does.

It also gives the business room to grow without needing a new website the moment a service is added.

## Choose the Starter Website if...

- You need a credible online presence quickly.
- You have four or fewer clear things to say.
- Most of your enquiries come from referrals, WhatsApp or word of mouth.
- You want a professional site without a large upfront spend.
- You are testing a new venture and need to start lean.

There is nothing unfinished about a Starter Website. It is simply focused.

## Choose the Business Website if...

- You offer several distinct services that each deserve their own page.
- Customers need more information before they enquire.
- You want room for testimonials, maps, analytics and a stronger enquiry flow.
- You plan to add more services or locations in the next year.
- Search visibility matters and you want more specific pages to support it.

If you are unsure, count the pages a customer would realistically need to read before contacting you. If the answer is more than four, the Business Website is probably the better fit.

## The upgrade question

Can you start with a Starter Website and upgrade later? Yes, but it is not free. Adding pages and restructuring navigation is new work, even when the original site was built well.

If you already know the business will need six or eight pages within a year, starting with the Business Website usually costs less overall than building twice. If the business is genuinely at the four-page stage, starting smaller is reasonable.

## What about an online store or custom application?

Neither package is right if you need to sell products or build a booking system. Online Stores start at R7,000 and Custom Web Applications start at R10,000 because the work is different: catalogues, payments, data and workflows rather than pages.

Trying to force a store into a brochure website package leads to compromises that hurt the customer experience.

## How to decide in one conversation

Write down three things:

1. The pages a customer needs to read before they contact you.
2. The features the site must have on day one.
3. What the business might add in the next twelve months.

If the list of pages is four or fewer and the features are simple, the Starter Website is likely enough. If the list is longer, or if features like maps, testimonials and analytics matter, the Business Website is the more honest starting point.

## A note on price and value

A R2,500 website and a R4,000 website are both small investments compared with the cost of a website that does not explain the business properly. The goal is not to spend as little as possible. It is to spend once, on the version that fits.

If you are unsure, tell us what the business does and who it serves. We will recommend the smaller package if it genuinely fits, because a website that is right for the business is a better outcome than a larger invoice.
    `,
  },
  {
    slug: 'payfast-yoco-ozow-online-store-south-africa',
    title: 'PayFast vs Yoco vs Ozow: online store payments',
    description:
      'PayFast, Yoco and Ozow compared for South African online stores: how each gateway fits, what to check before integrating and how payments shape checkout.',
    publishedAt: '2026-10-24',
    readingTime: '8 min read',
    content: `
> Building an online store? Our [ecommerce service page](/ecommerce-website-south-africa) explains what a store project includes.

## The payment decision is a business decision

Payment providers look similar from the outside: a customer clicks pay, money arrives. In practice, the choice affects how customers experience checkout, how quickly you get paid, what fees you pay and how much administrative work lands on your desk.

For South African stores, three names come up often: PayFast, Yoco and Ozow. They are not identical, and the right choice depends on your customers, your volume and how you want to operate.

This is a practical overview, not financial advice. Always confirm current fees and requirements directly with each provider.

## What each provider is known for

**PayFast** is a long-standing South African gateway with broad support for cards, instant EFT and other local methods. It is a common choice for businesses that want one integration covering several payment options.

**Yoco** started with card machines for physical businesses and has expanded into online payments. It tends to appeal to businesses that already use Yoco in person and want the online and in-person experience to feel connected.

**Ozow** specialises in instant EFT, letting customers pay directly from their bank account without a card. It is popular with shoppers who prefer not to enter card details online.

The important point is that each provider solves a slightly different problem. Choosing is not about finding the objectively best brand. It is about matching the method to your customer.

## Start with how your customers pay

If your customers are comfortable with cards, a card-capable gateway is essential. If they are cautious about entering card details, instant EFT matters. If you sell in person as well as online, a provider that connects both sides may reduce friction.

Look at your existing sales. Ask customers how they prefer to pay. If most of your business already runs through one provider, starting there reduces the number of accounts you need to manage.

## Check the account requirements

Before comparing fees, confirm that you can open an account. Providers have different requirements around business registration, banking details and the type of products you sell. Some categories are restricted or require extra checks.

This is worth doing early. A provider that looks perfect on price is useless if your business cannot be approved.

## Understand the fee structure

Fees usually combine a percentage of the transaction with a fixed amount, and the exact structure depends on the provider, the payment method and your volume. Instant EFT and card payments may be priced differently.

Do not compare only the headline percentage. Ask about:

- The fee for each payment method you plan to offer.
- Any monthly or setup fees.
- How refunds and chargebacks are handled.
- When funds are settled into your bank account.
- Whether there are minimum volumes or additional costs.

Put the numbers into a simple spreadsheet using your expected order value and monthly sales. The cheapest option at a low volume is not always the cheapest at a higher one.

## Think about the checkout experience

Payment is one step in a longer flow. The best gateway in the world will not save a checkout that is confusing on a phone.

A good checkout shows the total clearly, explains delivery costs before payment, uses a familiar payment screen and returns the customer to a confirmation page that tells them what happens next. It should also send an order confirmation email.

When we build stores, the payment step is tested with real test transactions before launch. That includes the failure cases: a declined payment, a cancelled payment and a customer who closes the browser midway. Those are the moments where orders get lost.

## Security and responsibility

Card details should be handled by the payment provider, not stored on your website. That keeps the sensitive part of the transaction with a company that specialises in it and reduces your risk.

You still have responsibilities. Your store needs a privacy notice explaining what customer information you collect, and you need to handle order data sensibly. POPIA applies to South African businesses, and payment data is among the most sensitive information you will touch.

## Delivery and stock affect the payment choice too

A payment provider cannot fix a store that does not explain delivery. If a customer pays and then discovers the delivery cost or timeline is not what they expected, you get a support message or a refund request.

Show delivery options and costs before checkout, keep stock information accurate and make the returns process visible. These details matter as much as the gateway brand.

## A simple way to decide

1. List the payment methods your customers actually use.
2. Confirm which providers support those methods and can approve your business.
3. Compare total fees at your realistic order value and volume.
4. Check settlement timing and refund handling.
5. Test the checkout on a phone before launch.
6. Review the choice after three to six months of real orders.

The last step matters. A provider that seemed right before launch may not be right once you see how customers behave.

## How this fits a store build

If you are building a store with us, the payment decision is part of the scoping conversation. We integrate the provider that fits your business and test the full flow, but the merchant account and fees remain between you and the provider. That separation keeps you in control of the account and the money.

If you are still deciding whether you need a store at all, the [website cost guide](/website-cost-south-africa) explains how ecommerce changes the budget.
    `,
  },
  {
    slug: 'website-redesign-checklist-south-africa',
    title: 'A website redesign checklist for South Africa',
    description: 'A step-by-step website redesign checklist: what to audit, what to keep, how to protect search visibility and what to test before the new site goes live.',
    publishedAt: '2026-10-28',
    readingTime: '8 min read',
    content: `
> If you already know the current site needs rebuilding, our [website redesign service](/website-redesign-south-africa) covers scope and pricing.

## A redesign is a migration, not a makeover

The most expensive redesign mistakes happen before design starts. A business replaces its website, the new one looks better, and three months later the enquiry volume has dropped. The cause is usually not the design. It is a page that disappeared, a URL that changed without a redirect or a form that was never tested.

A redesign should be treated as a migration. You are moving content, addresses and behaviour from an old system to a new one. The checklist below is the one we work through on redesign projects.

## 1. Inventory every page

Start with a complete list of existing pages. Include the ones buried in the menu, the old campaign pages and the blog posts nobody remembers writing.

For each page, note:

- The URL.
- What the page is for.
- Whether the content is still accurate.
- Whether anyone visits it.
- Whether it should be kept, merged, rewritten or removed.

This list becomes the map for the whole project.

## 2. Look at what people actually use

If analytics are available, use them. Which pages get traffic? Which pages are entry points from search? Which pages have high exit rates?

A page that gets no traffic and says nothing useful can usually go. A page that gets steady search traffic but looks outdated should be rewritten, not deleted. Removing it carelessly can erase years of accumulated visibility.

If there is no analytics, add it before the redesign starts so you have a baseline to compare against later.

## 3. Audit the mobile experience

Open the current site on a phone and try to complete the main task: finding a service and making contact. Note every point of friction.

Common problems include:

- Text that is too small to read without zooming.
- Buttons that are too close together to tap accurately.
- Menus that do not open or that cover the page.
- Forms that are difficult to complete.
- Images that push the important content below the fold.

A redesign should fix these, not reproduce them at a larger size.

## 4. Check page speed

Run the current site through a page speed tool and note the largest images and scripts. Old sites often carry uncompressed hero images, multiple tracking scripts and plugins that are no longer needed.

The new build should start lean. Compress images, limit fonts and scripts, and avoid adding tools that do not earn their place.

## 5. Decide what happens to every URL

This is the step most likely to be skipped. For every old URL, decide whether it stays the same, moves to a new URL with a redirect, or is removed.

Keep URLs stable where possible. When a page moves, set up a permanent redirect to the new location. When pages are merged, redirect the old URLs to the most relevant new page.

A redirect map is not glamorous, but it protects the traffic you already earned.

## 6. Keep the content that works

A redesign is a chance to improve content, not an excuse to rewrite everything. Content that answers a real customer question should be kept and sharpened. Content that was filler can go.

Pay particular attention to service pages. These often carry the search terms customers use and the details they need before enquiring. Rewrite them only when the new version is genuinely clearer.

## 7. Rebuild the enquiry path

The purpose of most business websites is to generate contact. Before launch, test every path a customer might take:

- The contact form submits and arrives in the right inbox.
- The confirmation message appears.
- WhatsApp links open correctly on a phone.
- Phone numbers are tappable.
- The email address works.

Test each one yourself, then ask someone else to test them. A form that works for the developer but fails for a customer is still broken.

## 8. Protect the technical foundations

The new site needs the basics in place: a sitemap, crawlable links, descriptive page titles, headings that make sense and an HTTPS certificate.

If the old site had structured data, reviews markup or specific tracking, decide whether it should carry over. Do not lose working functionality simply because the platform changed.

## 9. Plan the launch

Launch day is a sequence, not a single click. Before switching over:

- Back up the old site.
- Confirm the new site works on a temporary address.
- Check forms, redirects and payment flows.
- Confirm the domain and HTTPS settings.
- Keep the old site available until the new one is verified.

After launch, check the redirect map again, submit the sitemap and watch for errors in the days that follow.

## 10. Review after thirty days

A redesign is not finished when the new site goes live. Compare the first month against the baseline you recorded earlier. Look at enquiries, page speed, mobile behaviour and search visibility.

Some fluctuation is normal after a migration. A sustained drop is a signal to investigate redirects, missing pages or broken forms.

## What a redesign should cost

Website redesigns at WEB-IN start at R2,500. The final price depends on the number of pages, how much content needs to be migrated or rewritten and whether new features are added.

The point of the process above is not to make the project longer. It is to make sure the new site does not lose what the old one earned. A clear checklist is cheaper than fixing a migration after it goes wrong.
    `,
  },
  {
    slug: 'what-does-website-maintenance-include',
    title: 'What does website maintenance actually include?',
    description: 'A plain explanation of website maintenance: what is checked, what is not included and why every site we build runs on a monthly website plan.',
    publishedAt: '2026-11-03',
    readingTime: '7 min read',
    content: `
> Our monthly website plans are listed on the [pricing page](/pricing), along with every other service.

## Maintenance is not one thing

"Website maintenance" gets used to describe everything from changing a phone number to rebuilding a broken checkout. That vagueness causes frustration on both sides. A business expects a small update to be covered; a developer expects it to be a new request.

It helps to separate maintenance into four jobs:

- Keeping the site running and secure.
- Fixing things that break.
- Making small content changes.
- Improving the site over time.

A monthly website plan covers the first three. The fourth is usually a project.

## Keeping the site running and secure

A live website depends on software: the framework, the server, plugins, payment integrations and certificates. These need updates, and updates occasionally break something that used to work.

Routine checks typically include confirming the site is online, applying security updates, checking that forms still send, reviewing backups and confirming that HTTPS is working. For stores, it also means checking that payments and order notifications still function.

This is unglamorous work. Its value shows up in the absence of incidents.

## Fixing things that break

Something will eventually break. An email provider changes a setting, a payment gateway updates its API, a hosting certificate expires or a plugin conflict takes down a page.

Your monthly website plan defines how quickly these problems are addressed and what counts as a fix versus new work. A broken form on a page that already existed is a fix. A new booking feature is not.

Response times matter more than promises of "24/7 support". Ask what happens on a normal business day and what happens outside business hours. Be sceptical of unlimited support at a very low monthly price; someone has to pay for the time.

## Making small content changes

Most businesses need occasional small changes: a new phone number, a price update, a staff member added, a service description edited, a new image on the home page.

These are small individually. Together they are the reason a website stays accurate. A site that is never updated slowly becomes misleading.

Every website we build runs on one of these plans, and each includes a set amount of update work each month. At WEB-IN, ${carePlans[0].name} is ${carePlans[0].priceLabel} per month and covers uptime and security checks, small content updates, minor bug fixes, business email within the plan's mailbox allowance and replies within two business days. ${carePlans[1].name} is ${carePlans[1].priceLabel} per month and adds more update time, monthly performance and backup checks and replies within one business day. ${carePlans[2].name} is ${carePlans[2].priceLabel} per month for stores and custom applications, with a larger mailbox allowance.

## Business email is part of the plan

A website and business email are separate technical systems, but they belong to the same identity. Customers see one domain: yourwebsite.co.za. If the website is managed but the email is left to chance, the domain ends up split between two providers and nobody owns the whole picture.

That is why the monthly website plans include business email on your own domain within a mailbox allowance. Setup covers creating the mailboxes, configuring MX, SPF, DKIM and DMARC records and basic troubleshooting. It does not promise inbox placement, because deliverability depends on the receiving mail systems.

Two boundaries are worth stating clearly. Mailbox allowances are not unlimited; extra mailboxes or storage are quoted separately. And provider sending limits apply, which rules out bulk marketing blasts from the mailboxes we manage.

## What is usually not included

A monthly website plan is not a retainer for unlimited development. New pages, new features, redesigns, stores and custom applications are projects and should be quoted separately.

Other things that may sit outside a plan:

- Copywriting and photography.
- Paid software, plugins or subscriptions.
- Domain renewal and premium email suites such as Google Workspace or Microsoft 365.
- Major content migrations.
- SEO campaigns and ongoing content marketing.

The plan should say this clearly. Ambiguity is how a helpful monthly fee turns into a disagreement.

## Why every website we build runs on a plan

A website is not a one-off purchase. The build is a project; running the site is ongoing work. Hosting has to be paid for, certificates and software need updating, forms need testing, backups need checking and email needs a provider. None of that stops after launch.

That is why every website we build runs on one of our monthly website plans. It is part of the project from the start, not an afterthought. The plan keeps hosting, security, backups, business email and support in one place, with one point of contact when something goes wrong.

The plan is not a retainer for unlimited work. It covers the defined services and allowances for the plan you choose. New pages, features and redesigns are quoted separately.

## What you still control

The plan does not take ownership away from you. You own your domain, your content and your brand. The domain stays registered in your name, and we manage its configuration and renewal process on your behalf.

You also keep access to what matters: your domain account, your email mailboxes and your website content. If the working relationship ends, we agree a handover of files, DNS and mailboxes so the site can continue elsewhere.

## Questions to ask before signing up

- What exactly is covered each month?
- What is the response time, and during which hours?
- How many hours of content updates are included?
- What happens if I need more than that?
- Are backups included, and where are they stored?
- Are software and hosting costs included or separate?
- How do I cancel, and what happens to the site if I do?

A good provider will answer these without irritation. The answers should be in writing.

## Maintenance is cheaper than repair

A website that is checked regularly tends to fail less dramatically. Updates get applied before they become urgent, small content errors get fixed before they confuse customers and backups exist before they are needed.

That is the real argument for maintenance. It is not about keeping a developer on retainer. It is about preventing the small, boring problems that become expensive ones.
    `,
  },
  {
    slug: 'seo-basics-small-business-south-africa',
    title: 'SEO basics for small South African businesses',
    description: 'The practical SEO foundations a small South African business can control: Google Business Profile, page titles, local content, speed and honest measurement.',
    publishedAt: '2026-11-07',
    readingTime: '9 min read',
    content: `
> Need the technical foundations built into your site? Our [web development service](/web-development-south-africa) covers structure, speed and search basics.

## SEO is not a secret trick

Search engine optimisation has a reputation for being mysterious. In practice, most of what matters for a small local business is straightforward: be clear about what you do, where you do it and who you do it for, then make the website fast and easy to use.

That does not make it effortless. It makes it understandable. This guide covers the foundations a small South African business can actually control.

## Start with your Google Business Profile

For local searches, your Google Business Profile often matters more than your website. It is the panel that appears when someone searches for a business name or a service near them.

Claim or create the profile, verify the business and fill it in properly:

- The correct business name, without keyword stuffing.
- The right category and secondary categories.
- A real address or, for a service-area business, the areas you cover.
- Phone number and website.
- Opening hours, but only if they are real. A home-based business should leave them blank.
- Photos of the work. Do not use stock people or an office you do not have.

Keep it updated. A profile with the wrong service area or no photos gives customers a reason to choose someone else.

## Make the website say what you do

Search engines need to understand your pages. That starts with clear writing, not with metadata tricks.

Each important page should have:

- A title that describes the page and the service.
- A heading that says the same thing in plain language.
- Body content that explains the service, who it is for and what happens next.
- Internal links to related pages.

Avoid vague headings like "Solutions" or "What we do" when a specific heading would be clearer. A page titled "Emergency plumbing in Sandton" tells both a customer and a search engine more than "Services".

## Write for the customer first

Keyword stuffing makes pages worse for the people who matter. If a sentence exists only to repeat a phrase, remove it.

Instead, answer the questions customers actually ask:

- What does this service include?
- How much does it cost?
- How long does it take?
- Which areas do you serve?
- What do I need to prepare?
- How do I get a quote?

A page that answers those questions thoroughly will naturally contain the terms people search for, without needing to force them.

## Build pages for services and places

A single page trying to cover every service in every area is hard to rank and hard to read. Separate pages give each topic room.

For a Johannesburg business, that might mean a page for the main service, a page for each significant service variation and a page for the areas served. Each page should have genuinely different content, not the same text with the suburb name swapped.

This is why local landing pages exist. They are useful when there is real, specific information to give, not when they are thin duplicates.

## Speed and mobile behaviour are part of SEO

A slow site loses visitors before they read anything, and search engines use page experience signals. For a South African audience, mobile performance is especially important because many people browse on phones and mobile data.

Practical improvements:

- Compress images before uploading.
- Avoid large video files on the home page.
- Limit fonts and third-party scripts.
- Use a layout that does not jump around while loading.
- Test on a real phone, not only in a desktop browser.

These are technical, but they show up as business outcomes: more people stay long enough to enquire.

## Internal links help people and search engines

Link related pages to each other. A service page should link to the pricing page, the contact page and relevant articles. A blog post should link to the service it explains.

Internal links do two things. They help a visitor continue the journey, and they help search engines understand which pages are related and important.

Use descriptive link text. "See our website redesign service" is better than "click here".

## Collect real reviews

Reviews influence both customers and local search visibility. Ask satisfied customers for an honest review on your Google Business Profile, and make it easy by sending a direct link.

Do not buy reviews or write them yourself. Fake reviews violate platform rules and damage trust when they are discovered. A smaller number of genuine reviews is worth more than an inflated profile.

## Measure what changes

Set up a basic analytics tool and check it monthly. Useful numbers include:

- How many people visit.
- Which pages they land on.
- Whether they reach the contact page.
- How many enquiries arrive.
- Which search terms bring traffic.

You do not need a complicated dashboard. You need to know whether the site is producing enquiries and which pages are doing the work.

## Be patient and realistic

SEO compounds slowly. A new page may take weeks or months to settle. Rankings move as competitors publish and as search engines update their systems.

Be cautious of anyone promising first-page rankings or a fixed number of leads. Those promises are not credible. A good provider will talk about foundations, content and measurement, and will be honest about the timeline.

## Avoid the common shortcuts

- Do not buy backlinks or use link schemes.
- Do not publish thin pages for every suburb with identical text.
- Do not hide text or stuff keywords into metadata.
- Do not duplicate content across multiple domains.
- Do not ignore mobile performance.

Shortcuts tend to work briefly and then cause problems that are harder to undo than doing it properly the first time.

## A simple starting plan

1. Claim and complete your Google Business Profile.
2. Rewrite your home page and main service page in plain language.
3. Add a contact path that works on a phone.
4. Compress images and check page speed.
5. Create one useful page per significant service.
6. Ask recent customers for honest reviews.
7. Set up analytics and check it monthly.

That list is not everything in SEO. It is the part most small businesses can act on immediately, and it is usually where the biggest gains are.
    `,
  },
]
