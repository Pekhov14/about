export type FaqItem = {
  question: string
  answer: string
}

export type FaqCategory = {
  category: string
  questions: FaqItem[]
}

export const faqCategories: FaqCategory[] = [
  {
    category: 'Interview Process',
    questions: [
      {
        question: 'What is your preferred process for scheduling an interview?',
        answer: 'A calendar invite with a meeting link works best. Please include the link in the invite description or email body.',
      },
    ],
  },
  {
    category: 'Work Preferences',
    questions: [
      {
        question: 'What work format works best for you right now?',
        answer: "Remote only for now. I'm UTC+2 and can overlap with European hours.",
      },
      {
        question: 'What is your stance on overtime work?',
        answer: "Short-term crunch is fine for a release or incident. I don't plan around constant overtime.",
      },
      {
        question: 'What do you value in a company beyond salary?',
        answer: 'I care most about the stack, clear requirements and normal code review. Predictable hours matter more to me than abstract perks.',
      },
      {
        question: 'What is your time zone and working hours overlap?',
        answer: "UTC+2. I can shift my day for meetings with EU teams; we can settle the exact overlap on the first call.",
      },
      {
        question: 'What are your salary/rate expectations?',
        answer: "I'd rather discuss numbers after I know the role, stack and scope.",
      },
    ],
  },
  {
    category: 'Technical Skills',
    questions: [
      {
        question: 'What is your policy on technical assignments?',
        answer: 'Fine with a small, time-boxed task and a written spec. I skip tasks that look like free development for a real product.',
      },
      {
        question: 'What areas of development interest you most right now?',
        answer: "Backend: APIs, integrations, data flows and admin tools. PHP/Symfony is my main stack; I'm also trying Go and Rust in small projects.",
      },
      {
        question: 'Are there any technologies you prefer to avoid?',
        answer: 'I focus on backend development and prefer to avoid extensive HTML/CSS work or web scraping projects.',
      },
      {
        question: 'What is your development environment?',
        answer: 'macOS, Apple M1, 16 GB RAM. Enough for Symfony, Docker, a local database and the browser at the same time.',
      },
    ],
  },
  {
    category: 'Growth & Learning',
    questions: [
      {
        question: 'What are your learning goals and career direction?',
        answer: "I'm deepening my backend skills and exploring Go and Rust through small personal projects. I'm most interested in practical integrations and business problems, not learning a language for its own sake.",
      },
      {
        question: 'How do you continuously improve your skills?',
        answer: 'Mostly by building small things and reading docs/source. I use YouTube, DataCamp and Coursera when I need structured material.',
      },
    ],
  },
  {
    category: 'Team & Culture',
    questions: [
      {
        question: 'What team environment brings out your best work?',
        answer: 'Clear tasks, code review, and the ability to ask a question without a ceremony. I need a normal engineering process, not a special culture.',
      },
      {
        question: 'What work behaviors do you find challenging?',
        answer: 'Politics and religion at work, and vague tasks with no owner or acceptance criteria.',
      },
    ],
  },
  {
    category: 'Personal',
    questions: [
      {
        question: 'What would you consider your weaknesses?',
        answer: "I sometimes over-polish a solution. I've started defining scope and validating the approach before going deep.",
      },
      {
        question: 'What is your English proficiency level?',
        answer: "I read docs and write chat messages in English without issues. I can run a daily — done / doing / next — and discuss technical topics. Long spontaneous conversations are still harder for me.",
      },
    ],
  },
  {
    category: 'Background',
    questions: [
      {
        question: 'How did you start your programming journey?',
        answer: "It started in school when a teacher asked me to build a website for a competition. The first attempt wasn't easy, but HTML and CSS got me hooked.\n\nThe next year I won second place regionally. My teacher suggested PHP and JavaScript, and at university I mostly focused on PHP.",
      },
      {
        question: 'What is your educational background?',
        answer: "National Aerospace University - 'Kharkiv Aviation Institute', Telecommunications and Radio Engineering, 2017-2021.",
      },
    ],
  },
]
