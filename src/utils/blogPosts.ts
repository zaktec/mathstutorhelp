export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  updatedDate?: string;
  sources?: { text: string; href: string }[];
  image?: string;
  imageAlt?: string;
  excerpt: string;
  category: string;
  tags: string[];
  content: BlogSection[];
}

export const BLOG_POSTS_PER_PAGE = 6;

export const blogPosts: BlogPost[] = [
  {
    slug: 'foundation-or-higher-gcse-maths',
    title: 'Foundation or Higher GCSE Maths: Which Tier?',
    date: '2026-10-21',
    excerpt:
      'Understand the difference between GCSE Maths tiers, what to ask your child’s school and how to choose matching revision support.',
    category: 'Maths Advice',
    tags: ['GCSE Maths', 'Parents'],
    sources: [
      {
        text: 'AQA GCSE Maths: tiers and available grades',
        href: 'https://www.aqa.org.uk/subjects/mathematics/gcse/mathematics-8300/specification/specification-at-a-glance',
      },
    ],
    content: [
      {
        heading: 'Start with the tier studied at school',
        paragraphs: [
          'Before choosing revision materials or tuition, ask your child’s teacher which GCSE Maths tier they are studying and which exam board they use. A tuition group’s target grades do not determine the school’s exam entry.',
          'Foundation assesses grades 1–5. Higher assesses grades 4–9. These ranges overlap, so aiming for a grade 4 or 5 does not, by itself, tell you which tier is appropriate. The AQA specification linked below confirms these grade ranges.',
        ],
      },
      {
        heading: 'Look at more than one test result',
        paragraphs: [
          'Discuss recent classwork, mock papers and the teacher’s assessment of secure topics. Ask which skills need improvement and how your child responds to unfamiliar questions.',
          'A disappointing test is a reason to investigate the gaps. It should not lead to an immediate decision about changing tier without speaking to the school.',
        ],
      },
      {
        heading: 'Match practice to the learner',
        paragraphs: [
          'Use materials for the correct tier and exam board. Start with a manageable topic, check the method, then try a question independently before moving to a mixed set.',
          'Students who need stronger foundations can practise fractions, percentages, ratio and equations before tackling more demanding combinations of skills.',
        ],
      },
      {
        heading: 'Choose a group that matches school teaching',
        paragraphs: [
          'MathsTutorHelp’s Foundation programme targets grades 3–5; the Higher programme focuses on grades 6–9. These are the tuition groups’ aims, rather than the full ranges of grades available on each exam tier.',
          'If you are unsure which group suits your child, send their year group, school tier, current grade and target grade. Mr Sheraz can discuss suitable support while the school confirms the exam entry.',
        ],
      },
    ],
  },
  {
    slug: 'disappointing-gcse-maths-mock-result',
    title: 'What to Do After a Disappointing GCSE Maths Mock',
    date: '2026-10-21',
    excerpt:
      'Turn a mock result into a manageable revision plan by reviewing errors, choosing specific topics and checking progress.',
    category: 'Maths Advice',
    tags: ['GCSE Maths', 'Revision', 'Parents'],
    content: [
      {
        heading: 'Begin with the paper, rather than the grade',
        paragraphs: [
          'Give your child time to talk about the result before planning more work. Ask which questions felt difficult and whether timing, unfamiliar wording or missing methods caused problems.',
          'Keep the marked paper and teacher feedback. A grade summarises the outcome; the worked answers give you a more useful starting point for revision.',
        ],
      },
      {
        heading: 'Sort mistakes into useful groups',
        paragraphs: [
          'For each lost-mark question, note whether the problem was an unknown method, an arithmetic error, misreading the question or running out of time. Ask the teacher about any marking you do not understand.',
          'For example, a percentage question might reveal that the student understands the method but enters the wrong numbers into a calculator. That calls for a different practice task from learning percentages for the first time.',
        ],
      },
      {
        heading: 'Choose a small first-week plan',
        paragraphs: [
          'Select two topics from the error list. For each one, review a worked example, complete a few similar questions without looking at the solution, and correct mistakes afterwards.',
          'Finish the week with a short mixed set that includes both topics. Keep a note of what your child can now do independently and what still needs explanation.',
        ],
      },
      {
        heading: 'Review with the school and ask for help where needed',
        paragraphs: [
          'Share the topic list with the teacher and ask whether it matches their priorities. Keep using the correct exam board and tier materials; discuss any tier concerns with the school.',
          'If your child repeatedly gets stuck at the same step, targeted tuition can help explain the method and guide practice. A weekly group can provide routine, while one-to-one support can focus more closely on individual gaps. Neither is a promise of a particular grade.',
        ],
      },
    ],
  },
  {
    slug: 'how-parents-can-support-maths-revision',
    title: 'How Parents Can Support Maths Revision',
    date: '2026-10-21',
    excerpt:
      'Practical ways to help your child organise revision, discuss mistakes and ask for support without needing to teach every method yourself.',
    category: 'Maths Advice',
    tags: ['Parents', 'Revision'],
    content: [
      {
        heading: 'Agree a routine your child can maintain',
        paragraphs: [
          'Choose a few realistic practice slots together. Set a specific task for each session, such as fraction questions followed by marking, rather than a vague instruction to revise maths.',
          'Keep the first plan manageable around school homework and other commitments. Review what was completed before adding more tasks.',
        ],
      },
      {
        heading: 'Help with organisation, even if the maths feels unfamiliar',
        paragraphs: [
          'Ask your child to keep their topic list, school notes, calculator and corrected questions together. Check that any GCSE resources match their exam board and tier.',
          'You do not need to replace the teacher. Useful questions include: Which example can you use? What have you tried? Which step would you like help explaining?',
        ],
      },
      {
        heading: 'Make mistakes part of the conversation',
        paragraphs: [
          'Ask your child to show one corrected question and explain what changed. Focus on the method they are learning instead of comparing their progress with someone else’s.',
          'If neither of you can explain a step, write down the question for the teacher or tutor. Guessing at a different method can make the next practice session more confusing.',
        ],
      },
      {
        heading: 'Keep support connected',
        paragraphs: [
          'Use school feedback to choose practice priorities. If your child has a tutor, share the topics causing difficulty so lesson time and home practice work towards the same goals.',
          'MathsTutorHelp learners have their own portal login, and parents can also access the portal. Ask Mr Sheraz about available materials and how best to support the practice set between lessons.',
        ],
      },
    ],
  },
  {
    slug: '5-expert-tips-for-maths-revision',
    updatedDate: '2026-10-21',
    title: 'How to Revise for GCSE Maths at Home',
    date: '2024-06-06',
    image: '/images/blog/5-expert-tips-for-maths-revision.jpg',
    imageAlt: 'Maths revision advice banner for GCSE students',
    excerpt: 'Simple, practical revision advice for students preparing for GCSE Maths exams, mocks or topic tests.',
    category: 'Maths Advice',
    tags: ['GCSE Maths', 'Revision'],
    content: [
      {
        heading: 'Start with the topics that lose the most marks',
        paragraphs: [
          'Good maths revision is not just about doing more questions. It is about finding the topics that are costing marks and practising them in a focused way.',
          'Students should look through recent tests, homework and mock papers to spot patterns. If algebra, ratio, fractions or graphs keep causing problems, those topics should move to the top of the revision list.',
        ],
      },
      {
        heading: 'Use short, regular practice',
        paragraphs: [
          'Long revision sessions can feel productive, but shorter sessions are often easier to keep consistent. Twenty to thirty minutes of focused practice can be more useful than several hours of distracted work.',
          'A simple weekly routine helps students build confidence without leaving everything until the final weeks before an exam.',
        ],
      },
      {
        heading: 'Practise exam-style questions',
        paragraphs: [
          'Once a method has been learned, students should practise questions that look like real exam questions. This helps them understand wording, marks, working-out and common traps.',
          'For GCSE Maths, students should practise both calculator and non-calculator questions so they know which methods to use under exam conditions.',
        ],
      },
      {
        heading: 'Write down working clearly',
        paragraphs: [
          'Many marks in maths come from method, not just the final answer. Students should get used to writing each step clearly, especially for multi-step questions.',
          'Clear working also makes it easier to find mistakes and correct them.',
        ],
      },
      {
        heading: 'Review mistakes calmly',
        paragraphs: [
          'Mistakes are useful when students review them properly. Instead of just marking an answer wrong, students should ask what went wrong: method, arithmetic, question wording or exam timing.',
          'That reflection turns revision into progress.',
        ],
      },
    ],
  },
  {
    slug: 'finding-a-maths-tutor-in-manchester',
    title: 'Finding a Maths Tutor in Manchester',
    date: '2024-06-06',
    image: '/images/blog/finding-a-maths-tutor-in-manchester.jpg',
    imageAlt: 'Finding a maths tutor in Manchester banner',
    excerpt: 'What parents should look for when choosing maths tuition in Manchester, online or in person.',
    category: 'Maths Advice',
    tags: ['Maths Tuition', 'Manchester'],
    content: [
      {
        heading: 'Choose the right type of support',
        paragraphs: [
          'Some students need one-to-one tuition, while others do well in a small group. The best choice depends on confidence, current level, timetable and exam goals.',
          'One-to-one tuition is useful for targeted gaps. Small group classes can work well for routine, exam practice and affordable weekly support.',
        ],
      },
      {
        heading: 'Look for clear teaching experience',
        paragraphs: [
          'A good tutor should be able to explain methods in simple steps and adapt when a student does not understand something the first time.',
          'For exam years, it also helps if the tutor understands GCSE-style questions, mark schemes and common mistakes.',
        ],
      },
      {
        heading: 'Ask about DBS and professionalism',
        paragraphs: [
          'Parents should feel confident that tuition is professional and responsible. A DBS-checked tutor and clear communication help build that trust.',
          'It is also sensible to ask how progress is reviewed and how parents can raise questions.',
        ],
      },
      {
        heading: 'Consider location and routine',
        paragraphs: [
          'For Manchester families, travel time matters. Local tuition in areas such as Levenshulme, Longsight, Burnage, Didsbury and Stockport can be convenient.',
          'Online tuition is also a strong option for students who prefer learning from home or need more flexible scheduling.',
        ],
      },
    ],
  },
  {
    slug: 'new-gcse-maths-curriculum-changes',
    updatedDate: '2026-10-21',
    title: 'GCSE Maths Skills: Problem Solving and Clear Working',
    date: '2024-06-05',
    image: '/images/blog/new-gcse-maths-curriculum-changes.jpg',
    imageAlt: 'GCSE Maths curriculum changes banner',
    excerpt: 'A guide to practising problem solving, securing core methods and showing working clearly in GCSE Maths.',
    category: 'Maths Advice',
    tags: ['GCSE Maths', 'Exams'],
    content: [
      {
        heading: 'Practise choosing a method',
        paragraphs: [
          'GCSE Maths practice should include applying methods as well as remembering them. Students are often asked to choose the right approach from a less familiar question.',
          'This is why regular exam-style practice is so important.',
        ],
      },
      {
        heading: 'Students need strong foundations',
        paragraphs: [
          'Core topics such as fractions, ratio, percentages, algebra and geometry appear across many different questions.',
          'If these foundations are weak, harder exam questions can feel much more confusing.',
        ],
      },
      {
        heading: 'Working-out matters',
        paragraphs: [
          'Students should practise showing clear method steps. Even when the final answer is wrong, method marks can still make a difference.',
          'This is especially important for Foundation students aiming for grades 4-5 and Higher students aiming for grades 6-9.',
        ],
      },
      {
        heading: 'Exam board support helps',
        paragraphs: [
          'Edexcel, AQA and OCR all assess the same broad GCSE Maths skills, but question style can vary. Students benefit from practice that matches their exam board where possible.',
        ],
      },
    ],
  },
  {
    slug: 'the-benefits-of-online-maths-tutoring',
    title: 'The Benefits of Online Maths Tutoring',
    date: '2019-08-12',
    image: '/images/blog/the-benefits-of-online-maths-tutoring.jpg',
    imageAlt: 'Online maths tutoring benefits banner',
    excerpt: 'Why online maths tuition can work well for students who need flexible, structured and focused support.',
    category: 'Maths Advice',
    tags: ['Online Tuition', 'Maths Tuition'],
    content: [
      {
        heading: 'Online tuition can be flexible',
        paragraphs: [
          'Online maths tuition allows students to learn from home without travel. This can make it easier to fit regular lessons around school, homework and family commitments.',
          'For many students, the comfort of learning at home also helps reduce stress.',
        ],
      },
      {
        heading: 'Lessons can still be interactive',
        paragraphs: [
          'Good online tuition is not just a video call. Students can use shared screens, digital whiteboards, worksheets and exam-style questions.',
          'The tutor can explain methods step by step and check understanding throughout the lesson.',
        ],
      },
      {
        heading: 'Resources are easy to share',
        paragraphs: [
          'Worksheets, past paper questions and follow-up tasks can be shared quickly after a lesson. This helps students keep practising between sessions.',
        ],
      },
      {
        heading: 'It suits many levels',
        paragraphs: [
          'Online tuition can support KS3, GCSE, IGCSE, Functional Skills and A-Level students. The key is matching the lesson to the student’s level and confidence.',
        ],
      },
    ],
  },
  {
    slug: '5-ways-to-improve-your-gcse-maths-grade',
    title: '5 Ways to Improve Your GCSE Maths Grade',
    date: '2019-08-12',
    image: '/images/blog/5-ways-to-improve-your-gcse-maths-grade.jpg',
    imageAlt: 'Five ways to improve your GCSE Maths grade banner',
    excerpt: 'Five practical ways GCSE students can improve confidence, accuracy and exam performance in maths.',
    category: 'Maths Advice',
    tags: ['GCSE Maths', 'Revision'],
    content: [
      {
        heading: '1. Learn the high-value topics',
        paragraphs: [
          'Some topics appear again and again in GCSE Maths. Number, algebra, ratio, percentages, graphs and geometry are worth revisiting regularly.',
          'Students should aim to secure these areas before moving to harder problem-solving questions.',
        ],
      },
      {
        heading: '2. Practise little and often',
        paragraphs: [
          'Consistent practice builds fluency. A small amount of maths several times a week is usually better than last-minute cramming.',
        ],
      },
      {
        heading: '3. Use past paper questions',
        paragraphs: [
          'Past paper questions help students understand how topics are tested. They also show students how much working-out is expected.',
        ],
      },
      {
        heading: '4. Correct mistakes properly',
        paragraphs: [
          'Improvement comes from understanding errors. Students should rewrite corrected solutions and note the method they should use next time.',
        ],
      },
      {
        heading: '5. Get support early',
        paragraphs: [
          'Waiting until the final weeks before GCSE exams can make revision feel overwhelming. Early support gives students time to build confidence and improve steadily.',
        ],
      },
    ],
  },
];

export const getBlogPost = (slug: string) => blogPosts.find((post) => post.slug === slug);

export const getBlogTags = () => [...new Set(blogPosts.flatMap((post) => post.tags))].sort();

export const getRelatedPosts = (post: BlogPost, limit = 3) =>
  blogPosts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      post: candidate,
      sharedTags: candidate.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.sharedTags - a.sharedTags || Date.parse(b.post.date) - Date.parse(a.post.date))
    .slice(0, limit)
    .map(({ post: relatedPost }) => relatedPost);
