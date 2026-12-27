/*
  PRIMORA MEDIA — site content and configuration.
  Everything a non-developer needs to edit lives in this file:
  1. config   — contact details and where the forms deliver
  2. brands   — the brand wall, one record per brand
  3. i18n     — every word on the site, in English (en) and Vietnamese (vi)

  Inline formatting in copy: *text* marks the key phrase of a headline (shown in the accent colour). Headlines are arrays, one entry per line.
*/
window.PRIMORA = {

  config: {
    legalName: 'CÔNG TY TNHH PRIMORA MEDIA',
    year: 2026,

    // Shown in the menu, the contact section, the footer, the form pages and the form fallbacks.
    // (The top bar keeps to its four links, the language switch and, after the hero, the one action.)
    // Change them here only. An empty value removes the item from the page; nothing is invented.
    contact: {
      email: 'primoramedia@gmail.com',
      phone: '+84866247829',          // the number that is dialled
      phoneDisplay: '+84 866 247 829' // the number as it is written on the page
    },

    /*
      COMMUNITY IN NUMBERS (hero, bottom left)
      Real, checkable figures only: each one should be a number the agency can show a source for.
      A figure appears only when its "value" is filled in, and the whole block stays off the page
      while every value is null. At most three are shown.
      - value : the figure as it should read, for example '120+'. Where the two languages write it
                differently, use { en: '1,200+', vi: '1.200+' }.
      - label : what is being counted. Keep it literal.
      - note  : one line under the figures saying what they cover and the day they were read.

      The present figures are the agency's own, as stated by its management in December 2026.
      Keep what supports each one on file (the list of channels with their counts, the engagement
      reports, the log of reputation cases), and change a figure and its label together.
      Set "note" to a short line, in both languages, to say under the figures what they cover
      and the day they were read; while it is null no such line is shown.
    */
    community: {
      show: true,
      note: null,
      stats: [
        { id: 'engagements', value: { en: '100M+', vi: '100Tr+' }, label: { en: 'Organic engagements across all platforms', vi: 'Lượt tương tác organic trên mọi nền tảng' } },
        { id: 'crises',      value: '50+', label: { en: 'Crises handled per year', vi: 'Khủng hoảng xử lý mỗi năm' } },
        { id: 'followers',   value: '300K+', label: { en: 'Followers', vi: 'Người theo dõi' } }
      ]
    },

    /*
      WHERE THE FORMS DELIVER
      A website cannot send email by itself. Each form posts its fields, as JSON, to the address
      given in "endpoint"; that service then forwards the message to the Primora inbox.

      - inquiry      : "Start a conversation" and "Request credentials"
      - confidential : the reputation and crisis route. Contact details only, by design.

      Any form service that accepts a JSON POST works (Formspree, Web3Forms, Getform, a Google
      Apps Script web app, a CRM webhook). "fields" holds fixed values the service asks for,
      for example { access_key: '…' } for Web3Forms. Public keys only: this file is readable
      by every visitor, so never put a password or a private API key here.

      While an endpoint is empty, a completed form does not claim to have been sent. It shows
      the request, an "open in email" button addressed to contact.email, and a copy button.
    */
    forms: {
      /* Web3Forms: the access key is public by design (it only delivers to the inbox it was issued for).
         The email subject is set by the page for each form, e.g. 'Primora Media · Yêu cầu hợp tác mới'. */
      inquiry:      { endpoint: 'https://api.web3forms.com/submit', fields: { access_key: 'f501e8e6-225f-4fc0-b0ca-8c68e974a4e6', from_name: 'Website Primora Media' } },
      confidential: { endpoint: 'https://api.web3forms.com/submit', fields: { access_key: 'f501e8e6-225f-4fc0-b0ca-8c68e974a4e6', from_name: 'Website Primora Media' } }
    }
  },

  /*
    Brand wall. Project-level collaborations provided by the agency.
    - show : false removes the brand from the site.
    - logo : path to the brand's official logo file, for example 'img/logos/shiseido.svg'
             (SVG, or PNG with a transparent background). While null, the name is typeset.
             Logos are never redrawn or approximated: only the brand's own artwork is used.
    - ratio: width divided by height of that file. The strip uses it to give every mark a similar visual size.
    - scale: optional fine adjustment of one mark's size (1 is the default).
    The brands run as one strip of logos, each in its own colours. "industry" is kept for reference and is not shown.
    Keep permission records and anything a brand has not cleared out of this file: it is public.
  */
  brands: [
    { id: 'shiseido',      name: 'SHISEIDO',        caps: true,  show: true, logo: 'img/logos/shiseido.svg', ratio: 5.445, industry: { en: 'Prestige beauty',      vi: 'Mỹ phẩm cao cấp' } },
    { id: 'loreal',        name: 'L’Oréal',         caps: false, show: true, logo: 'img/logos/loreal.svg', ratio: 5.527, industry: { en: 'Beauty',               vi: 'Làm đẹp' } },
    { id: 'obagi',         name: 'Obagi',           caps: false, show: true, logo: 'img/logos/obagi.png', ratio: 2.341, scale: 1.1, industry: { en: 'Clinical skincare',    vi: 'Dược mỹ phẩm' } },
    { id: 'paulas-choice', name: 'Paula’s Choice',  caps: false, show: true, logo: 'img/logos/paulas-choice.svg', ratio: 13.8, scale: 0.86, industry: { en: 'Skincare',             vi: 'Chăm sóc da' } },
    { id: 'nuxe',          name: 'NUXE',            caps: true,  show: true, logo: 'img/logos/nuxe.svg', ratio: 6.65, industry: { en: 'Skincare',             vi: 'Chăm sóc da' } },
    { id: 'dalba',         name: 'd’Alba',          caps: false, show: true, logo: 'img/logos/dalba.png', ratio: 2.609, scale: 1.1, industry: { en: 'Skincare',             vi: 'Chăm sóc da' } },
    { id: 'halio-sonic',   name: 'Halio Sonic',     caps: false, show: true, logo: 'img/logos/halio.png', ratio: 2.205, industry: { en: 'Beauty technology',    vi: 'Công nghệ làm đẹp' } },
    { id: 'chacott',       name: 'Chacott',         caps: false, show: true, logo: 'img/logos/chacott.svg', ratio: 3.537, industry: { en: 'Cosmetics',            vi: 'Trang điểm' } },
    { id: 'vt-cosmetics',  name: 'VT Cosmetics',    caps: false, show: true, logo: null, industry: { en: 'Skincare & cosmetics', vi: 'Chăm sóc da & trang điểm' } }
  ],

  /*
    The worked example (sections "Intelligence" and "Content"). Illustrative values only:
    brands A to D are hypothetical, and nothing here is client data or campaign performance.
    Words for each row live in i18n.*.intel; the two must stay in the same order.
      map.v   : how often brand A, B, C, D uses the angle (2 often, 1 sometimes, 0 rarely)
      map.r   : reading for the row (crowded, contested, open)
      hooks.r : over, common, rare
      test    : one grid per round, rows are angles, columns are hooks
  */
  demo: {
    map: [
      { v: [2, 2, 1, 2], r: 'crowded' },
      { v: [2, 1, 2, 1], r: 'crowded' },
      { v: [1, 2, 1, 0], r: 'contested' },
      { v: [1, 0, 2, 0], r: 'contested' },
      { v: [0, 0, 1, 0], r: 'open' },
      { v: [0, 1, 0, 0], r: 'open' }
    ],
    hooks: [
      { v: [2, 2, 2, 1], r: 'over' },
      { v: [2, 1, 2, 2], r: 'over' },
      { v: [1, 0, 2, 0], r: 'common' },
      { v: [0, 1, 0, 1], r: 'common' },
      { v: [0, 0, 1, 0], r: 'rare' },
      { v: [0, 0, 0, 0], r: 'rare' }
    ],
    test: [
      [['test', 'test', 'test'], ['test', 'test', 'test'], ['test', 'test', 'test'], ['test', 'test', 'test']],
      [['keep', 'fix', 'keep'], ['fix', 'keep', 'stop'], ['stop', 'fix', 'stop'], ['fix', 'stop', 'keep']],
      [['keep', 'keep', 'scale'], ['keep', 'scale', 'stop'], ['stop', 'stop', 'stop'], ['fix', 'stop', 'keep']]
    ]
  },

  // The seven business units, in display order. Copy for each lives in i18n.*.capabilities.items.
  capabilityIds: ['intelligence', 'strategy', 'production', 'testing', 'creators', 'launch', 'reputation'],

  i18n: {

    /* ================================================================== ENGLISH */
    en: {
      meta: { home: 'Primora Media, home', skip: 'Skip to content',
        description: 'Primora Media is an independent marketing and creative agency in Ho Chi Minh City. We combine competitive intelligence, creative strategy, content production and social marketing to help brands discover what works and scale what performs.' },

      nav: {
        challenges: 'Challenges', method: 'Approach', capabilities: 'Expertise', about: 'About', brands: 'Clients', credentials: 'Credentials',
        cta: 'Start a Project', menu: 'Menu', close: 'Close', language: 'Language', primary: 'Primary', index: 'Sections'
      },

      sections: {
        home: 'Home', brands: 'Clients', challenges: 'Challenges', method: 'Approach', intelligence: 'Intelligence',
        thinking: 'Thinking', formats: 'Content', capabilities: 'Expertise', about: 'About', credentials: 'Credentials', contact: 'Contact'
      },

      figs: {
        note: 'Concept imagery',
        board: 'A moodboard seen from above: printed swatches laid out on a table and a hand placing one. Concept image.',
        cam: 'A cinema camera on a tripod facing a lit backdrop, beside a monitor cart showing the shot. Concept image.',
        share: 'Two friends on a sofa watching something together on a phone. Concept image.',
        formats: [
          'A handheld light-therapy device standing on a dark stone block. Concept frame.',
          'A young woman with a towel on her head applying cream at a bathroom mirror, filmed selfie-style. Concept frame.',
          'Close view of a hand smoothing cream onto a cheek. Concept frame.',
          'Hands opening a cream gift box with a bottle inside and a navy ribbon. Concept frame.',
          'A woman in a white shirt sitting on a rug during her evening skincare routine. Concept frame.',
          'A model in a navy suit holding a ceramic vessel against a cream wall. Concept frame.',
          'A woman with her eyes closed beside a glowing red light panel. Concept frame.'
        ]
      },

      hero: {
        kind: 'Independent Marketing & Creative Agency',
        city: 'Ho Chi Minh City, Vietnam',
        words: [
          { w: 'Attention.', l: 'Creative strategy & content production.' },
          { w: 'Influence.', l: 'Creators & community marketing.' },
          { w: 'Action.', l: 'Performance creative & optimization.' }
        ],
        cta: 'Start a Project',
        stats: 'Community in numbers',
        statsSource: 'What these figures cover',
        scene: 'Concept image of a film set: two crew members adjusting a light beside a large backdrop, a cinema camera on a tripod and a playback monitor.'
      },

      brands: {
        headline: ['Brands we’ve', '*worked with.*'],
        body: 'Beauty, wellness and lifestyle names our team has supported in Vietnam, directly or through agency and distribution partners.',
        note: 'Names and logos are shown for reference and remain the property of their owners. Campaign work is shared privately.',
        cta: 'Request private credentials',
        strip: 'Brands we’ve worked with',
        pause: 'Pause',
        play: 'Play'
      },

      challenges: {
        headline: ['What is holding', '*your brand back?*'],
        hint: 'Choose the one that sounds familiar.',
        labels: { approach: 'How we approach it', caps: 'Relevant capabilities', receive: 'You receive' },
        items: [
          {
            q: 'Our competitors are gaining attention faster than us.',
            a: 'We map what they publish, where and how often, then separate what earns attention from what is merely loud. You see the gap they are exploiting and the ground still open to you.',
            caps: ['intelligence', 'strategy'],
            r: ['Competitor content and creative audit', 'Share-of-attention read from public signals', 'Opportunity map with priority moves'],
            cta: 'Request a competitive read'
          },
          {
            q: 'We’re producing more content, but performance isn’t improving.',
            a: 'Volume rarely fixes a weak angle. We audit what you have made against how each piece performed, keep the patterns that work and replace output targets with hypotheses to test.',
            caps: ['testing', 'production'],
            r: ['Creative performance audit', 'Keep, fix and stop list', 'A testing plan built on hypotheses'],
            cta: 'Audit our content'
          },
          {
            q: 'We haven’t found a winning creative direction for our product.',
            a: 'A product has several reasons to buy. We turn each purchase barrier into a distinct creative angle, produce the work in-house and test until one direction has earned the right to scale.',
            caps: ['strategy', 'production', 'testing'],
            r: ['Creative angle map', 'Hook and script variations', 'Test results with a recommended direction'],
            cta: 'Find our winning angle'
          },
          {
            q: 'Our customers don’t understand why our product is worth the price.',
            a: 'A price objection is usually value that has not been explained. We find where the doubt sits in reviews, comments and conversations, then rebuild the argument around proof, cost per use and outcome.',
            caps: ['intelligence', 'strategy'],
            r: ['Objection map', 'Value narrative and proof points', 'Content built for each objection'],
            cta: 'Strengthen our value story'
          },
          {
            q: 'Our existing creatives are losing effectiveness.',
            a: 'Creative wears out before the budget notices. We watch for fatigue signals, identify which element is tiring and refresh the hook, the format or the angle instead of starting again.',
            caps: ['testing', 'production'],
            r: ['Fatigue diagnosis', 'Refresh roadmap', 'New variations of proven angles'],
            cta: 'Refresh our creative'
          },
          {
            q: 'We’re launching a product and need a stronger communication strategy.',
            a: 'We start with what the buyer needs to believe before purchasing. Then one launch plan covers positioning, content, creators and community, so each phase builds on the last.',
            caps: ['launch', 'strategy', 'creators'],
            r: ['Launch communication strategy', 'Phased content and creator plan', 'Launch asset suite'],
            cta: 'Plan our launch'
          },
          {
            q: 'We’re entering Vietnam and need local consumer understanding.',
            a: 'What worked at home may not translate. We read the category, the competition and local buying behavior, then adapt your proposition to how Vietnamese consumers discover, compare and buy.',
            caps: ['intelligence', 'strategy', 'creators'],
            r: ['Vietnam category and competitor read', 'Consumer and purchase-barrier insight', 'Localized positioning and entry plan'],
            cta: 'Discuss market entry'
          },
          {
            q: 'We’re managing a sensitive brand reputation issue.',
            a: 'Speed and discretion matter more than volume. A senior team assesses the situation, prepares your response and monitors the conversation. Details are discussed privately, never through a web form.',
            caps: ['reputation'],
            r: ['Situation assessment', 'Response strategy and messaging', 'Monitoring while the issue is live'],
            cta: 'Request a confidential conversation',
            confidential: true
          }
        ]
      },

      method: {
        headline: ['From market intelligence', '*to winning creative.*'],
        intro: 'Five stages. Each one feeds the next.',
        tabs: 'Stages of the method',
        next: 'Next',
        back: 'Back to',
        open: 'See the example',
        stages: [
          {
            w: 'Discover', term: 'Discover', tag: 'Research',
            sum: 'Competitor analysis and consumer insights, before anything is made.',
            items: ['Competitor monitoring', 'Competitive content research', 'Consumer behavior research', 'Social conversation analysis', 'Category and market observation', 'Purchase barrier identification'],
            hand: 'Output: a clear picture of the market and the barriers to purchase.',
            cap: 'Content map, illustrative'
          },
          {
            w: 'Decode', term: 'Decode', tag: 'Strategy',
            sum: 'Creative angles, messaging and campaign planning, built on what the research found.',
            items: ['Competitor creative analysis', 'Hook and storytelling analysis', 'Content format benchmarking', 'Selling point identification', 'Consumer objection mapping', 'Communication gap identification', 'Creative opportunity mapping'],
            hand: 'Output: the angles worth building creative around.',
            cap: 'Angles, sorted and chosen'
          },
          {
            w: 'Create', term: 'Create', tag: 'Production',
            sum: 'Scripting, shooting, talent direction and editing, in-house.',
            items: ['Creative hypothesis development', 'Product positioning', 'Multiple creative angles', 'Hook variations', 'Script development', 'Talent selection', 'In-house production', 'Platform-specific creative assets'],
            hand: 'Output: distinct angles, produced and ready to test.',
            cap: 'On set'
          },
          {
            w: 'Validate', term: 'Validate', tag: 'Optimization',
            sum: 'Creative testing, learning and iteration. The audience decides.',
            items: ['Creative testing frameworks', 'Performance analysis', 'Creative benchmarking', 'Winning content identification', 'Consumer response analysis', 'Creative fatigue monitoring'],
            hand: 'Output: evidence of which angles deserve more.',
            cap: 'Testing matrix, illustrative'
          },
          {
            w: 'Scale', term: 'Scale', tag: 'Distribution',
            sum: 'Creator content, social channels and communities carry what has proven itself.',
            items: ['Winning angle iteration', 'Creative refresh', 'Additional content variations', 'Creator amplification', 'Community distribution', 'Ongoing creative optimization'],
            hand: 'Returns to Discover: every result sharpens the next round.',
            cap: 'Where content gets passed on'
          }
        ]
      },

      intel: {
        headline: ['What the category is saying.', '*And what it isn’t.*'],
        tag: 'Illustrative example',
        intro: 'One unbranded beauty-technology device, followed through three steps to show how we work. It is not a client. Brands A to D are hypothetical.',
        tabs: 'Three ways to read the category',
        lenses: ['Content map', 'Hook analysis', 'Testing matrix'],
        note: 'Illustrative only. Not client data, competitor sales or campaign performance.',
        legendLabel: 'How often an angle appears',
        legend: ['Rarely', 'Sometimes', 'Often'],
        brand: 'Brand',
        map: {
          q: 'Which angles does each brand lean on?',
          colAngle: 'Creative angle', colRead: 'Reading',
          reads: { crowded: 'Crowded', contested: 'Contested', open: 'Open' },
          labels: { reading: 'Reading', move: 'What we would do' },
          rows: [
            { t: 'Clinical proof', d: 'Every brand leads with the science. One more lab-coat explainer will look like the rest.', m: 'Keep proof as support. Lead with something else.' },
            { t: 'Before and after', d: 'The most copied format in the category, and the one viewers trust least.', m: 'Use it sparingly, with the conditions stated.' },
            { t: 'Creator routine', d: 'One brand owns this through volume. A sharper point of view can still stand out.', m: 'Brief fewer creators, with one clear argument each.' },
            { t: 'Expert voice', d: 'One brand has built authority here. Matching it takes time.', m: 'Earn credibility by explaining before endorsing.' },
            { t: 'Price, explained', d: 'Nobody explains the price. The objection is left to the comment section.', m: 'Test cost-per-use hooks against benefit hooks.' },
            { t: 'Daily habit', d: 'Few show where the device fits in an ordinary evening.', m: 'Test one short daily moment against the full routine.' }
          ]
        },
        hooks: {
          q: 'How do the first three seconds open?',
          colHook: 'Hook type', colLine: 'Illustrative opening line', colUse: 'Used by',
          reads: { over: 'Overused', common: 'Common', rare: 'Rare' },
          rows: [
            { t: 'Problem first', l: 'Still hiding your skin under a filter?' },
            { t: 'Result first', l: 'Week four. Same light, no makeup.' },
            { t: 'Authority', l: 'A dermatologist explains red light in thirty seconds.' },
            { t: 'Curiosity', l: 'The setting most people never touch.' },
            { t: 'Objection first', l: 'I thought this was a gimmick too.' },
            { t: 'Price reframe', l: 'Less per use than a sheet mask.' }
          ],
          close: 'Rare in the category does not mean right. It means worth a test.'
        },
        test: {
          q: 'What would we test, round by round?',
          axis: { rows: 'Angle', cols: 'Hook' },
          cols: ['Problem first', 'Objection first', 'Price reframe'],
          rows: ['Price, explained', 'Daily habit', 'Creator routine', 'Expert voice'],
          status: { test: 'In test', keep: 'Keep', fix: 'Rework', stop: 'Stop', scale: 'Scale' },
          stepper: 'Test rounds',
          rounds: [
            { k: 'Round 1', d: 'Twelve variants go out on equal terms. Nothing is judged yet.' },
            { k: 'Round 2', d: 'Each variant is read against the same indicators. Four continue, four are reworked, four stop.' },
            { k: 'Round 3', d: 'Two directions have earned more budget. One reworked variant gets a final round.' }
          ],
          note: 'Statuses are illustrative. In a real engagement they come from your own account data.'
        }
      },

      formats: {
        headline: ['From one brief,', '*seven kinds of content.*'],
        tag: 'Illustrative example',
        intro: 'Each format does a different job, at a different moment of the decision.',
        tabs: 'Content formats',
        frame: 'Concept frame',
        note: 'Concept frames show the format, not a client campaign. How each one is built is shared privately.',
        more: 'Request selected work',
        items: [
          { t: 'Product education' },
          { t: 'Creator-led storytelling' },
          { t: 'Problem and solution' },
          { t: 'Direct-response creative' },
          { t: 'Lifestyle integration' },
          { t: 'Brand awareness' },
          { t: 'Product demonstration' }
        ]
      },

      capabilities: {
        headline: ['Seven capabilities,', '*one team.*'],
        intro: 'Engage a single unit, or connect several around one objective.',
        labels: {
          problem: 'The problem', do: 'What we do', receive: 'What you receive', measure: 'What can be evaluated',
          note: 'Subject to objectives and the data you share.', discuss: 'Discuss this capability'
        },
        items: {
          intelligence: {
            name: 'Consumer & Competitive Intelligence',
            line: 'Know what competitors are doing and why customers hesitate.',
            problem: 'Decisions are being made on instinct while competitors move faster.',
            do: ['Competitor and category monitoring', 'Competitive content research', 'Social conversation analysis', 'Consumer behavior research', 'Purchase barrier identification'],
            receive: ['Competitive landscape report', 'Consumer and barrier insight', 'Opportunity map with priorities'],
            measure: ['Share of visible attention', 'Content cadence and formats', 'Consumer sentiment']
          },
          strategy: {
            name: 'Brand & Creative Strategy',
            line: 'Decide what to say, to whom, and why it should be believed.',
            problem: 'The product is good, but the message gives people no reason to choose it.',
            do: ['Product and brand positioning', 'Selling point identification', 'Creative hypothesis development', 'Messaging and creative angles', 'Content and channel planning'],
            receive: ['Positioning and message framework', 'Creative angle map', 'Creative brief and content plan'],
            measure: ['Message comprehension', 'Hook rate by angle', 'Consumer sentiment']
          },
          production: {
            name: 'In-house Creative Production',
            line: 'Strategy and production under one roof, so the idea survives the shoot.',
            problem: 'Content is slow, costly, or loses the idea between the brief and the edit.',
            do: ['Script and storyboard development', 'Talent selection and direction', 'Video and photo production', 'Editing and post-production', 'Platform-specific formats'],
            receive: ['Platform-ready video and stills', 'Hook and edit variations', 'An organized asset library'],
            measure: ['Hook rate', 'Video retention', 'View-through rate']
          },
          testing: {
            name: 'Performance Creative & Testing',
            line: 'Find which creative works, and understand why.',
            problem: 'Media spend rises while nobody can say which creative is working.',
            do: ['Creative testing frameworks', 'Hook and angle variations', 'Performance analysis', 'Winning content identification', 'Creative fatigue monitoring', 'Iteration and refresh'],
            receive: ['Testing plan and creative matrix', 'Performance readouts', 'Winning-angle playbook'],
            measure: ['Click-through rate', 'Conversion rate', 'Cost per acquisition', 'Creative fatigue']
          },
          creators: {
            name: 'Creator, Talent & Community Marketing',
            line: 'The right voices, briefed with a reason to believe.',
            problem: 'Creator budgets buy reach that does not change what people think or buy.',
            do: ['Creator and talent selection', 'Briefing and content direction', 'Seeding and review programs', 'Community building and management', 'Creator amplification'],
            receive: ['Creator shortlist with rationale', 'Creator briefs and content', 'Campaign and community report'],
            measure: ['Engagement quality', 'View-through rate', 'Sales contribution where trackable']
          },
          launch: {
            name: 'Integrated Product Launch',
            line: 'One plan from the first teaser to sustained demand.',
            problem: 'Launches spike for a week and fade, because every channel ran its own plan.',
            do: ['Launch positioning and narrative', 'Phased communication plan', 'Launch content production', 'Creator and community activation', 'Post-launch optimization'],
            receive: ['Launch strategy and timeline', 'Launch asset suite', 'Post-launch review'],
            measure: ['Awareness and search interest', 'Conversion rate', 'Sales contribution']
          },
          reputation: {
            name: 'Brand Reputation & Crisis Communications',
            line: 'Calm, experienced counsel when the conversation turns.',
            problem: 'A sensitive issue is spreading, or could, and the wrong response would make it worse.',
            do: ['Risk assessment and scenario planning', 'Social listening and monitoring', 'Response strategy and messaging', 'Comment and community management', 'Recovery communications'],
            receive: ['Situation assessment', 'Response plan and holding statements', 'Monitoring reports'],
            measure: ['Conversation volume', 'Consumer sentiment', 'Share of negative mentions'],
            cta: 'Request a confidential conversation',
            confidential: true
          }
        }
      },

      thinking: {
        headline: ['One product.', '*Multiple ways to win.*'],
        tag: 'Illustrative example',
        intro: 'The same unbranded device. Each purchase barrier becomes its own creative direction. Not a client, not a campaign.',
        tabs: 'Purchase barriers',
        labels: { barrier: 'Purchase barrier', direction: 'Creative direction', voice: 'What the buyer is thinking', angle: 'The angle', test: 'What we would test', read: 'What we would read' },
        items: [
          {
            b: 'Price objection', d: 'Cost per use and long-term value.',
            voice: 'It costs more than everything else on my shelf.',
            angle: 'Reframe the price as a cost per use, set against the treatments and products it replaces over a year.',
            test: 'Value-led hooks against benefit-led hooks.',
            read: 'Hook rate, retention through the price moment, and conversion where data allows.'
          },
          {
            b: 'Product skepticism', d: 'Evidence-led product education.',
            voice: 'Does this actually work?',
            angle: 'Show how the technology works and what the evidence supports, in plain language and without overclaiming.',
            test: 'Expert explanation against real-user demonstration.',
            read: 'Video retention, saves and the questions people ask in comments.'
          },
          {
            b: 'Competitive alternatives', d: 'Technology and product differentiation.',
            voice: 'There are cheaper ones that look the same.',
            angle: 'Make the difference visible: what is inside, what it does that alternatives do not, and why that matters on skin.',
            test: 'Side-by-side comparison against a single-feature deep dive.',
            read: 'View-through rate, click-through rate and comment sentiment.'
          },
          {
            b: 'Routine complexity', d: 'Everyday routine integration.',
            voice: 'I’ll stop using it after a week.',
            angle: 'Place the product inside a routine people already have, with a clear when, how long and how often.',
            test: 'Full-routine walkthroughs against one short daily moment.',
            read: 'Retention to the end, saves and shares.'
          },
          {
            b: 'Purchase hesitation', d: 'Consumer objection handling.',
            voice: 'Let me think about it.',
            angle: 'Answer the last doubts directly: how soon results show, safety, warranty, and what earlier buyers asked.',
            test: 'Question-and-answer formats against review compilations.',
            read: 'Conversion rate and cost per acquisition, where client data is available.'
          }
        ],
        closing: 'A single product can have multiple reasons to buy. Our job is to discover which ones matter most to your customers.'
      },

      evidence: {
        label: 'Evidence',
        headline: ['Evidence,', '*read honestly.*'],
        body: 'Depending on your objectives and the data available, we help you evaluate creative effectiveness through indicators such as these.',
        indicators: ['Hook rate', 'Video retention', 'View-through rate', 'Click-through rate', 'Conversion rate', 'Cost per acquisition', 'Sales contribution', 'Creative fatigue', 'Consumer sentiment'],
        cols: [
          { k: 'Public signals', t: 'What anyone can observe', d: 'A competitor’s content, formats, posting cadence and visible engagement. Useful for reading attention. Views do not prove sales, and we never treat them as if they did.' },
          { k: 'Verified data', t: 'What only your data can show', d: 'Retention, clicks, conversion, cost and sales contribution come from your own accounts. We read them with you, and only with your permission.' }
        ],
        rule: 'We do not invent metrics or guarantee commercial outcomes.'
      },

      about: {
        headline: ['One agency.', '*A connected approach.*'],
        lead: 'Primora Media is an independent marketing and creative agency in Ho Chi Minh City. We research the market, set the strategy, produce the content and test what performs, so every part of the work answers to the same objective.',
        advantages: [
          { t: 'Category Expertise', d: 'Beauty, wellness and lifestyle are where we work every day. We know what these buyers weigh before they decide.' },
          { t: 'In-house Production', d: 'Our own studio shortens the distance between a finding and a finished asset.' },
          { t: 'Creator & Community Access', d: 'Working relationships with creators, talents and communities that fit your category.' },
          { t: 'Commercial Perspective', d: 'We judge creative by what it does for the business, and we say so when the evidence is thin.' },
          { t: 'Discretion', d: 'Client work, results and relationships stay private. We share them on request, never in public.' }
        ],
        partner: {
          title: 'How we partner',
          models: [
            { t: 'Project', d: 'A defined scope with a clear start and finish: an audit, a launch, a production.' },
            { t: 'Always-on', d: 'A monthly partnership for intelligence, content and testing that builds month on month.' },
            { t: 'Integrated', d: 'Several capabilities under one plan and one lead, for launches and market entry.' }
          ],
          note: 'Scope and fees are proposed once we understand the brief.'
        }
      },

      credentials: {
        headline: ['Selected work.', '*Shared privately.*'],
        body: 'Tell us a little about your brand. We’ll share the experience and selected work most relevant to your business.',
        note: 'Nothing is sent automatically. We read each request and reply personally.',
        formTitle: 'Request credentials',
        submit: 'Request credentials'
      },

      contact: {
        headline: ['Let’s find what works', '*for your brand.*'],
        body: 'Tell us about your product, your market and the challenge you’re trying to solve.',
        cta: 'Start a Conversation',
        labels: { email: 'Email', phone: 'Hotline', studio: 'Studio' },
        studio: 'Ho Chi Minh City, Vietnam',
        conf: { t: 'A sensitive matter?', d: 'Reputation and crisis enquiries follow a separate, confidential route.', cta: 'Request a confidential conversation' }
      },

      brief: {
        label: 'New project',
        headline: ['Start', '*a project.*'],
        body: 'A few details are enough to begin. We reply by email.',
        formTitle: 'Project inquiry',
        submit: 'Send project inquiry',
        direct: 'Prefer to write or call?',
        back: 'Back to site'
      },

      confidential: {
        label: 'Confidential',
        headline: ['A confidential', '*conversation.*'],
        body: 'Leave your contact details and how you prefer to be reached.',
        note: 'Please do not describe the situation here. We take the details in a private conversation.',
        formTitle: 'Confidential consultation',
        submit: 'Send request',
        direct: 'Need to speak now?',
        back: 'Back to site'
      },

      form: {
        name: 'Full name', company: 'Company', email: 'Work email', phone: 'Phone',
        services: 'Services of interest', message: 'Message', industry: 'Industry', objective: 'Main objective',
        method: 'Preferred contact method',
        optional: 'Optional',
        servicesHint: 'Select any that apply.',
        messagePh: 'Your product, your market, the challenge.',
        more: 'Add services, industry and objective',
        sensitive: 'For a sensitive or urgent matter, please do not describe it here.',
        sensitiveLink: 'Use the confidential conversation instead',
        selectPh: 'Select',
        industries: ['Beauty & skincare', 'Beauty technology', 'Wellness & health', 'Lifestyle & fashion', 'Other consumer goods'],
        objectives: ['Understand competitors and consumers', 'Find a winning creative direction', 'Improve content performance', 'Launch a product', 'Enter the Vietnam market', 'Build creator and community programs', 'Something else'],
        methods: { call: 'Phone call', email: 'Email', zalo: 'Zalo', whatsapp: 'WhatsApp' },
        contactHint: 'Email or phone. One is enough.',
        consent: 'I agree that Primora Media may use these details to respond to my request.',
        privacy: 'Privacy notice',
        errRequired: 'Please complete this field.',
        errEmail: 'Please enter a valid email address.',
        errPhone: 'Please enter a valid phone number.',
        errSelect: 'Please select one.',
        errConsent: 'Please confirm so that we can reply.',
        errContact: 'Please add an email address or a phone number.',
        errNeedEmail: 'Please add the email address we should write to.',
        errNeedPhone: 'Please add the number we should use.',
        errSummary: 'Please check the highlighted fields.',
        sending: 'Sending',
        sentTitle: 'Thank you. Your request has reached us.',
        sentBody: 'We will reply using the contact details you gave.',
        readyTitle: 'Your request is ready to send.',
        readyBody: 'Send it to {email}. The button below opens your email app with everything filled in.',
        readyBodyNoMail: 'Copy the request below and send it to us.',
        summaryLabel: 'Your request',
        mail: 'Open in email',
        copy: 'Copy request', copied: 'Copied',
        copyFail: 'Could not copy. Please select the text and copy it.',
        edit: 'Edit details',
        orCall: 'Or call',
        subjects: { inquiry: 'New business inquiry', credentials: 'Credentials request', confidential: 'Confidential consultation request' }
      },

      privacy: {
        label: 'Privacy',
        headline: ['Privacy', '*notice.*'],
        sections: [
          { t: 'What we collect', d: 'When you send an inquiry or request our credentials, we collect what you provide: your name, company, work email, the services you are interested in and any message you add.' },
          { t: 'Confidential requests', d: 'For reputation and crisis matters we ask only for contact details and how you prefer to be reached. Please do not send incident details through this website.' },
          { t: 'Why we use it', d: 'To review your request, reply to you and share relevant credentials. We do not sell personal data or use it for unrelated marketing.' },
          { t: 'Who sees it', d: 'The Primora team members responsible for new business. Providers that host our website and email may process the data on our behalf.' },
          { t: 'How long we keep it', d: 'For as long as the conversation and any resulting engagement require. After that we delete or anonymize it.' },
          { t: 'Your choices', d: 'You can ask us to access, correct or delete your details, or withdraw your consent, at any time.' }
        ],
        contactTitle: 'Contact',
        back: 'Back to site'
      },

      footer: {
        tagline: 'The thinking behind *what sells.*',
        cols: { explore: 'Explore', connect: 'Connect', legal: 'Legal' },
        links: { conversation: 'Start a conversation', credentials: 'Private credentials', confidential: 'Confidential conversation', privacy: 'Privacy notice' },
        city: 'Ho Chi Minh City, Vietnam',
        rights: 'All rights reserved.',
        top: 'Back to top'
      }
    },

    /* ================================================================== TIẾNG VIỆT */
    vi: {
      meta: { home: 'Primora Media, trang chủ', skip: 'Đến nội dung chính',
        description: 'Primora Media là agency marketing và sáng tạo độc lập tại TP. Hồ Chí Minh. Chúng tôi nghiên cứu thị trường và đối thủ, lên chiến lược sáng tạo, sản xuất nội dung và làm social marketing để giúp thương hiệu tìm ra điều hiệu quả và nhân rộng nó.' },

      nav: {
        challenges: 'Thách thức', method: 'Cách làm', capabilities: 'Chuyên môn', about: 'Về Primora', brands: 'Khách hàng', credentials: 'Hồ sơ năng lực',
        cta: 'Bắt đầu dự án', menu: 'Menu', close: 'Đóng', language: 'Ngôn ngữ', primary: 'Điều hướng chính', index: 'Các phần'
      },

      sections: {
        home: 'Trang chủ', brands: 'Khách hàng', challenges: 'Thách thức', method: 'Cách làm', intelligence: 'Đọc thị trường',
        thinking: 'Tư duy', formats: 'Nội dung', capabilities: 'Chuyên môn', about: 'Về Primora', credentials: 'Hồ sơ năng lực', contact: 'Liên hệ'
      },

      figs: {
        note: 'Ảnh minh họa ý tưởng',
        board: 'Bảng moodboard nhìn từ trên xuống: các mẫu in xếp trên mặt bàn, một bàn tay đang đặt thêm một tấm. Ảnh minh họa ý tưởng.',
        cam: 'Máy quay điện ảnh trên chân máy hướng về phông nền đã lên đèn, bên cạnh là xe màn hình đang hiển thị khung hình. Ảnh minh họa ý tưởng.',
        share: 'Hai người bạn ngồi trên sofa cùng xem một nội dung trên điện thoại. Ảnh minh họa ý tưởng.',
        formats: [
          'Thiết bị ánh sáng cầm tay đặt trên một khối đá sẫm màu. Khung hình ý tưởng.',
          'Cô gái quấn khăn trên đầu đang thoa kem trước gương phòng tắm, quay theo kiểu selfie. Khung hình ý tưởng.',
          'Cận cảnh bàn tay đang tán kem trên má. Khung hình ý tưởng.',
          'Đôi tay mở hộp quà màu kem, bên trong là một chai sản phẩm, cạnh dải ruy băng xanh navy. Khung hình ý tưởng.',
          'Người phụ nữ mặc sơ mi trắng ngồi trên thảm, đang chăm sóc da buổi tối. Khung hình ý tưởng.',
          'Người mẫu mặc suit xanh navy cầm một chiếc bình gốm, đứng trước bức tường màu kem. Khung hình ý tưởng.',
          'Người phụ nữ nhắm mắt bên tấm đèn đỏ đang sáng. Khung hình ý tưởng.'
        ]
      },

      hero: {
        kind: 'Agency marketing & sáng tạo độc lập',
        city: 'TP. Hồ Chí Minh, Việt Nam',
        words: [
          { w: 'Thu hút.', l: 'Chiến lược sáng tạo & sản xuất nội dung.' },
          { w: 'Ảnh hưởng.', l: 'Creator & marketing cộng đồng.' },
          { w: 'Hành động.', l: 'Performance creative & tối ưu.' }
        ],
        cta: 'Bắt đầu dự án',
        stats: 'Cộng đồng qua các con số',
        statsSource: 'Phạm vi số liệu',
        scene: 'Ảnh minh họa ý tưởng một phim trường: hai thành viên ê-kíp đang chỉnh đèn bên phông nền lớn, máy quay điện ảnh trên chân máy và màn hình xem lại.'
      },

      brands: {
        headline: ['Thương hiệu chúng tôi', '*đã làm việc cùng.*'],
        body: 'Các thương hiệu làm đẹp, chăm sóc sức khỏe và phong cách sống mà đội ngũ Primora từng hỗ trợ tại Việt Nam, trực tiếp hoặc thông qua agency và nhà phân phối.',
        note: 'Tên và logo thương hiệu được nêu để tham khảo và thuộc về chủ sở hữu tương ứng. Các dự án đã thực hiện chỉ được chia sẻ riêng.',
        cta: 'Yêu cầu hồ sơ năng lực',
        strip: 'Thương hiệu chúng tôi đã làm việc cùng',
        pause: 'Tạm dừng',
        play: 'Chạy tiếp'
      },

      challenges: {
        headline: ['Điều gì đang kìm chân', '*thương hiệu của bạn?*'],
        hint: 'Chọn vấn đề gần với tình hình của bạn nhất.',
        labels: { approach: 'Cách chúng tôi tiếp cận', caps: 'Dịch vụ liên quan', receive: 'Bạn nhận được' },
        items: [
          {
            q: 'Đối thủ đang giành sự chú ý nhanh hơn chúng tôi.',
            a: 'Chúng tôi theo dõi đối thủ đăng gì, ở đâu, dày đến mức nào, rồi tách phần thật sự hút người xem khỏi phần chỉ ồn ào. Bạn sẽ thấy họ đang khai thác khoảng trống nào và phần nào vẫn còn chỗ cho bạn.',
            caps: ['intelligence', 'strategy'],
            r: ['Bản rà soát nội dung và creative của đối thủ', 'Đánh giá mức độ chú ý từ tín hiệu công khai', 'Bản đồ cơ hội kèm thứ tự ưu tiên'],
            cta: 'Yêu cầu phân tích đối thủ'
          },
          {
            q: 'Chúng tôi làm nhiều content hơn nhưng hiệu quả không tăng.',
            a: 'Làm nhiều hiếm khi cứu được một góc tiếp cận yếu. Chúng tôi soát lại từng nội dung đã làm cùng kết quả thực tế, giữ những cách làm đang hiệu quả và thay chỉ tiêu số lượng bằng các giả thuyết cần kiểm chứng.',
            caps: ['testing', 'production'],
            r: ['Bản đánh giá hiệu quả creative', 'Danh sách giữ, sửa và dừng', 'Kế hoạch test theo giả thuyết'],
            cta: 'Rà soát content hiện tại'
          },
          {
            q: 'Chúng tôi chưa tìm được hướng sáng tạo hiệu quả cho sản phẩm.',
            a: 'Một sản phẩm luôn có nhiều lý do để mua. Chúng tôi biến mỗi rào cản mua hàng thành một góc sáng tạo riêng, tự sản xuất và test cho đến khi một hướng có đủ số liệu để nhân rộng.',
            caps: ['strategy', 'production', 'testing'],
            r: ['Bản đồ các góc sáng tạo', 'Các phiên bản hook và kịch bản', 'Kết quả test kèm hướng đề xuất'],
            cta: 'Tìm hướng sáng tạo cho sản phẩm'
          },
          {
            q: 'Khách hàng chưa hiểu vì sao sản phẩm của chúng tôi đáng giá tiền.',
            a: 'Khách chê đắt thường là vì giá trị chưa được giải thích đủ. Chúng tôi tìm xem sự ngờ vực nằm ở đâu trong đánh giá, bình luận và các cuộc trò chuyện, rồi dựng lại lập luận quanh bằng chứng, chi phí mỗi lần dùng và kết quả nhận được.',
            caps: ['intelligence', 'strategy'],
            r: ['Bản đồ các điểm e ngại của khách hàng', 'Câu chuyện giá trị kèm bằng chứng', 'Nội dung trả lời từng e ngại'],
            cta: 'Làm rõ giá trị sản phẩm'
          },
          {
            q: 'Các creative hiện tại đang giảm dần hiệu quả.',
            a: 'Creative thường mòn trước khi báo cáo kịp cho thấy. Chúng tôi theo dõi dấu hiệu bão hòa, xác định đúng phần đang xuống sức và làm mới hook, định dạng hoặc góc tiếp cận thay vì làm lại từ đầu.',
            caps: ['testing', 'production'],
            r: ['Chẩn đoán mức độ bão hòa creative', 'Lộ trình làm mới', 'Phiên bản mới của những góc đã hiệu quả'],
            cta: 'Làm mới creative'
          },
          {
            q: 'Chúng tôi sắp ra mắt sản phẩm và cần một chiến lược truyền thông mạnh hơn.',
            a: 'Chúng tôi bắt đầu từ một câu hỏi: người mua cần tin điều gì trước khi xuống tiền? Sau đó là một kế hoạch ra mắt duy nhất cho định vị, nội dung, creator và cộng đồng, giai đoạn sau nối tiếp giai đoạn trước.',
            caps: ['launch', 'strategy', 'creators'],
            r: ['Chiến lược truyền thông ra mắt', 'Kế hoạch nội dung và creator theo giai đoạn', 'Bộ tài sản sáng tạo cho đợt ra mắt'],
            cta: 'Lên kế hoạch ra mắt'
          },
          {
            q: 'Chúng tôi vào thị trường Việt Nam và cần hiểu người tiêu dùng ở đây.',
            a: 'Cách làm thành công ở thị trường gốc chưa chắc dùng được ở Việt Nam. Chúng tôi đọc ngành hàng, đối thủ và thói quen mua sắm tại đây, rồi điều chỉnh thông điệp theo cách người Việt tìm hiểu, so sánh và ra quyết định.',
            caps: ['intelligence', 'strategy', 'creators'],
            r: ['Tổng quan ngành hàng và đối thủ tại Việt Nam', 'Insight người tiêu dùng và rào cản mua hàng', 'Định vị bản địa hóa và kế hoạch gia nhập'],
            cta: 'Trao đổi về việc vào thị trường'
          },
          {
            q: 'Chúng tôi đang xử lý một vấn đề nhạy cảm về danh tiếng thương hiệu.',
            a: 'Lúc này tốc độ và sự kín đáo quan trọng hơn số lượng thông điệp. Nhóm nhân sự cấp cao của chúng tôi đánh giá tình hình, chuẩn bị phản hồi và theo dõi diễn biến dư luận. Chi tiết chỉ được trao đổi riêng, không qua biểu mẫu trên web.',
            caps: ['reputation'],
            r: ['Đánh giá tình hình', 'Chiến lược phản hồi và thông điệp', 'Theo dõi suốt thời gian sự việc diễn ra'],
            cta: 'Yêu cầu trao đổi bảo mật',
            confidential: true
          }
        ]
      },

      method: {
        headline: ['Từ hiểu thị trường', '*đến creative hiệu quả.*'],
        intro: 'Năm giai đoạn. Kết quả của giai đoạn trước là đầu vào của giai đoạn sau.',
        tabs: 'Các giai đoạn của phương pháp',
        next: 'Tiếp theo',
        back: 'Quay lại',
        open: 'Xem ví dụ',
        stages: [
          {
            w: 'Khám phá', term: 'Discover', tag: 'Nghiên cứu',
            sum: 'Phân tích đối thủ và insight người tiêu dùng, trước khi làm bất cứ thứ gì.',
            items: ['Theo dõi đối thủ', 'Nghiên cứu nội dung của đối thủ', 'Nghiên cứu hành vi người tiêu dùng', 'Phân tích thảo luận trên mạng xã hội', 'Quan sát ngành hàng và thị trường', 'Xác định rào cản mua hàng'],
            hand: 'Đầu ra: bức tranh rõ ràng về thị trường và các rào cản mua hàng.',
            cap: 'Bản đồ nội dung, minh họa'
          },
          {
            w: 'Giải mã', term: 'Decode', tag: 'Chiến lược',
            sum: 'Góc sáng tạo, thông điệp và kế hoạch chiến dịch, dựa trên kết quả nghiên cứu.',
            items: ['Phân tích creative của đối thủ', 'Phân tích hook và cách kể chuyện', 'So sánh các định dạng nội dung', 'Xác định lợi điểm bán hàng', 'Lập bản đồ e ngại của người tiêu dùng', 'Xác định khoảng trống truyền thông', 'Lập bản đồ cơ hội sáng tạo'],
            hand: 'Đầu ra: những góc sáng tạo đáng để đầu tư.',
            cap: 'Chọn lọc và sắp xếp các góc sáng tạo'
          },
          {
            w: 'Sáng tạo', term: 'Create', tag: 'Sản xuất',
            sum: 'Viết kịch bản, quay, chỉ đạo talent và dựng phim, tất cả in-house.',
            items: ['Xây dựng giả thuyết sáng tạo', 'Định vị sản phẩm', 'Nhiều góc sáng tạo', 'Các phiên bản hook', 'Viết kịch bản', 'Tuyển chọn talent', 'Sản xuất in-house', 'Creative riêng cho từng nền tảng'],
            hand: 'Đầu ra: các góc sáng tạo khác biệt, đã sản xuất xong và sẵn sàng test.',
            cap: 'Trên phim trường'
          },
          {
            w: 'Kiểm chứng', term: 'Validate', tag: 'Tối ưu',
            sum: 'Test creative, rút kinh nghiệm và cải tiến. Người xem là người quyết định.',
            items: ['Khung test creative', 'Phân tích hiệu quả', 'So sánh hiệu quả giữa các creative', 'Xác định nội dung hiệu quả nhất', 'Phân tích phản hồi của người tiêu dùng', 'Theo dõi độ bão hòa creative'],
            hand: 'Đầu ra: bằng chứng cho thấy góc nào đáng được đầu tư thêm.',
            cap: 'Ma trận test, minh họa'
          },
          {
            w: 'Nhân rộng', term: 'Scale', tag: 'Phân phối',
            sum: 'Nội dung từ creator, các kênh mạng xã hội và cộng đồng đưa những gì đã hiệu quả đi xa hơn.',
            items: ['Phát triển tiếp những góc đã hiệu quả', 'Làm mới creative', 'Thêm các phiên bản nội dung', 'Khuếch đại qua creator', 'Phân phối qua cộng đồng', 'Tối ưu creative liên tục'],
            hand: 'Quay lại Khám phá: mỗi kết quả giúp vòng sau sắc hơn.',
            cap: 'Nơi nội dung được chuyền tay'
          }
        ]
      },

      intel: {
        headline: ['Ngành hàng đang nói gì.', '*Và còn bỏ ngỏ điều gì.*'],
        tag: 'Ví dụ minh họa',
        intro: 'Một thiết bị công nghệ làm đẹp không gắn thương hiệu, đi qua ba bước để cho thấy cách chúng tôi làm việc. Đây không phải khách hàng. Các thương hiệu A đến D là giả định.',
        tabs: 'Ba cách đọc ngành hàng',
        lenses: ['Bản đồ nội dung', 'Phân tích hook', 'Ma trận test'],
        note: 'Chỉ mang tính minh họa. Không phải dữ liệu khách hàng, doanh số đối thủ hay kết quả chiến dịch.',
        legendLabel: 'Mức độ xuất hiện của một góc sáng tạo',
        legend: ['Hiếm khi', 'Thỉnh thoảng', 'Thường xuyên'],
        brand: 'Thương hiệu',
        map: {
          q: 'Mỗi thương hiệu đang dựa vào góc nào?',
          colAngle: 'Góc sáng tạo', colRead: 'Nhận định',
          reads: { crowded: 'Đông đúc', contested: 'Đang cạnh tranh', open: 'Còn trống' },
          labels: { reading: 'Nhận định', move: 'Hướng xử lý' },
          rows: [
            { t: 'Bằng chứng lâm sàng', d: 'Thương hiệu nào cũng mở đầu bằng khoa học. Thêm một video áo blouse trắng nữa sẽ lẫn vào số đông.', m: 'Giữ bằng chứng làm phần hỗ trợ, mở đầu bằng điều khác.' },
            { t: 'Trước và sau', d: 'Định dạng bị sao chép nhiều nhất ngành, cũng là định dạng người xem ít tin nhất.', m: 'Dùng có chọn lọc, nói rõ điều kiện sử dụng.' },
            { t: 'Routine của creator', d: 'Một thương hiệu đang chiếm góc này bằng số lượng. Một quan điểm sắc hơn vẫn có chỗ.', m: 'Brief ít creator hơn, mỗi người một luận điểm rõ ràng.' },
            { t: 'Tiếng nói chuyên gia', d: 'Một thương hiệu đã xây được uy tín ở đây. Muốn theo kịp cần thời gian.', m: 'Giải thích trước, chứng thực sau.' },
            { t: 'Giải thích mức giá', d: 'Chưa ai giải thích vì sao giá như vậy. Câu hỏi về giá bị bỏ mặc trong phần bình luận.', m: 'Test hook về chi phí mỗi lần dùng so với hook về công dụng.' },
            { t: 'Thói quen hằng ngày', d: 'Ít ai cho thấy thiết bị nằm ở đâu trong một buổi tối bình thường.', m: 'Test một khoảnh khắc ngắn mỗi ngày so với cả quy trình.' }
          ]
        },
        hooks: {
          q: 'Ba giây đầu tiên mở ra như thế nào?',
          colHook: 'Kiểu hook', colLine: 'Câu mở đầu minh họa', colUse: 'Ai đang dùng',
          reads: { over: 'Dùng quá nhiều', common: 'Phổ biến', rare: 'Hiếm' },
          rows: [
            { t: 'Nêu vấn đề trước', l: 'Vẫn phải nhờ filter che da?' },
            { t: 'Đưa kết quả trước', l: 'Tuần thứ tư. Cùng ánh đèn, không trang điểm.' },
            { t: 'Mượn uy tín', l: 'Bác sĩ da liễu giải thích ánh sáng đỏ trong 30 giây.' },
            { t: 'Gợi tò mò', l: 'Chế độ mà hầu như không ai bật.' },
            { t: 'Nêu e ngại trước', l: 'Tôi cũng từng nghĩ món này chỉ là chiêu trò.' },
            { t: 'Đổi cách nhìn về giá', l: 'Mỗi lần dùng còn rẻ hơn một miếng mặt nạ giấy.' }
          ],
          close: 'Hiếm trong ngành chưa chắc là đúng. Chỉ có nghĩa là đáng để test.'
        },
        test: {
          q: 'Chúng tôi sẽ test gì qua từng vòng?',
          axis: { rows: 'Góc sáng tạo', cols: 'Hook' },
          cols: ['Nêu vấn đề trước', 'Nêu e ngại trước', 'Đổi cách nhìn về giá'],
          rows: ['Giải thích mức giá', 'Thói quen hằng ngày', 'Routine của creator', 'Tiếng nói chuyên gia'],
          status: { test: 'Đang test', keep: 'Giữ', fix: 'Sửa', stop: 'Dừng', scale: 'Nhân rộng' },
          stepper: 'Các vòng test',
          rounds: [
            { k: 'Vòng 1', d: 'Mười hai phiên bản được chạy với điều kiện như nhau. Chưa đánh giá gì ở vòng này.' },
            { k: 'Vòng 2', d: 'Mọi phiên bản được đọc theo cùng một bộ chỉ số. Bốn bản đi tiếp, bốn bản sửa lại, bốn bản dừng.' },
            { k: 'Vòng 3', d: 'Hai hướng đã đủ cơ sở để tăng ngân sách. Một bản sửa lại được chạy thêm một vòng cuối.' }
          ],
          note: 'Trạng thái chỉ mang tính minh họa. Trong dự án thật, trạng thái được lấy từ dữ liệu tài khoản của chính bạn.'
        }
      },

      formats: {
        headline: ['Từ một brief,', '*bảy dạng nội dung.*'],
        tag: 'Ví dụ minh họa',
        intro: 'Mỗi định dạng làm một việc khác nhau, ở một thời điểm khác nhau trong quyết định mua.',
        tabs: 'Các định dạng nội dung',
        frame: 'Khung hình ý tưởng',
        note: 'Khung hình ý tưởng thể hiện định dạng, không phải chiến dịch của khách hàng. Cách xây dựng từng định dạng được chia sẻ riêng.',
        more: 'Yêu cầu xem dự án chọn lọc',
        items: [
          { t: 'Giải thích sản phẩm' },
          { t: 'Creator kể chuyện' },
          { t: 'Vấn đề và giải pháp' },
          { t: 'Nội dung chuyển đổi' },
          { t: 'Gắn vào đời sống' },
          { t: 'Nhận biết thương hiệu' },
          { t: 'Trình diễn sản phẩm' }
        ]
      },

      capabilities: {
        headline: ['Bảy mảng chuyên môn,', '*một đội ngũ.*'],
        intro: 'Bạn có thể chọn một mảng, hoặc kết hợp nhiều mảng quanh một mục tiêu.',
        labels: {
          problem: 'Vấn đề', do: 'Chúng tôi làm gì', receive: 'Bạn nhận được', measure: 'Có thể đánh giá qua',
          note: 'Tùy mục tiêu và dữ liệu bạn chia sẻ.', discuss: 'Trao đổi về mảng này'
        },
        items: {
          intelligence: {
            name: 'Nghiên cứu người tiêu dùng & đối thủ',
            line: 'Biết đối thủ đang làm gì và vì sao khách hàng còn chần chừ.',
            problem: 'Quyết định vẫn dựa vào cảm tính trong khi đối thủ đi nhanh hơn.',
            do: ['Theo dõi đối thủ và ngành hàng', 'Nghiên cứu nội dung của đối thủ', 'Phân tích thảo luận trên mạng xã hội', 'Nghiên cứu hành vi người tiêu dùng', 'Xác định rào cản mua hàng'],
            receive: ['Báo cáo bức tranh cạnh tranh', 'Insight người tiêu dùng và rào cản mua hàng', 'Bản đồ cơ hội theo thứ tự ưu tiên'],
            measure: ['Mức độ chú ý quan sát được', 'Tần suất và định dạng nội dung', 'Cảm nhận của người tiêu dùng']
          },
          strategy: {
            name: 'Chiến lược thương hiệu & sáng tạo',
            line: 'Xác định nói gì, nói với ai và vì sao người nghe nên tin.',
            problem: 'Sản phẩm tốt nhưng thông điệp chưa cho người mua một lý do để chọn.',
            do: ['Định vị sản phẩm và thương hiệu', 'Xác định lợi điểm bán hàng', 'Xây dựng giả thuyết sáng tạo', 'Thông điệp và các góc sáng tạo', 'Kế hoạch nội dung và kênh'],
            receive: ['Khung định vị và thông điệp', 'Bản đồ các góc sáng tạo', 'Creative brief và kế hoạch nội dung'],
            measure: ['Mức độ hiểu thông điệp', 'Hook rate theo từng góc', 'Cảm nhận của người tiêu dùng']
          },
          production: {
            name: 'Sản xuất sáng tạo in-house',
            line: 'Chiến lược và sản xuất về một mối, để ý tưởng còn nguyên sau buổi quay.',
            problem: 'Content làm chậm, tốn kém, hoặc ý tưởng rơi rụng trên đường từ brief đến bản dựng.',
            do: ['Phát triển kịch bản và storyboard', 'Tuyển chọn và chỉ đạo talent', 'Sản xuất video và hình ảnh', 'Dựng phim và hậu kỳ', 'Định dạng riêng cho từng nền tảng'],
            receive: ['Video và hình ảnh sẵn sàng cho từng nền tảng', 'Nhiều phiên bản hook và bản dựng', 'Thư viện tài sản được sắp xếp gọn gàng'],
            measure: ['Hook rate', 'Tỷ lệ giữ chân người xem', 'Tỷ lệ xem hết (VTR)']
          },
          testing: {
            name: 'Performance creative & testing',
            line: 'Tìm ra creative nào hiệu quả và hiểu vì sao.',
            problem: 'Chi phí quảng cáo tăng nhưng không ai nói chắc được creative nào đang hiệu quả.',
            do: ['Khung test creative', 'Các phiên bản hook và góc tiếp cận', 'Phân tích hiệu quả', 'Xác định nội dung hiệu quả nhất', 'Theo dõi độ bão hòa creative', 'Cải tiến và làm mới'],
            receive: ['Kế hoạch test và ma trận creative', 'Báo cáo phân tích kết quả', 'Playbook các góc sáng tạo hiệu quả'],
            measure: ['Tỷ lệ nhấp (CTR)', 'Tỷ lệ chuyển đổi', 'Chi phí mỗi chuyển đổi (CPA)', 'Độ bão hòa creative']
          },
          creators: {
            name: 'Creator, talent & cộng đồng',
            line: 'Đúng người nói, và có lý do để người nghe tin.',
            problem: 'Ngân sách creator mua được lượt tiếp cận nhưng không đổi được cách người ta nghĩ hay mua.',
            do: ['Tuyển chọn creator và talent', 'Brief và định hướng nội dung', 'Chương trình seeding và review', 'Xây dựng và quản trị cộng đồng', 'Khuếch đại nội dung qua creator'],
            receive: ['Danh sách creator đề xuất kèm lý do', 'Brief và nội dung từ creator', 'Báo cáo chiến dịch và cộng đồng'],
            measure: ['Chất lượng tương tác', 'Tỷ lệ xem hết (VTR)', 'Đóng góp doanh số khi đo được']
          },
          launch: {
            name: 'Ra mắt sản phẩm tích hợp',
            line: 'Một kế hoạch xuyên suốt, từ teaser đầu tiên đến khi nhu cầu ổn định.',
            problem: 'Đợt ra mắt bùng lên một tuần rồi lịm, vì mỗi kênh chạy một kế hoạch riêng.',
            do: ['Định vị và câu chuyện ra mắt', 'Kế hoạch truyền thông theo giai đoạn', 'Sản xuất nội dung ra mắt', 'Kích hoạt creator và cộng đồng', 'Tối ưu sau ra mắt'],
            receive: ['Chiến lược và lộ trình ra mắt', 'Bộ tài sản sáng tạo cho đợt ra mắt', 'Báo cáo đánh giá sau ra mắt'],
            measure: ['Độ nhận biết và lượng tìm kiếm', 'Tỷ lệ chuyển đổi', 'Đóng góp doanh số']
          },
          reputation: {
            name: 'Danh tiếng thương hiệu & truyền thông khủng hoảng',
            line: 'Tư vấn điềm tĩnh, dày kinh nghiệm khi dư luận đổi chiều.',
            problem: 'Một vấn đề nhạy cảm đang lan, hoặc có thể lan, và phản hồi sai sẽ khiến mọi thứ tệ hơn.',
            do: ['Đánh giá rủi ro và chuẩn bị kịch bản', 'Social listening và theo dõi dư luận', 'Chiến lược phản hồi và thông điệp', 'Quản trị bình luận và cộng đồng', 'Truyền thông phục hồi sau sự việc'],
            receive: ['Đánh giá tình hình', 'Kế hoạch phản hồi và tuyên bố tạm thời (holding statement)', 'Báo cáo theo dõi'],
            measure: ['Lượng thảo luận', 'Cảm nhận của người tiêu dùng', 'Tỷ trọng đề cập tiêu cực'],
            cta: 'Yêu cầu trao đổi bảo mật',
            confidential: true
          }
        }
      },

      thinking: {
        headline: ['Một sản phẩm.', '*Nhiều cách để thắng.*'],
        tag: 'Ví dụ minh họa',
        intro: 'Vẫn thiết bị không gắn thương hiệu đó. Mỗi rào cản mua hàng trở thành một hướng sáng tạo riêng. Đây không phải khách hàng, cũng không phải chiến dịch có thật.',
        tabs: 'Các rào cản mua hàng',
        labels: { barrier: 'Rào cản mua hàng', direction: 'Hướng sáng tạo', voice: 'Người mua đang nghĩ', angle: 'Góc tiếp cận', test: 'Sẽ test', read: 'Chỉ số theo dõi' },
        items: [
          {
            b: 'Chê giá cao', d: 'Chi phí mỗi lần dùng và giá trị lâu dài.',
            voice: 'Món này đắt hơn tất cả những thứ tôi đang dùng.',
            angle: 'Quy giá về chi phí cho mỗi lần dùng, đặt cạnh những liệu trình và sản phẩm mà nó thay thế trong một năm.',
            test: 'Hook nói về giá trị so với hook nói về công dụng.',
            read: 'Hook rate, tỷ lệ giữ chân qua đoạn nói về giá, và tỷ lệ chuyển đổi khi có dữ liệu.'
          },
          {
            b: 'Nghi ngờ sản phẩm', d: 'Giải thích sản phẩm dựa trên bằng chứng.',
            voice: 'Cái này có hiệu quả thật không?',
            angle: 'Giải thích công nghệ hoạt động ra sao và bằng chứng nói được đến đâu, bằng ngôn ngữ dễ hiểu, không nói quá.',
            test: 'Chuyên gia giải thích so với người dùng thật trải nghiệm.',
            read: 'Tỷ lệ giữ chân, lượt lưu và những câu hỏi xuất hiện trong bình luận.'
          },
          {
            b: 'Có lựa chọn khác', d: 'Khác biệt về công nghệ và sản phẩm.',
            voice: 'Có loại rẻ hơn, nhìn cũng giống vậy.',
            angle: 'Cho thấy sự khác biệt ngay trên hình: bên trong có gì, làm được điều gì mà loại khác không làm được, và điều đó có ý nghĩa gì với làn da.',
            test: 'So sánh trực tiếp so với đào sâu một tính năng.',
            read: 'Tỷ lệ xem hết, tỷ lệ nhấp và sắc thái bình luận.'
          },
          {
            b: 'Ngại quy trình phức tạp', d: 'Đưa sản phẩm vào thói quen hằng ngày.',
            voice: 'Mua về dùng được một tuần rồi cũng bỏ.',
            angle: 'Đặt sản phẩm vào một thói quen sẵn có, nói rõ dùng lúc nào, bao lâu và mấy lần một tuần.',
            test: 'Video hướng dẫn cả quy trình so với một khoảnh khắc ngắn mỗi ngày.',
            read: 'Tỷ lệ xem đến cuối, lượt lưu và lượt chia sẻ.'
          },
          {
            b: 'Chần chừ chưa mua', d: 'Giải đáp các e ngại của người mua.',
            voice: 'Để tôi suy nghĩ thêm.',
            angle: 'Trả lời thẳng những băn khoăn cuối cùng: bao lâu thấy kết quả, có an toàn không, bảo hành ra sao, người mua trước đã hỏi gì.',
            test: 'Định dạng hỏi đáp so với tổng hợp đánh giá.',
            read: 'Tỷ lệ chuyển đổi và chi phí mỗi chuyển đổi, khi khách hàng chia sẻ dữ liệu.'
          }
        ],
        closing: 'Một sản phẩm có thể có nhiều lý do để mua. Việc của chúng tôi là tìm ra lý do nào quan trọng nhất với khách hàng của bạn.'
      },

      evidence: {
        label: 'Bằng chứng',
        headline: ['Bằng chứng,', '*đọc cho đúng.*'],
        body: 'Tùy mục tiêu và dữ liệu có được, chúng tôi cùng bạn đánh giá hiệu quả creative qua các chỉ số sau.',
        indicators: ['Hook rate', 'Tỷ lệ giữ chân người xem', 'Tỷ lệ xem hết (VTR)', 'Tỷ lệ nhấp (CTR)', 'Tỷ lệ chuyển đổi', 'Chi phí mỗi chuyển đổi (CPA)', 'Đóng góp doanh số', 'Độ bão hòa creative', 'Cảm nhận của người tiêu dùng'],
        cols: [
          { k: 'Tín hiệu công khai', t: 'Điều ai cũng quan sát được', d: 'Nội dung, định dạng, tần suất đăng và mức tương tác công khai của đối thủ. Những tín hiệu này cho biết mức độ chú ý. Lượt xem không chứng minh doanh số, và chúng tôi không bao giờ coi hai thứ đó là một.' },
          { k: 'Dữ liệu đã xác thực', t: 'Điều chỉ dữ liệu của bạn cho thấy', d: 'Tỷ lệ giữ chân, lượt nhấp, chuyển đổi, chi phí và đóng góp doanh số đến từ tài khoản của chính bạn. Chúng tôi chỉ đọc khi được bạn cho phép, và đọc cùng bạn.' }
        ],
        rule: 'Chúng tôi không ngụy tạo số liệu và không cam kết kết quả kinh doanh.'
      },

      about: {
        headline: ['Một agency.', '*Một cách làm liền mạch.*'],
        lead: 'Primora Media là agency marketing và sáng tạo độc lập tại TP. Hồ Chí Minh. Chúng tôi nghiên cứu thị trường, lên chiến lược, sản xuất nội dung và test để biết điều gì hiệu quả, nên mọi phần việc đều phục vụ cùng một mục tiêu.',
        advantages: [
          { t: 'Am hiểu ngành hàng', d: 'Làm đẹp, chăm sóc sức khỏe và phong cách sống là công việc hằng ngày của chúng tôi. Chúng tôi biết người mua trong các ngành này cân nhắc những gì trước khi quyết định.' },
          { t: 'Sản xuất in-house', d: 'Studio riêng rút ngắn quãng đường từ insight đến thành phẩm.' },
          { t: 'Mạng lưới creator & cộng đồng', d: 'Quan hệ làm việc với creator, talent và cộng đồng phù hợp với ngành hàng của bạn.' },
          { t: 'Góc nhìn kinh doanh', d: 'Chúng tôi đánh giá creative theo hiệu quả kinh doanh, và nói thẳng khi bằng chứng còn mỏng.' },
          { t: 'Bảo mật', d: 'Công việc, kết quả và quan hệ với khách hàng được giữ riêng tư. Chúng tôi chỉ chia sẻ khi có yêu cầu, không đăng công khai.' }
        ],
        partner: {
          title: 'Cách hợp tác',
          models: [
            { t: 'Theo dự án', d: 'Phạm vi xác định, có điểm bắt đầu và kết thúc rõ ràng: một đợt rà soát, một lần ra mắt, một dự án sản xuất.' },
            { t: 'Always-on', d: 'Hợp tác hằng tháng cho nghiên cứu, nội dung và test creative, hiệu quả tích lũy qua từng tháng.' },
            { t: 'Tích hợp', d: 'Nhiều mảng chuyên môn dưới một kế hoạch và một đầu mối, dành cho ra mắt sản phẩm và gia nhập thị trường.' }
          ],
          note: 'Phạm vi và chi phí được đề xuất sau khi chúng tôi hiểu rõ brief.'
        }
      },

      credentials: {
        headline: ['Dự án chọn lọc.', '*Chia sẻ riêng.*'],
        body: 'Hãy cho chúng tôi biết đôi điều về thương hiệu của bạn. Chúng tôi sẽ chia sẻ kinh nghiệm và những dự án chọn lọc phù hợp nhất với doanh nghiệp của bạn.',
        note: 'Không có tài liệu nào được gửi tự động. Chúng tôi đọc từng yêu cầu và trực tiếp phản hồi.',
        formTitle: 'Yêu cầu hồ sơ năng lực',
        submit: 'Yêu cầu hồ sơ năng lực'
      },

      contact: {
        headline: ['Cùng tìm ra điều hiệu quả', '*cho thương hiệu của bạn.*'],
        body: 'Hãy kể cho chúng tôi về sản phẩm, thị trường và bài toán bạn đang cần giải.',
        cta: 'Bắt đầu trao đổi',
        labels: { email: 'Email', phone: 'Hotline', studio: 'Studio' },
        studio: 'TP. Hồ Chí Minh, Việt Nam',
        conf: { t: 'Vấn đề cần bảo mật?', d: 'Các yêu cầu về danh tiếng và khủng hoảng được tiếp nhận qua một kênh riêng, bảo mật.', cta: 'Yêu cầu trao đổi bảo mật' }
      },

      brief: {
        label: 'Dự án mới',
        headline: ['Bắt đầu', '*một dự án.*'],
        body: 'Vài thông tin là đủ để bắt đầu. Chúng tôi phản hồi qua email.',
        formTitle: 'Thông tin dự án',
        submit: 'Gửi thông tin dự án',
        direct: 'Muốn viết thư hoặc gọi trực tiếp?',
        back: 'Quay lại trang chính'
      },

      confidential: {
        label: 'Bảo mật',
        headline: ['Một cuộc trao đổi', '*bảo mật.*'],
        body: 'Vui lòng để lại thông tin liên hệ và cách bạn muốn được liên lạc.',
        note: 'Xin đừng mô tả sự việc tại đây. Chúng tôi sẽ trao đổi chi tiết trong một cuộc nói chuyện riêng.',
        formTitle: 'Tư vấn bảo mật',
        submit: 'Gửi yêu cầu',
        direct: 'Cần trao đổi ngay?',
        back: 'Quay lại trang chính'
      },

      form: {
        name: 'Họ và tên', company: 'Công ty', email: 'Email công việc', phone: 'Số điện thoại',
        services: 'Dịch vụ quan tâm', message: 'Lời nhắn', industry: 'Ngành hàng', objective: 'Mục tiêu chính',
        method: 'Cách liên hệ mong muốn',
        optional: 'Không bắt buộc',
        servicesHint: 'Có thể chọn nhiều mục.',
        messagePh: 'Sản phẩm, thị trường và bài toán của bạn.',
        more: 'Thêm dịch vụ quan tâm, ngành hàng và mục tiêu',
        sensitive: 'Với vấn đề nhạy cảm hoặc khẩn cấp, vui lòng không mô tả tại đây.',
        sensitiveLink: 'Chuyển sang kênh trao đổi bảo mật',
        selectPh: 'Chọn',
        industries: ['Làm đẹp & chăm sóc da', 'Công nghệ làm đẹp', 'Chăm sóc sức khỏe', 'Phong cách sống & thời trang', 'Hàng tiêu dùng khác'],
        objectives: ['Hiểu đối thủ và người tiêu dùng', 'Tìm hướng sáng tạo hiệu quả', 'Cải thiện hiệu quả content', 'Ra mắt sản phẩm', 'Vào thị trường Việt Nam', 'Xây dựng chương trình creator và cộng đồng', 'Mục tiêu khác'],
        methods: { call: 'Gọi điện', email: 'Email', zalo: 'Zalo', whatsapp: 'WhatsApp' },
        contactHint: 'Email hoặc số điện thoại, chỉ cần một.',
        consent: 'Tôi đồng ý để Primora Media sử dụng các thông tin này nhằm phản hồi yêu cầu của tôi.',
        privacy: 'Thông báo về quyền riêng tư',
        errRequired: 'Vui lòng điền thông tin này.',
        errEmail: 'Vui lòng nhập email hợp lệ.',
        errPhone: 'Vui lòng nhập số điện thoại hợp lệ.',
        errSelect: 'Vui lòng chọn một mục.',
        errConsent: 'Vui lòng xác nhận để chúng tôi có thể phản hồi bạn.',
        errContact: 'Vui lòng nhập email hoặc số điện thoại.',
        errNeedEmail: 'Vui lòng nhập email để chúng tôi gửi thư cho bạn.',
        errNeedPhone: 'Vui lòng nhập số điện thoại để chúng tôi liên lạc.',
        errSummary: 'Vui lòng kiểm tra các trường được đánh dấu.',
        sending: 'Đang gửi',
        sentTitle: 'Cảm ơn bạn. Chúng tôi đã nhận được yêu cầu.',
        sentBody: 'Chúng tôi sẽ phản hồi theo thông tin liên hệ bạn đã để lại.',
        readyTitle: 'Yêu cầu của bạn đã sẵn sàng để gửi.',
        readyBody: 'Hãy gửi về {email}. Nút bên dưới mở ứng dụng email với nội dung đã điền sẵn.',
        readyBodyNoMail: 'Hãy sao chép nội dung bên dưới và gửi cho chúng tôi.',
        summaryLabel: 'Nội dung yêu cầu',
        mail: 'Mở trong email',
        copy: 'Sao chép nội dung', copied: 'Đã sao chép',
        copyFail: 'Không sao chép được. Vui lòng chọn nội dung và sao chép thủ công.',
        edit: 'Sửa thông tin',
        orCall: 'Hoặc gọi',
        subjects: { inquiry: 'Yêu cầu hợp tác mới', credentials: 'Yêu cầu hồ sơ năng lực', confidential: 'Yêu cầu tư vấn bảo mật' }
      },

      privacy: {
        label: 'Quyền riêng tư',
        headline: ['Thông báo về', '*quyền riêng tư.*'],
        sections: [
          { t: 'Thông tin chúng tôi thu thập', d: 'Khi bạn gửi yêu cầu hợp tác hoặc yêu cầu hồ sơ năng lực, chúng tôi thu thập những gì bạn cung cấp: họ tên, công ty, email công việc, dịch vụ bạn quan tâm và lời nhắn nếu có.' },
          { t: 'Yêu cầu bảo mật', d: 'Với các vấn đề về danh tiếng và khủng hoảng, chúng tôi chỉ hỏi thông tin liên hệ và cách bạn muốn được liên lạc. Xin đừng gửi chi tiết sự việc qua website này.' },
          { t: 'Mục đích sử dụng', d: 'Để xem xét yêu cầu, phản hồi bạn và chia sẻ hồ sơ năng lực phù hợp. Chúng tôi không bán dữ liệu cá nhân và không dùng cho hoạt động tiếp thị không liên quan.' },
          { t: 'Ai tiếp cận thông tin', d: 'Các thành viên Primora phụ trách hợp tác mới. Nhà cung cấp dịch vụ lưu trữ website và email có thể xử lý dữ liệu thay mặt chúng tôi.' },
          { t: 'Thời gian lưu trữ', d: 'Trong thời gian cần thiết cho việc trao đổi và hợp tác nếu có. Sau đó chúng tôi xóa hoặc ẩn danh dữ liệu.' },
          { t: 'Quyền của bạn', d: 'Bạn có thể yêu cầu truy cập, chỉnh sửa, xóa thông tin hoặc rút lại sự đồng ý bất cứ lúc nào.' }
        ],
        contactTitle: 'Liên hệ',
        back: 'Quay lại trang chính'
      },

      footer: {
        tagline: 'Tư duy đằng sau *những gì bán được.*',
        cols: { explore: 'Khám phá', connect: 'Kết nối', legal: 'Pháp lý' },
        links: { conversation: 'Bắt đầu trao đổi', credentials: 'Hồ sơ năng lực', confidential: 'Trao đổi bảo mật', privacy: 'Thông báo về quyền riêng tư' },
        city: 'TP. Hồ Chí Minh, Việt Nam',
        rights: 'Bảo lưu mọi quyền.',
        top: 'Lên đầu trang'
      }
    }
  }
};
