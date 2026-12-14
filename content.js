// Edit this file to update the website, then push to GitHub.
module.exports = {
  name: "GoalGetters Digital Solutions",
  tagline: "Digital Strategies. Creative Solutions. Measurable Growth.",
  email: "info@goalgettersdigital.online",
  email2: "goalgetterdigitalhq@gmail.com",
  whatsapp: "", // digits only, e.g. "2348012345678". Buttons appear once filled.
  formspreeId: "", // e.g. "abcdwxyz". Until set, the form opens the visitor's email app.
  facebook: "https://www.facebook.com/@goalgettersdigitalhq",
  storiesparq: "https://storiesparq.vercel.app/",

  // slug | title | intro | problem it solves | what's included (;) | benefit | best for | image
  services: [
    ["digital-marketing-strategy","Digital marketing strategy","Know who you are selling to and where to reach them before you spend.","You are posting and promoting, but nothing connects to a clear goal.","Market research;Audience identification;Customer personas;Competitor analysis;Objectives and planning;Funnel and journey mapping;Campaign development;Recommendations","Your time and budget go to the activities most likely to matter.","Business owners and established companies","team"],
    ["meta-ads","Meta advertising","Put your offer in front of relevant people on Facebook and Instagram.","Boosted posts get reactions but few enquiries or sales.","Account and campaign setup;Campaign planning;Audience research and targeting;Campaign management;Optimisation;Retargeting;Performance analysis;Reporting","More chances to turn attention into enquiries and conversions.","E-commerce, real estate, coaches and service businesses","ads"],
    ["conversion-tracking","Data analytics and conversion tracking","See what people do after they click your ad.","You spend on ads without knowing which ones work.","Meta Pixel installation and configuration;Standard and custom events;Conversion and website tracking;Conversions API where supported and authorised;Event testing;Troubleshooting;Conversion analysis","Decisions rest on recorded actions instead of guesswork.","Anyone running paid advertising","tracking"],
    ["landing-page-design","Landing page design","One clear page, one offer, one obvious next step.","Visitors arrive, look around and leave without enquiring.","Lead-generation pages;Product and sales pages;Service pages;Book promotion pages;Consultation and booking pages;Campaign pages","Interested visitors find it easier to understand you and act.","Coaches, authors, service providers and online sellers","design"],
    ["graphic-design","Graphic design and advertising creatives","Graphics that make your message easy to notice and understand.","Your offer is good, but your visuals do not show it.","Social media graphics;Product ad designs;Banners;Campaign graphics;Presentation visuals;Advertising layouts;Promotional materials","A consistent, professional look wherever people meet you.","Businesses, creators and organisations","graphic"],
    ["ai-advertising-creatives","AI-powered advertising creatives","Explore more creative ideas for your ads with AI-assisted production.","The same tired creative keeps running because new ones are slow to make.","AI product visuals;Promotional graphics;Product images;Short-form video ads;UGC-style concepts;Creative variations;Campaign concepts","You can try different angles and see which your audience responds to.","Product brands and online sellers","ai"],
    ["ecommerce-marketing","E-commerce marketing","Help the right shoppers discover your products.","You have good products that few potential buyers ever see.","E-commerce strategy;Product promotion;Audience targeting;Meta advertising;Creative development;Landing page campaigns;Conversion tracking;Optimisation and analysis","A connected plan from first impression to checkout.","Online sellers and product businesses","cart"],
    ["lead-generation","Lead generation and client acquisition","Build an organised way to attract prospects and follow up.","New business depends almost entirely on referrals.","Ideal customer identification;Prospect research;Lead-generation strategy;Lead capture planning;Landing page capture;Ad-based leads;Follow-up planning;Pipeline recommendations","A repeatable path from stranger to enquiry to conversation.","Consultants, real estate and service businesses","realestate"],
    ["marketing-analytics","Marketing performance analysis","Find out what is working, what is not and what to change.","Reports are full of numbers, but the next step is unclear.","Campaign reviews;Advertising metrics;Conversion analysis;Performance reporting;Weakness identification;Optimisation recommendations","Each review ends with practical actions.","Businesses with campaigns already running","search"]
  ],
  // title | headline | challenge | how we help | image | service slugs
  audiences: [
    ["E-commerce businesses","Your products deserve to be seen by the right people.","Shoppers scroll past products they do not yet know.","We promote products, build creatives, run Meta Ads and improve campaign performance.","fashion",["ecommerce-marketing","meta-ads","ai-advertising-creatives"]],
    ["Authors and publishers","Help more readers find their next favourite book.","A finished book does not find its readers on its own.","We build awareness and reach potential readers. Specialist book services come through StorieSparq.","books",["landing-page-design","meta-ads"]],
    ["Coaches, consultants and trainers","Your expertise can reach more people.","Your value is hard to see until someone has worked with you.","We help you explain your offer, generate enquiries and strengthen your presence.","team",["lead-generation","landing-page-design"]],
    ["Real estate professionals","Put your properties in front of prospective buyers.","Listings compete for attention and enquiries vary in quality.","We promote properties and generate enquiries through ads and lead capture.","realestate",["lead-generation","meta-ads"]],
    ["Service-based businesses","Make it easier for the right customers to find you.","Good service alone does not explain why someone should choose you.","We communicate your value, reach relevant people and improve acquisition.","shop",["digital-marketing-strategy","lead-generation"]],
    ["Small businesses, creators and organisations","Your business deserves more than just an online presence.","Social pages exist, but enquiries rarely follow.","We help entrepreneurs, freelancers, personal brands and established firms plan and promote.","phone",["digital-marketing-strategy","graphic-design"]]
  ],
  process: [["Discovery and consultation","You tell us your goals and what has or has not worked."],["Business and audience understanding","We learn your offer and the people it is for."],["Research and strategy","We study the market and set the direction."],["Planning and preparation","Creatives, pages and tracking are prepared for your approval."],["Implementation","Campaigns and assets go live."],["Monitoring and optimisation","We watch performance and adjust."],["Review and recommendations","We report what we learned and what to do next."]],
  // Add genuine work only: {title, client, overview, services, image, outcome}
  projects: [
    {title:"E-commerce sales growth through paid advertising", client:"E-commerce and online retail",
     overview:"A paid social campaign focused on online sales, website purchases and revenue measured against ad spend.",
     did:["Ran and managed paid advertising campaigns","Monitored performance, purchase conversions and return on ad spend","Optimised to improve sales and manage acquisition costs","Tracked revenue against advertising spend"],
     period:"January 1 to March 15, 2026",
     results:[["Total ad spend","$41,846.55"],["Website purchases","622"],["Purchase conversion value","$151,501.45"],["Average ROAS","3.62x"],["Average cost per purchase","$67.28"]],
     note:"Figures as reported in Meta Ads Manager. About $3.62 in purchase value for every $1 of ad spend; this is revenue, not profit. Results vary between businesses.",
     image:"/assets/img/project-ecommerce-ads.webp"},
    {title:"E-commerce website for Pretty Rugged", client:"Pretty Rugged: outdoor lifestyle blankets and accessories",
     overview:"A shopping experience for waterproof, windproof and washable blankets and accessories.",
     did:["Designed and developed the storefront","Built a seasonal promotional homepage","Organised products into shopping categories","Added testimonials, social content and clear calls to action"],
     delivered:"A storefront that presents the brand and its product range and gives customers a clear path to shop.", tall:true,
     image:"/assets/img/project-pretty-rugged.webp"},
    {title:"Drop Shoulder collection advertising creative", client:"Fashion and streetwear",
     overview:"A promotional banner for a drop-shoulder clothing collection.",
     did:["Developed the creative concept","Combined model photography with bold typography","Used complementary colours and geometric shapes"],
     delivered:"A bold banner for digital marketing and campaign use.",
     image:"/assets/img/project-drop-shoulder.webp"},
    {title:"GadgetMasala wireless earbuds campaign creative", client:"GadgetMasala: consumer electronics",
     overview:"A promotional banner showing the wireless earbuds range.",
     did:["Developed the advertising concept","Arranged product visuals and charging cases","Applied a blue and white technology look with bold type"],
     delivered:"A clean banner for product awareness campaigns.",
     image:"/assets/img/project-gadgetmasala.webp"},
    {title:"StorieSparq website", client:"StorieSparq, our own book services brand",
     overview:"A website that guides authors from manuscript to publication and promotion.",
     did:["Designed and developed a responsive website","Structured the publishing journey and service pages","Added book covers, testimonials and an FAQ","Placed clear consultation calls to action"],
     delivered:"A polished website presenting the full range of author services.", tall:true,
     image:"/assets/img/project-storiesparq.webp"},
    {title:"E-commerce revenue and sales performance", client:"E-commerce and online retail",
     overview:"Driving online store traffic and purchases, and tracking performance in store analytics.",
     did:["Ran and monitored digital marketing campaigns","Monitored revenue, orders and conversion rate","Analysed sales trends and fulfilment activity"],
     period:"single-day dashboard view",
     results:[["Total sales","$50,184.15 (up 916%)"],["Total orders","1.16K (up 874%)"],["Conversion rate","2.59% (up 2%)"],["Visitors at time of capture","499"],["Orders to fulfil","50+"]],
     note:"Store dashboard figures for one day. Percentage changes are the dashboard’s comparison with an earlier period. Results vary between businesses.",
     image:"/assets/img/project-sales-dashboard.webp"}
  ],
  // Add genuine, approved reviews only: {quote, name, role}
  testimonials: [],
  faqs: [["How do we start?","Send the enquiry form. We reply within 24 hours."],["Do you work with clients in other countries?","Yes. We work remotely with clients worldwide."],["What does it cost?","Pricing depends on scope. Request a quote."],["Do you build full online stores?","Our focus is marketing online businesses and designing landing pages, not full store builds."]],
  // slug | category | title | summary | paragraphs
  posts: [
    ["before-you-run-meta-ads","Meta Ads","A checklist before you run your first Meta ad","Six things to settle before spending.",["Write down one goal: messages, leads or sales. A campaign built for one rarely serves all three.","Check the basics: a clear offer, a page or chat that can receive people, a working Pixel where you have a website, a payment method, two or three creatives and someone ready to reply.","Decide what you can afford to spend while learning, and when you will review the results."]],
    ["why-conversion-tracking-matters","Conversion tracking","Why clicks alone do not tell you much","What to measure after the click.",["A click shows interest, not an outcome. Tracking records the actions that follow, such as an enquiry or purchase.","Start with a few events that match your goal, test that each fires once, and be open with visitors about what you collect."]],
    ["landing-page-readiness","Landing pages","Review your landing page in five minutes","Five questions for any offer page.",["Can a stranger tell what you offer within a few seconds? Is it clear who it is for?","Is there one main action? Does the page answer the obvious doubts? Does it load and read well on a phone?"]],
    ["lead-follow-up", "Lead generation", "What to do after a lead arrives", "A simple follow-up routine so enquiries do not go cold.", ["Getting an enquiry is only the start. Decide who replies, through which channel and how soon, before your campaign goes live.", "Make the first reply useful. Answer the question asked, then ask one thing that helps you understand the need, such as timing or the result the person wants.", "Keep a simple list with the name, source, date, status and next step. A spreadsheet is enough to begin with.", "If someone goes quiet, follow up politely a few times with something helpful, and stop when they ask you to."]],
    ["testing-ad-creatives", "Advertising creative", "How to test ad creatives without guessing", "Compare ideas in a way that teaches you something.", ["Start with a question, for example whether people respond more to the product in use or to a close-up.", "Change one main thing at a time. If the image, headline and offer all differ, you will not know what made the difference.", "Choose the measure before you begin, such as enquiries or purchases, and give each version a fair chance before judging it. Small numbers can mislead.", "Write down what you learned and use it to plan the next round."]],
    ["product-page-basics", "E-commerce marketing", "Product page basics before you advertise", "Fix the page before you pay to send people to it.", ["Show clear photos from several angles, and at least one of the product in use.", "Say what it is, who it is for, its size or specification, the price, delivery costs and the return policy. Missing answers often stop a purchase.", "Buy something from your own store on a phone. Note every point where you hesitate or wait.", "Use only genuine reviews and honest stock or discount messages."]],
    ["ai-ad-creatives", "AI in marketing", "Using AI for ad creatives responsibly", "Where AI helps, and what to check before publishing.", ["AI tools can help you explore concepts, backgrounds, layouts and copy variations quickly.", "Check every output. The product must look as it really is, text must be spelled correctly, and the image must not suggest features you do not offer.", "Do not create fake customers or endorsements. Check the advertising platform's current rules on AI-generated content and the terms of the tool you use."]],
    ["marketing-numbers", "Marketing analytics", "Five advertising numbers worth understanding", "What common metrics tell you, and what they do not.", ["Click-through rate is the share of views that led to a click. It shows whether an ad catches interest.", "Conversion rate is the share of visitors who take the action you want. A low rate can point to the page, the offer or the audience.", "Cost per lead or purchase is your ad spend divided by the number of results.", "Return on ad spend is the purchase value divided by ad spend. It is not profit, because product, delivery and other costs still come out.", "Frequency is the average number of times each person saw your ad. If it climbs while results fall, try a new creative."]]
  ]
};
