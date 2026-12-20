/* ===== PANTAY site data. Edit this file to add articles, map regions, partner orgs, and the homepage video. ===== */
/* Photos: drop a file named assets/articles/<id>.jpg (or set "photo"). No file = card shows without a photo. */
window.PANTAY_YOUTUBE_CHANNEL = "https://www.youtube.com/@pantaytayo";   /* TODO: replace with the real PANTAY channel URL */
window.PANTAY_HOME_VIDEO_ID = "";        /* TODO: YouTube video ID for the homepage, e.g. "dQw4w9WgXcQ" */
/* Map: region codes lit for volunteers, and partner orgs with their region code.
   Codes: I, CAR, II, III, NCR, IV-A, MIMAROPA, V, VI, VII, VIII, IX, X, XI, XII, XIII, BARMM */
/* orgs: real PANTAY Network list. volunteers: still TRIAL DATA, replace with the real regions. Add url:"https://..." to an org to make its card a link. */
window.PANTAY_MAP = {
  volunteers: ["I","III","NCR","IV-A","V","VI","VII","X","XI"],
  orgs: [
    {name:"CvSU Pride", region:"IV-A", logo:"assets/orgs/cvsu-pride.png"},
    {name:"Family Planning Organization of the Philippines (FPOP)-Cavite Chapter", region:"IV-A"},
    {name:"Kabataan sa Kartilya ng Katipunan", region:"IV-A"},
    {name:"UPLB Babaylan", region:"IV-A", logo:"assets/orgs/uplb-babaylan.png"},
    {name:"Volunteer Educator Organization (VEO)", region:"IV-A", logo:"assets/orgs/veo.png"},
    {name:"Angat Kabataan Valenzuela", region:"NCR"},
    {name:"ANGAT Lahat - Malabon", region:"NCR"},
    {name:"Kaya Natin Youth - Manila", region:"NCR"},
    {name:"KNY Manila", region:"NCR"},
    {name:"MALAYA Pride", region:"NCR"},
    {name:"Pasiglaban Kabataan, Inc.", region:"NCR", logo:"assets/orgs/pasiglaban-kabataan.png"},
    {name:"Potrero United Youth Organization", region:"NCR"},
    {name:"PUP KASARIANLAN", region:"NCR"},
    {name:"Saliwindakan", region:"NCR"},
    {name:"Society Education, Culture, and Arts Organization (SECA)", region:"NCR"},
    {name:"Spaces for Women’s Art and Narratives (SWAN)", region:"NCR", logo:"assets/orgs/swan.png"},
    {name:"Tara Kabataan", region:"NCR"},
    {name:"UDM-Bahaghari Organization", region:"NCR"},
    {name:"UP Babaylan", region:"NCR", logo:"assets/orgs/up-babaylan.png"},
    {name:"UP CMC Graduate Students' Association", region:"NCR"},
    {name:"YACAL Pilipinas", region:"NCR", logo:"assets/orgs/yacal-pilipinas.png"},
    {name:"BulSU Bahaghari", region:"III"},
    {name:"BulSU Maharlika", region:"III"},
    {name:"Swayam - Philippines", region:"III"}
  ]
};

/* Project details shown under the logo carousel on what-we-do.html.
   Key = the data-slug of the card. Fields: about (list of paragraphs), period, partners, url, cta.
   Replace the shorter ones with the real write-ups when you have them. */
window.PANTAY_PROJECTS = {
 "equality4all": {about:["Builds alliances and supports local lobbying so equality and anti-discrimination measures move forward in communities.","Part of PANTAY's work to push for gender-transformative, youth-responsive laws, nationally and locally."]},
 "equallies": {about:["Develops intersectional equality allyship across diverse sectors.","Builds bridges of solidarity so more people and groups stand with LGBTIQ+ Filipinos in the push for equality."]},
 "understanding-young-filipinos-perception": {about:["A research project that combined a media scan with focus group discussions.","It looks at how young Filipinos see the LGBTQIA+ community and the SOGIE Equality Bill, and gives the campaign evidence to work with."]},
 "engage": {about:["Reaches people who do not yet support gender equality and turns them into allies.","Uses social media visual identifiers to start conversations beyond traditional LGBTIQ+ spaces."]},
 "lgus-for-equality": {about:["Develops monitoring toolkits for local anti-discrimination ordinances in 6 local government units.","The work also feeds into the national SOGIE Equality Bill campaign."]},
 "project-clash": {about:["Trains youth leaders to advance sexual health through digital interventions.","Implemented in selected areas in the Philippines."]},
 "icare": {about:["Brings together rights-based education and services on sexual, reproductive, and mental health and rights.","Implemented in selected schools in Metro Manila."],url:"programs.html#icare",cta:"Read the highlight"},
 "project-access": {about:["Supports student champions to lead campaigns on sexual and reproductive health and rights in schools.","At Universidad de Manila Bahaghari, students strengthened their knowledge on SOGIESC, SRHR, advocacy, and community engagement, and turned it into youth-led campaigns. Their participation has since reached local youth governance spaces, including the Manila Youth Development Council."],period:"2025 to 2026",partners:"Universidad de Manila, Bahaghari, DKT Philippines Foundation",url:"programs.html#udm",cta:"Read the full story"},
 "project-geis": {about:["Developed the Rainbow Report Card and the Rainbow School Kit to assess and strengthen SOGIESC diversity and inclusion in Philippine schools.","More than 50 schools and universities have been engaged. At Sucat Senior High School, it led to changes in the student handbook, learning resources, reporting and referral systems, gender-responsive facilities, and student participation."],partners:"Pride PH, Commission on Human Rights, Embassy of the Netherlands in the Philippines, National Anti-Poverty Commission Youth and Students Sector",url:"geis.html",cta:"Learn about GEIS"},
 "project-geis-year-2": {about:["Expands the use of the Rainbow Report Card to more schools.","Also develops the Rainbow Handbook, a guide for schools that want to become more inclusive."],url:"geis.html",cta:"Learn about GEIS"},
 "beks-to-basics": {about:["A community organizing project under PANTAY's education, economic, and health work.","It builds the knowledge and skills of advocates so they can lead with confidence and care."],url:"programs.html#beks",cta:"Read the highlight"},
 "students-for-equality": {about:["A student-focused community organizing project.","It equips student advocates with the tools to lead equality work in their schools and communities."]},
 "rise-for-equality": {about:["A community organizing project that builds capacity and communities of care.","It supports advocates in dismantling homophobia, transphobia, misogyny, ageism, and ableism."]},
 "student-and-community-based": {about:["Strengthens student and community-based organizations through organizational development.","It builds on PANTAY's roots as a network of diverse formations."]},
 "forging-intersectional-feminist-futures": {about:["A community of care grounded in intersectional feminism.","It nurtures spaces where everyone can belong, grow, and lead, inside movements as well as in society."]},
 "werq": {about:["Works with national government agencies and private institutions toward greater economic inclusion.","It promotes SOGIESC-sensitive workplace policies that uplift LGBTQIA+ persons."],url:"resources.html",cta:"See WERQ research"},
 "free-to-be-me": {about:["A community organizing project under PANTAY's education, economic, and health work.","It builds spaces where young LGBTQIA+ Filipinos can be themselves and take part in their communities."]},
 "pinoy-lgbtiq-power": {about:["PANTAY's flagship leadership fellowship and the Philippines' first, and Asia's only, national network of local LGBTIQ+ elected officials.","40 officials have been trained on inclusive governance, and more than 20 local governments have been directly supported."],partners:"Outright International, National Democratic Institute (EQUIP)",url:"power.html",cta:"Learn about POWER!"},
 "the-rainbow-agenda": {about:["Worked with communities to document concerns, develop LGBTIQ+ rights agendas, and engage candidates for the 2025 midterm elections.","Brought these priorities into dialogue with COMELEC, contributing to the Anti-Discrimination and Fair Campaigning Guidelines for the 12 May 2025 elections, which included protections for people of diverse SOGIESC."],period:"2024 to 2025",partners:"COMELEC, Embassy of Canada in the Philippines",url:"programs.html#comelec",cta:"Read the full story"}
};

window.PANTAY_ARTICLES = [
 {
  "id": "sucat",
  "cat": "highlights",
  "kicker": "Sucat Senior High School",
  "title": "Advancing inclusive education through institutional change",
  "sub": "At Sucat Senior High School, inclusion became part of how the school works—not just what it says.",
  "meta": [
   "Project GEIS (Gender Equality Index for Schools)"
  ],
  "period": "2023–2025",
  "body": [
   "A school’s commitment to inclusion becomes sustainable when it is reflected not only in individual activities, but in its policies, facilities, learning environment, and systems for protecting students.",
   "Through GEIS, PANTAY supported Sucat Senior High School in strengthening its student handbook, learning resources, reporting and referral mechanisms, gender-responsive facilities, and student participation, while using the Rainbow Report Card to assess and improve its SOGIESC responsiveness. These changes demonstrate how targeted investment can help a school build systems that continue to support students beyond a single project or training.",
   "Investing in inclusive education means investing in a generation of students who can learn, participate, and thrive without discrimination.",
   "PANTAY recognizes Sucat Senior High School’s commitment and gratefully acknowledges Embassy of Netherlands in the Philippines, Commission on Human Rights, and National Anti-Poverty Commission Youth and Students Sector for supporting this work."
  ],
  "sort": "2025-12-01"
 },
 {
  "id": "udm",
  "cat": "highlights",
  "kicker": "Universidad de Manila – Bahaghari",
  "title": "Driving youth leadership into civic participation",
  "sub": "When young people are given the tools to lead, they take their advocacy into spaces where decisions are made",
  "meta": [
   "Project ACCESS: Active Student-Champions of a Campaign for Empowerment on SRHR in Schools"
  ],
  "period": "2025–2026",
  "body": [
   "Young people need more than information about their rights—they need the skills, confidence, networks, and resources to act on them.",
   "Through Project ACCESS, PANTAY supported students and youth leaders at Universidad de Manila Bahaghari to strengthen their knowledge on SOGIESC, SRHR, advocacy, and community engagement, and to translate these into youth-led campaigns and organizing. Their participation has since extended into local youth governance spaces, including the Manila Youth Development Council, demonstrating how investment in youth capacity can create pathways into civic leadership.",
   "When we invest in young people, we are not only supporting today’s advocates; we are building the next generation of people who can shape decisions in their communities.",
   "This work was made possible through the partnership of PANTAY, Universidad de Manila and Bahaghari, with support from DKT Philippines Foundation."
  ],
  "sort": "2026-06-01"
 },
 {
  "id": "miel",
  "cat": "highlights",
  "kicker": "Councilor Miel Agustin – Malolos City, Bulacan",
  "title": "Strengthening queer leadership and representation in local governance",
  "sub": "Queer leaders do not only take a seat at the table—we bring our communities, experiences, and priorities with us.",
  "meta": [
   "Equality Initiatives Program (EQUIP) supported by National Democratic Institute",
   "Pinoy LGBTIQ+ POWER Batch 1: Progressive Officials Working for Equality and Rights supported by Outright International"
  ],
  "period": "",
  "body": [
   "The journey of POWER Fellow Councilor Miel Agustin of Malolos City, Bulacan reflects the importance of investing in young queer leaders who can bring LGBTIQ+ representation and priorities into political leadership.",
   "Through PANTAY’s leadership development and support under Projects EQUIP and POWER, Miel strengthened her capacity to engage in governance and advocate for issues affecting her community. Today, as a local queer elected official in Malolos, Bulacan, she brings queer representation and SOGIESC concerns into local governance, including efforts around SOGIE awareness activities and the city’s Anti-Discrimination Ordinance. As part of her POWER capstone, Miel also developed an economic empowerment initiative that provided livelihood support to queer community members, showing how queer leadership can respond to the everyday needs of the communities it represents. Miel’s story shows why continued investment in young queer leaders matters: when we believe in their leadership and equip them to participate, they can help redefine political spaces, bring queer priorities into governance, and create opportunities for others to lead. PANTAY recognizes Councilor Miel Agustin and the partners who have supported her leadership journey, with gratitude to National Democratic Institute and Outright International for investing in young queer leaders and their participation in governance."
  ],
  "sort": "2025-02-28"
 },
 {
  "id": "comelec",
  "cat": "highlights",
  "kicker": "COMELEC",
  "title": "Strengthening LGBTIQ+ participation in democratic processes",
  "sub": "Inclusive democracy becomes possible when communities and institutions are willing to listen, engage, and work together.",
  "meta": [
   "The Rainbow AGENDA: Advancing Gender Equality Narratives to Drive LGBTIQ+ Awareness for the 2025 Philippine Midterm Elections"
  ],
  "period": "2024–2025",
  "body": [
   "LGBTIQ+ people participate in elections as voters, candidates, campaign workers, and community members, yet discrimination, stigma, and harassment can limit their meaningful participation.",
   "Through Rainbow AGENDA, PANTAY worked with communities to document these concerns, develop LGBTIQ+ rights agendas, engage candidates, and bring these priorities into dialogue with electoral institutions. COMELEC’s openness to partnership and continued engagement with civil society provided an important space for these community concerns to be heard and translated into institutional action, contributing to the Anti-Discrimination and Fair Campaigning Guidelines for the 12 May 2025 elections, which included protections for people of diverse SOGIESC. The experience shows that policy change is strengthened when communities bring their lived experiences and evidence, while institutions remain open to dialogue and are willing to translate these into stronger protections.",
   "PANTAY recognizes COMELEC’s commitment to a more inclusive electoral process, as well as the communities, partners, and Embassy of Canada in the Philippines whose support made sustained advocacy and engagement possible."
  ],
  "sort": "2025-05-31"
 },
 {
  "id": "beks",
  "cat": "highlights",
  "kicker": "Beks 2 Basics",
  "title": "Beks 2 Basics",
  "sub": "",
  "meta": [],
  "period": "",
  "body": [],
  "sort": ""
 },
 {
  "id": "icare",
  "cat": "highlights",
  "kicker": "iCARE",
  "title": "iCARE",
  "sub": "",
  "meta": [],
  "period": "",
  "body": [],
  "sort": ""
 },
 {
  "id": "seedlings-to-forests",
  "cat": "insights",
  "kicker": "WINGS",
  "title": "From Seedlings to Forests: Rethinking Support for Youth-Led Organisations in Asia",
  "meta": [
   "By Reden Raz, Executive Director at PANTAY, Marat Yu, Regional Programme Director, Asia at EMpower, and Tamanna Basu from Better Funding"
  ],
  "sub": "Movements by youth, for youth, and of youth are the answer to a world grappling with a polycrisis. ‘Youth issues’ are often limited to education and employment, but the truth is that youth issues are intersectoral, intersectional, and global. This is exactly why young people belong in leadership positions, boardrooms and decision-making spaces.",
  "date": "2026-08-26",
  "sort": "2026-08-26",
  "url": "https://wingswebmembers.org/from-seedlings-to-forests-rethinking-support-for-youth-led-organisations-in-asia/",
  "ctaLabel": "Read the full article"
 },
 {
  "id": "news-chr-pantay-ink-partnership-to-advance-ge",
  "cat": "news",
  "kicker": "GMA News",
  "title": "CHR, PANTAY ink partnership to advance gender equality in schools",
  "date": "2025-06-11",
  "sort": "2025-06-11",
  "url": "https://www.gmanetwork.com/news/topstories/nation/949041/pantay-ink-partnership-to-advance-gender-equality-in-schools/story/",
  "ctaLabel": "Read the article"
 },
 {
  "id": "news-comelec-pantay-to-raise-queer-awareness-",
  "cat": "news",
  "kicker": "Inquirer.net",
  "title": "Comelec, PANTAY to raise queer awareness for 2025 polls",
  "date": "2024-11-26",
  "sort": "2024-11-26",
  "url": "https://www.inquirer.net/422012/comelec-pantay-to-raise-queer-awareness-for-2025-polls/",
  "ctaLabel": "Read the article"
 },
 {
  "id": "news-list-winners-of-the-21st-tayo-awards",
  "cat": "news",
  "kicker": "Rappler",
  "title": "LIST: Winners of the 21st TAYO Awards",
  "date": "2024-08-21",
  "sort": "2024-08-21",
  "url": "https://www.rappler.com/moveph/list-winners-ten-accomplished-youth-organizations-awards-2024/",
  "ctaLabel": "Read the article"
 },
 {
  "id": "news-scale-initiative-gains-momentum-empoweri",
  "cat": "news",
  "kicker": "UNDP Philippines",
  "title": "SCALE Initiative Gains Momentum: Empowering Key Population-led Organization to Drive Progress in the Fight Against HIV/AIDS",
  "date": "2023-11-30",
  "sort": "2023-11-30",
  "url": "https://www.undp.org/philippines/blog/scale-initiative-gains-momentum-empowering-key-population-led-organization-drive-progress-fight-against-hiv/aids",
  "ctaLabel": "Read the article"
 },
 {
  "id": "news-free-condoms",
  "cat": "news",
  "kicker": "Daily Tribune",
  "title": "Free Condoms",
  "date": "2026-02-14",
  "sort": "2026-02-14",
  "url": "https://tribune.net.ph/2026/02/14/free-condoms",
  "ctaLabel": "Read the article"
 },
 {
  "id": "news-youth-orgs-welcome-mrt-3-free-ride-for-l",
  "cat": "news",
  "kicker": "ABS-CBN News",
  "title": "Youth orgs welcome MRT-3 free ride for LGBTQIA+ passengers on Dec. 22",
  "date": "2025-12-22",
  "sort": "2025-12-22",
  "url": "https://www.abs-cbn.com/news/nation/2025/12/22/youth-orgs-welcome-mrt-3-free-ride-for-lgbtqia-members-on-dec-22-1402",
  "ctaLabel": "Read the article"
 },
 {
  "id": "news-zero-stigma-not-zero-budget",
  "cat": "news",
  "kicker": "Facebook",
  "title": "‘ZERO STIGMA, NOT ZERO BUDGET’",
  "date": "2026-07-21",
  "sort": "2026-07-21",
  "url": "https://www.facebook.com/bncphl/posts/zero-stigma-not-zero-budgetlgbtq-advocacy-group-mobilized-an-information-drive-i/122326558358354398/",
  "ctaLabel": "Read the article"
 },
 {
  "id": "project-geis",
  "cat": "projects",
  "kicker": "GEIS",
  "title": "Gender Equality Index in Schools",
  "sub": "An initiative by PANTAY, Pride PH, and CHR that developed the Rainbow Report Card and Rainbow School Kit to assess and strengthen SOGIESC diversity and inclusion in Philippine academic institutions.",
  "url": "geis.html",
  "ctaLabel": "Learn about GEIS",
  "pin": 1,
  "sort": ""
 },
 {
  "id": "project-power",
  "cat": "projects",
  "kicker": "POWER!",
  "title": "Progressive Officials Working for Equality and Rights",
  "sub": "PINOY LGBTIQ+ POWER! is PANTAY’s flagship leadership fellowship and the Philippines’ first, and Asia’s only, national network of local LGBTIQ+ elected officials.",
  "url": "power.html",
  "ctaLabel": "Learn about POWER!",
  "pin": 1,
  "sort": ""
 },
 {
  "id": "project-10-years",
  "cat": "projects",
  "kicker": "10 Years",
  "title": "10 Years of PANTAY",
  "sub": "For 10 years, PANTAY has built the people, organizations, evidence, and political leadership needed to turn equality from an advocacy demand into action in schools, communities, local governments, and national policy spaces.",
  "url": "impact.html",
  "ctaLabel": "See PANTAY’s 10 years",
  "pin": 1,
  "sort": ""
 }
];