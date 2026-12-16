// Single source of truth for the 50-slide deck, the presenter script and the handout.
// t = layout type, m = minutes, notes = speaker notes (English, short lines).
// src = sources cited on the slide (see SOURCES).

const SOURCES = {
  about: { t: 'About LinkedIn: statistics', pub: 'LinkedIn Pressroom', date: 'live page', url: 'https://news.linkedin.com/about-us#Statistics' },
  dr: { t: 'Digital 2026: Malaysia', pub: 'DataReportal / Kepios', date: 'late 2025', url: 'https://datareportal.com/reports/digital-2026-malaysia' },
  dosm: { t: 'Graduates Statistics 2024', pub: 'DOSM', date: '31 Oct 2025', url: 'https://dosm.gov.my/portal-main/release-content/graduates-statistics-2024' },
  grad: { t: "LinkedIn's 2026 Grad's Guide", pub: 'LinkedIn News', date: '15 Apr 2026', url: 'https://news.linkedin.com/2026/Grads-Guide-2026' },
  fortune: { t: 'LinkedIn CEO: job seekers send 30% more applications than pre-pandemic', pub: 'Fortune', date: '30 Sep 2026', url: 'https://fortune.com/2026/09/30/linkedin-ceo-dan-shapero-says-job-seekers-sending-out-30-more-applications-pre-pandemic-harder-know-who-can-do-job/' },
  photo: { t: 'Profile photo tips', pub: 'LinkedIn Official Blog', date: '14 Mar 2017', url: 'https://blog.linkedin.com/2017/march/14/linkedin-profile-photo-tips-introducing-photo-filters-and-editing' },
  for25: { t: 'Future of Recruiting 2025', pub: 'LinkedIn Talent Solutions', date: '2025', url: 'https://business.linkedin.com/content/dam/me/business/en-us/talent-solutions/resources/pdfs/future-of-recruiting-2025.pdf' },
  wcr: { t: 'Work Change Report 2025', pub: 'LinkedIn News', date: '2025', url: 'https://news.linkedin.com/2025/work-change-report-2025' },
  verified: { t: 'Verified: LinkedIn crosses 100M member milestone', pub: 'LinkedIn News', date: 'Dec 2025', url: 'https://news.linkedin.com/2025/verified--linkedin-crosses-100m-member-milestone' },
  edge: { t: 'Verified skills and tools to navigate the job search', pub: 'LinkedIn News', date: 'Jan 2026', url: 'https://news.linkedin.com/2026/Professional_Edge_Skills_Verified' },
  hr25: { t: 'HR professionals on application quality', pub: 'LinkedIn News', date: 'Jan 2025', url: 'https://news.linkedin.com/2025/talent-campaign-b2b-press-release' },
  davos: { t: 'A new world of work (Davos release)', pub: 'LinkedIn News', date: 'Jan 2026', url: 'https://news.linkedin.com/2026/2026-Davos-Press-Release' },
  genz: { t: 'Gen Z professionals: 72% lack confidence to turn contacts into opportunities', pub: 'LinkedIn News', date: 'Sep 2026', url: 'https://news.linkedin.com/2026/linkedin-research-gen-z-professionals-are-becoming-key-business-decision-makers-yet-72-lack-confidence-to-turn-contacts-into-career-opportunities' },
  q3: { t: 'Q3 FY26 earnings and business highlights', pub: 'LinkedIn News', date: '30 Apr 2026', url: 'https://news.linkedin.com/2026/Q3-Earnings-Highlights' },
  feed: { t: 'How LinkedIn is improving the feed', pub: 'LinkedIn News', date: '2026', url: 'https://news.linkedin.com/2026/ImprovingTheFeed' },
  tc: { t: 'LinkedIn amps up vertical video as uploads jump 36%', pub: 'TechCrunch', date: '4 Feb 2025', url: 'https://techcrunch.com/2025/02/04/linkedin-amps-up-vertical-video-tools-as-uploads-jump-36' },
  ha: { t: 'Hiring Assistant now globally available', pub: 'LinkedIn News', date: 'Sep 2025', url: 'https://news.linkedin.com/2025/hiring-assistant-globally-available' },
  otw: { t: "The benefits of sharing that you're #OpenToWork", pub: 'LinkedIn Official Blog', date: '29 Oct 2020', url: 'https://blog.linkedin.com/2020/october/29/the-benefits-of-sharing-with-your-community-you-re-open-to-work' },
};

const CHAPTERS = [
  { n: 1, name: 'Why LinkedIn, why now', from: 1, to: 8 },
  { n: 2, name: 'Build a profile that gets found', from: 9, to: 20 },
  { n: 3, name: 'Stand out without experience', from: 21, to: 30 },
  { n: 4, name: 'Network and post, even as an introvert', from: 31, to: 40 },
  { n: 5, name: 'Turn it into opportunities', from: 41, to: 50 },
];

const SLIDES = [
  // ---------- Chapter 1 ----------
  { t: 'cover', m: 1.5, title: 'From campus to career', hl: 'campus',
    sub: 'LinkedIn for university students: build it before you need it',
    who: 'Edward Ng\nProduct, fintech',
    notes: 'Thank you for giving me 120 minutes of your time.\nToday is not a LinkedIn feature tour.\nIt is how to build a reputation before you graduate.\nFive chapters, three exercises, and a few honest stories from my own career.\nPhones out is fine today: you will be editing your profile with me.' },

  { t: 'poll', m: 3, title: 'Hands up if…',
    items: ['You have a LinkedIn account', 'You updated it this semester', 'You have posted at least once', 'You have messaged someone you have never met'],
    notes: 'Ask each question and keep hands up only if the answer is yes.\nWatch the hands drop from row one to row four.\nThat drop is the gap we close today.\nMost of you have an account. Very few of you are using it.' },

  { t: 'timeline', m: 4, title: 'Five years ago, I was where you are',
    items: [
      ['2019', 'Applied widely. Failed many online assessments. Few replies'],
      ['2019', 'Won CIMB 3D Conquest, ASEAN regional final'],
      ['2019–21', 'Business Analyst, CIMB, Kuala Lumpur'],
      ['Nov 2021', 'Sent one LinkedIn message to a recruiter'],
      ['Apr 2022', 'Joined SeaMoney, now Monee, in Singapore'],
    ],
    foot: 'Only one of these came from LinkedIn. I will tell you which.',
    notes: 'Five and a half years ago I had no direction.\nI applied to many jobs. I failed the online assessment stage again and again.\nThen a competition changed things. Then a message changed things again.\nKeep a question in your head: which of these came from LinkedIn?\nWe come back to this at slide 48.' },

  { t: 'stats', m: 1.5, title: 'LinkedIn in 2026', tag: 'new',
    stats: [
      ['1.3B+', 'members worldwide', 'LinkedIn About page'],
      ['~10M', 'members in Malaysia', 'DataReportal, Digital 2026'],
      ['~8,200', 'job applications every minute', 'LinkedIn About page'],
    ],
    src: ['about', 'dr'],
    notes: 'These are members, not daily active users. The Malaysia figure is advertising reach.\nBut the point stands: recruiters, alumni and hiring managers are already there.\nAnd it changed a lot in the last two years: AI job search, AI recruiter tools, verification.\nWe will see each of those in context.\nCheck the About page on the day: the member count moves.' },

  { t: 'stat', m: 1.5, title: 'Why now: the first rung is harder', tag: 'new',
    big: '66%', label: 'of Malaysian graduates aged 24 and under work in jobs below their qualification',
    extra: 'In the US, entry-level hiring fell 6% in a year (LinkedIn, 2026)',
    srcLine: 'DOSM Graduates Statistics 2024 (Oct 2025) · LinkedIn Grad’s Guide 2026, US survey',
    src: ['dosm', 'grad'],
    notes: 'Graduate unemployment in Malaysia is low, 3.2%.\nBut skill-related underemployment is 32.2% overall, and 66% for graduates 24 and under.\nGetting a job is not the hard part. Getting the right first job is.\nThe right first job often comes through people, not portals.' },

  { t: 'compare', m: 1.5, title: 'Your CV vs your LinkedIn profile',
    left: { h: 'Your CV', items: ['You send it', 'One moment, one page', 'Read when you apply', 'The same for every reader'] },
    right: { h: 'Your LinkedIn', items: ['People find it', 'Grows every semester', 'Searched before you apply', 'Shows proof: projects, posts, people'] },
    foot: 'Job seekers now send 30% more applications than before the pandemic (Fortune, Sep 2026)',
    src: ['fortune'],
    notes: 'A CV is something you push. A profile is something people pull.\nWith 30% more applications in the pile than before the pandemic, being found matters more than sending more.\nYou need both. Today is about the second one.' },

  { t: 'stat', m: 1.5, title: 'The opportunity gap',
    big: '44%', label: 'of Gen Z say not having the right network is their biggest barrier to an entry-level job',
    srcLine: 'LinkedIn Grad’s Guide 2026 · US survey, ages 18–29',
    src: ['grad'],
    notes: 'Picture two students. Same CGPA. Same course.\nOne is known by three seniors, one lecturer and a recruiter from a career fair.\nThe other is known by nobody outside class.\nWhen a role opens, who hears about it first?\nThat gap is not talent. It is visibility.' },

  { t: 'dark', m: 1, title: 'Start before you need it', hl: 'before',
    sub: 'Your first opportunity may come from something you did, someone you met, or something you shared, before you graduate.',
    notes: 'If you remember one slide, remember this one.\nThe best time to build a profile is when you do not need it yet.\nBecause by the time you need it, it is too late to have built it.' },

  // ---------- Chapter 2 ----------
  { t: 'anatomy', m: 3, title: 'Anatomy of a profile that gets found',
    labels: ['Photo', 'Banner', 'Headline', 'About', 'Experience', 'Skills', 'Featured'],
    notes: 'Seven parts. A recruiter sees the top three in about five seconds.\nPhoto, banner and headline decide if they scroll.\nAbout, experience, skills and featured decide if they message you.\nWe go through each one now. Open your own profile as we go.' },

  { t: 'cards', m: 1.5, title: 'Photo: a phone and a window is enough',
    cards: [['Fill the frame', 'Face and shoulders, roughly 60% of the picture'], ['Face the window', 'Soft daylight beats any filter'], ['Plain background', 'A wall, not a party'], ['Look like you', 'On a good day, not a passport photo']],
    foot: 'Profiles with a photo get up to 21x more views (LinkedIn, 2017)',
    src: ['photo'],
    notes: 'You do not need a studio. Ask a friend, stand facing a window, use portrait mode.\nThe 21x figure is from LinkedIn in 2017. Old, but nothing since says photos matter less.\nNo photo looks like a fake account. That is the real risk.' },

  { t: 'cards3', m: 1.5, title: 'Banner: say what you are into',
    cards: [['Your interest', 'A simple line: "Finance × technology"'], ['Your proof', 'A photo of you presenting or competing'], ['Your community', 'Your university or club, if nothing else']],
    notes: 'The default blue banner says nothing.\nA free Canva template takes ten minutes.\nIt is the biggest picture on your profile. Use it.' },

  { t: 'compare', m: 1.5, title: 'Headline: more than "Student at ABC University"',
    left: { h: 'Instead of', items: ['Student at ABC University'] },
    right: { h: 'Try', items: ['Finance undergraduate | Exploring fintech and digital banking | Won CIMB 3D Conquest 2019'] },
    foot: 'Formula: what you study | what you are exploring | one thing you can show',
    notes: 'Your headline follows you everywhere: search results, comments, connection requests.\nRecruiters search by keywords. "Student" is not a keyword.\nThe example on the right is mine from when I graduated.\nThree parts: what you study, what you are exploring, one proof.' },

  { t: 'exercise', m: 4, n: 1, title: 'Write your headline', time: '3 min',
    steps: ['What you study', 'What you are exploring', 'One thing you can already show'],
    check: 'Swap with your neighbour: would a recruiter search any of these words?',
    notes: 'Give them three minutes. Walk around.\nAsk two or three volunteers to read theirs out.\nPraise specifics. Push back gently on vague words like "passionate" or "hardworking".' },

  { t: 'steps', m: 3, title: 'About: the dating-app test',
    steps: [['Hook', 'What you care about, in one line'], ['Proof', 'Two or three things you have done'], ['Direction', 'What you are looking for next'], ['Invite', 'How and why to reach you']],
    foot: 'If your profile were on a dating app, would anyone swipe right?',
    notes: 'Think about a dating app. What makes you swipe right? A clear picture of who someone is.\nYour About section works the same way for recruiters.\nFirst person. Short paragraphs. No buzzwords.\nWrite it like you would explain yourself to a senior over coffee.' },

  { t: 'cards', m: 1.5, title: 'Education is more than your degree',
    cards: [['Coursework', 'Two or three modules that match your direction'], ['Awards', 'Scholarships, dean’s list, prizes'], ['Societies', 'Your roles, not only memberships'], ['Final-year project', 'Title, question, result']],
    notes: 'Most students write the university name and stop.\nAdd what makes your four years different from everyone else in your course.\nPersonal note, optional: I kept a 30% tuition scholarship by holding a 70% average through hard years. That is evidence of discipline, and it belongs on a profile.' },

  { t: 'cards', m: 1.5, title: 'Experience without a full-time job', tag: 'story',
    cards: [['Part-time work', 'Retail, F&B, tuition: all teach reliability'], ['Internships', 'Even short ones, with one result each'], ['Student leadership', 'Education Officer, RUMSA: co-founded its Instagram'], ['Freelance', 'Design, tutoring, small business help']],
    notes: 'You have more experience than you think.\nMy example: I was Education Officer at RUMSA and co-founded the association’s Instagram with two friends.\nOn a profile, that is marketing and community experience.\nList it like a job: role, dates, what you did, what changed.' },

  { t: 'steps', m: 1.5, title: 'Projects turn assignments into proof',
    steps: [['Problem', 'What was the question?'], ['Role', 'What did you personally do?'], ['Result', 'What happened, or what you learned'], ['Link', 'The deck, report, demo or code']],
    notes: 'You already have projects: assignments, case competitions, hackathons.\nThe Projects section lets you attach the actual work.\nA recruiter who opens your deck learns more than from any bullet point.' },

  { t: 'stat', m: 1.5, title: 'Skills: what recruiters search for', tag: 'new',
    big: '93%', label: 'of hiring professionals say accurately assessing skills is crucial to quality of hire',
    extra: 'Skills used in most jobs will change by about 70% by 2030 (LinkedIn Work Change Report, 2025)',
    srcLine: 'LinkedIn Future of Recruiting 2025',
    src: ['for25', 'wcr'],
    notes: 'Recruiters increasingly search by skills, not job titles. AI tools on both sides read your skills section.\nAdd 10 to 15 skills you can actually defend in an interview.\nAttach each skill to the experience or project where you used it.\nAnd keep learning: the skills list for most jobs will look very different by 2030.' },

  { t: 'cards3', m: 1.5, title: 'Credibility: verification and recommendations', tag: 'new',
    cards: [['Get verified', '100M+ members have. Verified profiles get up to 60% more views'], ['Ask for one recommendation', 'A lecturer, supervisor or club advisor'], ['Verified skills', 'Since Jan 2026, some tools issue skills from real use']],
    foot: 'LinkedIn, Dec 2025 and Jan 2026',
    src: ['verified', 'edge'],
    notes: 'Fake profiles are everywhere, so trust signals matter more than before.\nVerification is free and takes a few minutes.\nOne real recommendation from a lecturer beats twenty endorsements from classmates.\nVerified skills are new and limited to a few tools so far. Watch this space.' },

  { t: 'beforeafter', m: 3, title: 'Before vs after: one profile, rebuilt',
    before: ['No photo', 'Student at ABC University', 'About: empty', 'Skills: 2'],
    after: ['Clear photo, simple banner', 'Finance undergraduate | Fintech | Case competition finalist', 'About: 4 short lines', 'Skills: 12, linked to projects'],
    foot: 'Illustrative example',
    notes: 'Same person. Same CGPA. Same experience.\nThe only change is how it is told.\nThis is the profile makeover. Thirty minutes of work.\nPause here and ask: which of these four changes can you make tonight?' },

  // ---------- Chapter 3 ----------
  { t: 'dark', m: 1, title: 'You do not need five years of experience to stand out', hl: 'stand out',
    sub: 'You need evidence.',
    notes: 'Nobody expects a student to have a career.\nThey expect signs of initiative, curiosity and follow-through.\nThis chapter is about finding that evidence in what you already do.' },

  { t: 'cards', m: 1.5, title: 'Campus is your first portfolio',
    cards: [['Classes', 'Projects, presentations, research'], ['Clubs', 'Roles, events, results'], ['Competitions', 'Case, pitch, hackathon'], ['Community', 'Volunteering, tutoring, causes']],
    notes: 'Each of these is a source of evidence.\nMost students only count the first one.\nThe other three are where you show who you are beyond grades.' },

  { t: 'cards', m: 1.5, title: 'Student leadership is real experience',
    cards: [['Running events', 'Project management'], ['Managing volunteers', 'Leadership'], ['Growing club socials', 'Marketing'], ['Handling budgets', 'Finance']],
    notes: 'Translate campus language into workplace language.\nA recruiter may not know what your club does. They know what project management is.\nWrite it in their words.' },

  { t: 'story', m: 4, title: 'CIMB 3D Conquest, 2019', tag: 'story',
    stats: [['715', 'teams'], ['2,500+', 'students'], ['200', 'ASEAN universities']],
    head: 'We won on the Q&A, not the slides.',
    notes: 'Final year. A regional fintech competition. Four of us: I was the business analyst.\nOur idea: a teen e-wallet with parental controls.\nAt the regional final in Putrajaya, we found the Indonesian team had almost the same idea.\nWe stopped polishing slides and prepared for the hardest questions.\nThe judges asked about monetisation. We had thought it through. We won.\nUSD 8,000, a Silicon Valley trip and a job offer from CIMB.\nThat offer came from a competition, not from LinkedIn.\nBut the competition became the first line on my profile for years.' },

  { t: 'steps', m: 1.5, title: 'Volunteering counts',
    steps: [['Cause', 'What you care about'], ['Role', 'What you did'], ['Scale', 'How many people, how often'], ['Outcome', 'What changed']],
    notes: 'LinkedIn has a separate volunteering section. Use it.\nIt shows values, not only skills.\nTreat it like a job entry, with a result.' },

  { t: 'compare', m: 1.5, title: 'Show results, not responsibilities',
    left: { h: 'Instead of', items: ['Member of event committee', 'Responsible for social media'] },
    right: { h: 'Try', items: ['Ran sign-ups for a 300-person career fair; moved registration online and cut queues', 'Grew the club’s Instagram from 400 to 1,200 followers in one semester'] },
    foot: 'Illustrative examples',
    notes: 'Responsibilities describe the job. Results describe you.\nAdd a number wherever you honestly can: people, money, time, growth.\nIf there is no number, describe what changed because you were there.' },

  { t: 'exercise', m: 7, n: 2, title: 'Challenge → action → result', time: '7 min',
    steps: ['The challenge: what was the problem?', 'Your action: what did you personally do?', 'The result: what changed? Add a number'],
    check: 'Pick one project, club role, job or volunteer role. One line each.',
    notes: 'Seven minutes. Walk around and read over shoulders.\nThe most common mistake: "we" instead of "I". Push for what they personally did.\nAsk two people to share. Rewrite one live on the screen if time allows.' },

  { t: 'stat', m: 1.5, title: 'What recruiters actually look for', tag: 'new',
    big: '73%', label: 'of HR professionals say fewer than half of applications meet all the criteria',
    extra: 'Firms that search most by skills are 12%+ more likely to make a quality hire (Future of Recruiting 2025)',
    srcLine: 'LinkedIn, Jan 2025, US survey · LinkedIn Future of Recruiting 2025',
    src: ['hr25', 'for25'],
    notes: 'Recruiters are drowning in applications that do not fit.\nThat is good news for you: clearly matching the criteria already puts you ahead.\nRead the job description. Use its words on your profile, honestly.\nThen show evidence that you can do the work.' },

  { t: 'cards', m: 1.5, title: 'What makes someone stand out',
    cards: [['Evidence', 'Proof of work, not claims'], ['Curiosity', 'Questions, learning in public'], ['Ownership', 'You finish what you start'], ['Consistency', 'Showing up for months, not days']],
    notes: 'In fintech and product, these four come up in every hiring conversation I am part of.\nNone of them need years of experience.\nAll of them can be shown on a profile.' },

  { t: 'equation', m: 1.5, title: 'Your edge',
    parts: ['Degree', 'Proof', 'Personality', 'AI fluency'],
    foot: 'US jobs requiring AI literacy rose 70% in a year (LinkedIn, Jan 2026)',
    src: ['davos'],
    notes: 'Your degree gets you considered. Your proof gets you shortlisted. Your personality gets you hired.\nAnd now a fourth: being comfortable using AI tools in your work.\nNot coding. Just using them well, and being able to explain how.' },

  // ---------- Chapter 4 ----------
  { t: 'cards3', m: 1.5, title: 'Why I use LinkedIn',
    cards: [['Jobs', 'Being found, and finding roles early'], ['Mentors', 'People a few steps ahead of me'], ['High-quality connections', 'A network that grows with me']],
    notes: 'This is my honest list.\nJobs are the obvious one. But mentors and connections lasted longer than any single job.\nNetworking is not collecting contacts. It is building relationships slowly.' },

  { t: 'stat', m: 3, title: 'A connection changes the odds',
    big: '7×', label: 'more likely to be hired when you have a connection at the company',
    extra: 'Start with: alumni · seniors from your club · speakers you have met · recruiters at target companies',
    srcLine: 'LinkedIn research, Sep 2026 · US survey; only 11% of Gen Z applications include a connection',
    src: ['genz'],
    notes: 'Nearly seven times. And only 11% of Gen Z applications have one.\nSo who should you connect with? Start with people who already share something with you.\nAlumni are the easiest: use the Alumni tab on your university’s LinkedIn page.\nThen seniors, speakers, and recruiters at companies you want to join.' },

  { t: 'compare', m: 3, title: 'The connection request that works',
    left: { h: 'Instead of', items: ['A blank request', 'Hi, can you refer me for a job?'] },
    right: { h: 'Try', items: ['Hi Aisyah, I’m a Year 2 finance student at UM. Your move from audit to product caught my eye. Could I ask you two questions about it?'] },
    foot: 'Specific reason · under 300 characters · a small ask · illustrative example',
    notes: 'A blank request asks a stranger to do the work of figuring out who you are.\nA job request in the first message asks for trust you have not earned.\nGive a specific reason, keep it short, ask for something small.' },

  { t: 'storyquote', m: 4, title: 'The message that took me to Singapore', tag: 'story',
    quote: '“Thanks for connecting! I am interested to find out the expectations for a PM in SeaMoney. Currently, I have 2.5 years of experience in financial services industry. Appreciate if you could share more information or where I could learn more about the role.”',
    head: 'One message. Three interviews. One offer.',
    notes: 'November 2021. I wanted to move to Singapore. I had no network there.\nI connected with a recruiter at SeaMoney and sent this message. Read it out.\nIt is not clever. It is specific, honest about my experience, and asks something small.\nThey replied. Interviews on 27 December, 4 January and 7 January.\nThe offer came on the third day of Chinese New Year.\nThis one did come from LinkedIn.' },

  { t: 'cards', m: 1.5, title: 'Networking for introverts',
    cards: [['Comment before you post', 'A thoughtful comment is a conversation starter'], ['One message a week', 'Small, steady, sustainable'], ['Ask questions, not favours', 'People like explaining what they know'], ['Follow up after events', 'Within 48 hours, mention one thing they said']],
    notes: 'I am an introvert. I do not enjoy working a room.\nLinkedIn suits introverts: you can think before you speak.\nYou do not need to post every day. You need to show up regularly in small ways.' },

  { t: 'cards', m: 1.5, title: 'What students can post',
    cards: [['What you learned', 'One idea from a class or book this week'], ['A project', 'Including what went wrong'], ['An event', 'And one takeaway you will use'], ['A real question', 'Something you are curious about']],
    notes: 'You do not need to be an expert to post.\nLearning in public is a credible thing for a student to do.\nAvoid humble-bragging. Share what you learned, not how great it was.' },

  { t: 'steps', m: 1.5, title: 'How to write a post people read', tag: 'new',
    steps: [['Hook', 'One line that makes them stop'], ['Moment', 'A specific place, number, person'], ['Insight', 'What you honestly learned'], ['Question', 'Invite people in']],
    foot: 'In 2026 LinkedIn began cutting "comment to agree" bait; knowledge-oriented comments rose 11% (LinkedIn, 2026)',
    src: ['feed', 'q3'],
    notes: 'This is the structure I use for my own posts.\nThe feed now reads what a post is about, and LinkedIn is cutting engagement bait.\nSo the tricks do not work. Substance does.\nComments with real knowledge are growing. That is your opening as a student.' },

  { t: 'cards3', m: 1.5, title: 'Video: worth it, not required', tag: 'new',
    cards: [['60-second project explainer', 'Show what you built and why'], ['Event recap', 'Three takeaways, filmed on the spot'], ['What I learned', 'One idea, talking to camera']],
    foot: 'Video uploads up 36% year on year (TechCrunch, Feb 2025)',
    src: ['tc'],
    notes: 'Video is growing fast on LinkedIn.\nIf you are comfortable on camera, it helps you stand out.\nIf you are not, text and photos still work. Do not let video stop you from posting at all.' },

  { t: 'dark', m: 1.5, title: 'Consistency beats volume', hl: 'Consistency', tag: 'story',
    sub: 'In 2021 I joined a small LinkedIn creator circle that ran informal Coffee Talks. What lasted was the people, not the posts.',
    notes: 'The LinkedIn Gang: a small group of creators. We ran Coffee Talks, relaxed online conversations.\nWhat I learned: community beats the algorithm.\nThe people who showed up every week became people I still talk to.\nYou do not need thousands of followers. You need a few people who know your work.' },

  { t: 'checklist', m: 2, title: 'Five networking mistakes',
    items: ['Blank connection requests', 'Asking for a job in message one', 'Copy-paste messages to everyone', 'Disappearing after someone helps you', 'Only showing up when you need something'],
    notes: 'Each one feels efficient. Each one costs trust.\nThe last one is the most common: people only post when they are job hunting.\nRecruiters notice when a profile wakes up only in final semester.' },

  // ---------- Chapter 5 ----------
  { t: 'cards', m: 2, title: 'How recruiters search now', tag: 'new',
    cards: [['AI assistants', 'LinkedIn’s Hiring Assistant went global in 2025'], ['Skills first', 'Searches by skills, not only titles'], ['Filters', 'Location, school, open to work'], ['First impression', 'Photo, headline, About']],
    foot: 'LinkedIn, Sep 2025',
    src: ['ha'],
    notes: 'Recruiters now use AI agents that search and shortlist for them.\nThose tools read your headline, About, experience and skills.\nA clear, keyword-rich profile is read well by people and by AI.\nVague profiles get skipped by both.' },

  { t: 'steps', m: 4, title: 'Job search in plain language', tag: 'new',
    steps: [['Describe it', '"Entry-level fintech roles in Kuala Lumpur for a finance graduate"'], ['Set alerts', 'Get new roles before the crowd'], ['Open to Work', 'Recruiters only, or public'], ['Check the match', 'See how your profile fits the role']],
    foot: 'AI job search: 1.3M+ members a day (LinkedIn, Jan 2026) · #OpenToWork frame: 40% more recruiter InMails (LinkedIn, 2020)',
    src: ['edge', 'otw'],
    notes: 'Live demo if Wi-Fi allows: type a sentence instead of using filters.\nAI job search went global in English and four other languages in January 2026.\nJob Match shows how well you fit; it reads your profile, so a thin profile matches badly.\nOpen to Work: you can show it to recruiters only. The 40% figure is from 2020 and is a correlation.' },

  { t: 'cards', m: 2, title: 'Find companies before they hire',
    cards: [['Follow 20', 'Companies you would be proud to join'], ['Read their posts', 'What they launch, what they value'], ['Watch new joiners', 'Who they hired, from where'], ['Note their words', 'Reuse their keywords, honestly']],
    notes: 'Most students start with job ads. Start with companies instead.\nWhen a role opens, you will already know the team, the language and maybe a person.' },

  { t: 'steps', m: 2, title: 'Find the hiring manager',
    steps: [['Company page', 'Open the People tab'], ['Filter', 'Search a keyword: "product", "risk", "marketing"'], ['Alumni', 'Filter by your university'], ['Titles', 'Look for team lead and manager roles']],
    notes: 'Recruiters fill roles. Hiring managers decide.\nA short, specific message to the person who leads the team can be more useful than a tenth application.\nAlways be respectful of their time.' },

  { t: 'exercise', m: 8, n: 3, title: 'Your first outreach message', time: '8 min',
    steps: ['Pick one alumnus or professional you admire', 'Write a note under 300 characters', 'Swap with a neighbour and check it'],
    check: 'Is it specific? Is it short? Does it ask for something small?',
    notes: 'Eight minutes. This is the exercise that changes behaviour.\nChallenge: send it within 48 hours of today.\nAsk two volunteers to read theirs. Fix one live together.' },

  { t: 'steps', m: 2, title: 'Follow up without being pushy',
    steps: [['Day 0', 'Send your message'], ['Day 7', 'One gentle nudge, if no reply'], ['After a reply', 'Thank them, share one takeaway'], ['Months later', 'Send an update on what you did']],
    notes: 'Most people never follow up. The second message is often the one that gets a reply.\nThe update months later is the most powerful: it shows their advice mattered.\nThat is how a contact becomes a mentor.' },

  { t: 'checklist', m: 2, title: 'Common mistakes students make',
    items: ['No photo', '"Student at X" headline', 'Empty About section', 'Duties instead of results', 'Never engaging with anyone', 'Applying without ever connecting'],
    notes: 'Quick checklist. Ask them to tick which ones apply to them now.\nMost rooms have at least half the hands up on the first three.\nAll six can be fixed in a weekend.' },

  { t: 'scorecard', m: 4, title: 'What LinkedIn did, and did not do, for me', tag: 'story',
    left: { h: 'Not from LinkedIn', items: ['My first job: CIMB, from winning a competition', 'My thinking: classroom debates with my mentor, Dr Shelen Ho'] },
    right: { h: 'From LinkedIn', items: ['My Singapore role: one message to a recruiter, 2021', 'A community: Coffee Talks with fellow creators', 'Rooms like this one'] },
    head: 'LinkedIn did not get me hired. It got me into the conversation.',
    notes: 'Back to the question from slide 3.\nMy first job did not come from LinkedIn. It came from a competition.\nMy Singapore job did. One message.\nLinkedIn does not guarantee you a job. It gives you more chances to be found, to meet people and to show what you can do.\nThe skills still have to be real.' },

  { t: 'plan', m: 2, title: 'Your 30-day plan',
    weeks: [['Week 1', 'Photo, banner, headline, About'], ['Week 2', '3 experiences with results, 10+ skills'], ['Week 3', 'Connect with 15 alumni; comment 3 times'], ['Week 4', 'Post once; send 2 outreach messages; set job alerts']],
    notes: 'Take a photo of this slide.\nOne week at a time, about an hour a week.\nIn 30 days you will have a profile you are not embarrassed to share.' },

  { t: 'closing', m: 8, title: 'Start before you are ready', hl: 'before',
    sub: 'Questions?',
    who: 'Connect with me on LinkedIn: Edward Ng',
    notes: 'Close with the central idea: your first opportunity may come from something you did, someone you met, or something you shared before you graduated.\nOpen Q&A. Likely questions: how active do I need to be; what if I have no experience; should I pay for Premium.\nInvite them to connect with a personalised note, as practice.' },
];

module.exports = { SOURCES, CHAPTERS, SLIDES };
