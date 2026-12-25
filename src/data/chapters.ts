export type Chapter = {
  slug: string;
  title: string;
  part: string;
  opening: string;
  paragraphs: string[];
  reflection: string[];
  closing: string;
};

export const chapters: Chapter[] = [
  {
    slug: '01', title: 'The Day I Got Tired', part: 'PART I · THE REALISATION',
    opening: 'Sometimes the breaking point is not a dramatic moment. Sometimes it is an ordinary morning when you realise you cannot keep carrying yesterday into every tomorrow.',
    paragraphs: [
      'There is a particular kind of tiredness that sleep cannot fix. It comes from trying to be good at everything at once: building a career, learning new things, keeping relationships alive, making plans, answering messages, meeting expectations and somehow remaining cheerful through all of it. You can spend a whole day being productive and still go to bed feeling as if you have not moved an inch.',
      'Maybe you know the feeling of opening ten doors in your mind before you have finished walking through the first one. A new idea arrives while an old responsibility is waiting. You make a plan, then question it. You look at somebody else’s progress and quietly decide that yours is too slow. The world sees your activity; it does not always see the pressure underneath it.',
      'I have learned through our conversations that a person can be curious about many futures at once: a better career, a new skill, a creative project, a business idea, a healthier routine. There is something beautiful about wanting more from life. But wanting more should not mean treating the person living that life as an endless machine. Your ambition deserves energy, not your exhaustion.',
      'The uncomfortable truth is that some of the pressure we carry is real, and some of it is pressure we have added because we are afraid of falling behind. Responsibility asks us to show up. Fear asks us to prove ourselves every minute. They can sound alike, but they do not lead to the same life.',
      'You do not have to solve your entire future tonight. Choose the next honest step. Let one unfinished task remain unfinished while you eat, rest, breathe or speak to someone you trust. A pause is not proof that you are weak. It is how you make sure you can continue without losing yourself.'
    ],
    reflection: ['What am I doing because it matters to me, and what am I doing to prove my worth?', 'Which responsibility genuinely needs me today?', 'When did I last feel proud without comparing my progress?'],
    closing: 'You cannot spend your entire life trying to become enough for everyone else and expect to have enough left for yourself.'
  },
  {
    slug: '02', title: 'I Quit Chasing People', part: 'PART II · THE PEOPLE I QUIT FOR',
    opening: 'You should not have to turn your heart into a waiting room just to feel that somebody might choose you.',
    paragraphs: [
      'There is a quiet kind of chasing that nobody notices. It is checking whether someone has seen your message. It is rewriting a sentence so it sounds less needy. It is being the first to call, the first to apologise, the first to repair a silence you did not create. You tell yourself that you are only being caring. Sometimes you are. Sometimes you are frightened of what will happen if you stop making all the effort.',
      'A relationship can have difficult seasons. People get busy, misunderstand each other and sometimes fail to show up well. One late reply is not a verdict. One bad day is not a pattern. But when you repeatedly feel that you must earn basic consideration, it is worth asking what the relationship is asking you to become.',
      'Attention and affection are not the same thing. A notification can calm you for a moment without giving you the security you need. And potential is not the same as reality. Someone may have lovely qualities and still be unable, unwilling or unready to meet you with mutual effort right now.',
      'Before walking away, speak honestly where it is safe and appropriate. Say what you miss. Ask for what you need. Listen to the answer, including the answer given through repeated behaviour. Boundaries are not punishments; they are information about what you can and cannot continue carrying.',
      'You can care about someone and still stop chasing them. You can wish them well without keeping your life on hold. The goal is not to become cold. It is to let care include you too.'
    ],
    reflection: ['Is effort moving in both directions over time?', 'Have I clearly expressed what I need?', 'Am I staying because this relationship is healthy, or because I fear the ending?'],
    closing: 'You deserve a connection where you can put your phone down and still feel that you matter.'
  },
  {
    slug: '03', title: 'Why Am I Still Holding On?', part: 'PART II · THE PEOPLE I QUIT FOR',
    opening: 'Sometimes we hold on not because something is still good, but because remembering when it was good hurts less than accepting what it is now.',
    paragraphs: [
      'Letting go is rarely as simple as deciding that something is over. Your mind remembers the beginning, the promises, the version of a person or a dream that made you feel certain. It gathers the beautiful moments like evidence and asks you to ignore the days that have become difficult to survive.',
      'There is grief in releasing what you hoped something would become. You may not only be missing a person; you may be missing the future you quietly built around them. That future felt real to you. It deserves compassion, even if it never arrives.',
      'But nostalgia is not a reliable map. A memory can be precious without being a reason to return. Ask whether the present still contains respect, honesty, safety and mutual willingness to repair. Look at the pattern, not only the apology or the best afternoon.',
      'If a conversation can help, have it. If repair is possible and both people are willing to do the work, there may be something worth rebuilding. But you cannot rebuild a bridge alone while pretending the missing half is simply taking its time.',
      'You are allowed to mourn and move forward at the same time. You do not need to hate what you once loved in order to stop choosing what hurts you now.'
    ],
    reflection: ['What exactly am I holding on to: the present, the past or the possibility?', 'What has changed consistently, not just temporarily?', 'What would I advise someone I love if they described this situation?'],
    closing: 'You can honour what something meant to you without asking it to remain your home.'
  },
  {
    slug: '04', title: 'I Quit Begging to Be Understood', part: 'PART II · THE PEOPLE I QUIT FOR',
    opening: 'Being misunderstood hurts. Having to abandon your own truth just to be understood hurts more.',
    paragraphs: [
      'You explain what you meant. You explain what you did not mean. You add context, soften your words and replay the conversation afterwards, searching for the sentence that might finally make everything clear. Sometimes clarification helps. Sometimes the other person is listening with an open mind. And sometimes the conversation has become a courtroom where you are expected to defend your character forever.',
      'You are responsible for communicating honestly and taking accountability when you cause harm. You are not responsible for controlling every interpretation another person makes. Those are different responsibilities, and confusing them can keep you apologising for things you did not do.',
      'Try saying the truth simply. Ask what the other person heard. Listen for what you can learn. If you made a mistake, own it without excuses. If you did not, do not invent guilt just to end the discomfort. A healthy conversation leaves room for both people to be human.',
      'Not everyone will understand you. That does not automatically make them cruel, and it does not automatically make you right. But repeated conversations without curiosity or respect may be a sign to stop offering more and more of yourself to a closed door.',
      'Peace is not winning every argument. Sometimes it is knowing you have spoken with honesty and can let the rest belong to someone else.'
    ],
    reflection: ['Am I explaining to connect, or explaining to avoid rejection?', 'What part of this situation is genuinely mine to own?', 'Can I accept that someone may disagree with me and still know who I am?'],
    closing: 'You can be willing to understand others without making your own voice disappear.'
  },
  {
    slug: '05', title: 'I Quit Trying to Impress Everyone', part: 'PART III · THE BATTLES I QUIT FIGHTING',
    opening: 'A life built for applause can become very quiet when the audience goes home.',
    paragraphs: [
      'There is always somebody to impress: the person who seems more successful, the relative who asks what you earn, the colleague who appears to have everything figured out, the stranger whose life looks effortless through a screen. Without noticing, you begin choosing goals for how they will look from the outside.',
      'Wanting recognition is human. It feels good when effort is seen. The trouble begins when approval becomes the reason for every decision. You stop asking whether a path fits you and start asking whether it will make other people respect you.',
      'A title, salary, achievement or beautiful announcement can be meaningful. None of them can carry the whole weight of your self-worth. There will always be another milestone after the one you reach. If you only allow yourself to feel enough at the finish line, the finish line will keep moving.',
      'Choose a few people whose judgement you genuinely respect. Let their honest feedback matter. Let the opinions of everyone else become what they are: opinions. You do not need to turn every choice into a public presentation.',
      'The most satisfying progress is often quiet. It happens when you learn something difficult, keep a promise to yourself or make a decision that is right even when it is not impressive to anyone watching.'
    ],
    reflection: ['Would I still want this if nobody could see it?', 'Whose opinion has earned a place in my decisions?', 'What private progress am I overlooking?'],
    closing: 'Build a life you can live in, not just one that looks good from the outside.'
  },
  {
    slug: '06', title: 'I Quit Being Available to Everyone', part: 'PART III · THE BATTLES I QUIT FIGHTING',
    opening: 'Being a good person does not require being reachable every minute.',
    paragraphs: [
      'You reply while eating. You answer when you are tired. You say yes before checking whether you have the time. You become the person everyone can call, and slowly you become the person who cannot hear their own thoughts.',
      'Availability can look like kindness, but constant availability can become a quiet form of self-neglect. If people only experience you as useful, they may not notice how much it costs you to keep being useful. You may not notice either until resentment begins to replace generosity.',
      'A boundary does not need a dramatic speech. It can be a delayed reply, a clear no, a shorter commitment or a sentence like, “I want to help, but I cannot take this on today.” People who care about you may need time to adjust. Their disappointment does not automatically mean your boundary is wrong.',
      'Of course, responsibilities matter. Some promises need to be kept, and some people genuinely depend on you. The aim is not to disappear whenever life becomes inconvenient. It is to make commitments honestly instead of offering more than you can sustain.',
      'Leave some time in your day that does not belong to a notification. You are allowed to have a life that is not constantly interrupted by other people’s urgency.'
    ],
    reflection: ['Where do I say yes when I mean no?', 'Which commitments are mine to keep?', 'What small boundary would give me breathing room this week?'],
    closing: 'You can be kind without making yourself endlessly available.'
  },
  {
    slug: '07', title: 'I Quit Comparing My Life', part: 'PART III · THE BATTLES I QUIT FIGHTING',
    opening: 'You are comparing your unfinished chapter with somebody else’s carefully selected page.',
    paragraphs: [
      'Comparison is sneaky. It can enter through a photograph, a promotion announcement, a friend’s new business or a person who seems to have found their direction earlier than you. Suddenly your own progress looks smaller, even if you have worked hard for every inch of it.',
      'You rarely see the full cost behind another person’s visible success. You do not know their doubts, support system, private setbacks or compromises. And they do not know yours. Comparing two lives from the outside is not a fair measurement; it is an invitation to feel inadequate with incomplete information.',
      'There is another problem: comparison can make you abandon a path that was right for you simply because someone else is moving faster on a different one. Your timeline is not a race with a shared starting line.',
      'Use other people’s progress as information when it genuinely helps. Learn from their discipline, ask questions and celebrate them. Then return to your own next step. Inspiration expands what you believe is possible; comparison makes you resent where you are.',
      'You are not late simply because your life does not look like the life you imagined at a younger age. You are here. Start from here.'
    ],
    reflection: ['Whose timeline am I using to judge my own?', 'What progress would I notice if I stopped scrolling?', 'What is one meaningful next step in my actual life?'],
    closing: 'Your life is not behind. It is happening at the pace of a life that belongs to you.'
  },
  {
    slug: '08', title: 'I Quit Seeking Validation', part: 'PART III · THE BATTLES I QUIT FIGHTING',
    opening: 'It is exhausting to keep asking the world to confirm something you are allowed to begin believing about yourself.',
    paragraphs: [
      'Sometimes you share good news and keep checking who reacted. Sometimes you make a decision and wait for someone to tell you it was the right one. Sometimes a single person’s silence can make an entire day feel smaller. None of this makes you foolish. It makes you human, and it shows how much belonging matters to you.',
      'But validation is a fragile foundation. Praise feels wonderful, yet it cannot be the only evidence that you are doing well. If your confidence rises and falls entirely with other people’s responses, you hand them a remote control for your sense of self.',
      'Self-trust is not pretending you never need advice. Ask for feedback. Learn from people with experience. Let someone challenge your thinking. The difference is that you listen without surrendering the final responsibility for your choices.',
      'Try keeping a record of promises you have kept to yourself. Small ones count: finishing a task, having a difficult conversation, resting when you needed to, returning after a setback. Confidence often grows less from applause and more from repeated evidence that you can rely on yourself.',
      'You may still want to be seen. That is okay. Just do not make being seen the condition for believing your effort matters.'
    ],
    reflection: ['Whose approval am I waiting for?', 'What evidence of my own effort can I acknowledge today?', 'Can I ask for advice without asking someone else to live my life for me?'],
    closing: 'Let encouragement reach you, but do not make it the only place your worth can live.'
  },
  {
    slug: '09', title: 'I Quit Being My Own Enemy', part: 'PART IV · LEARNING TO LET GO',
    opening: 'You deserve to speak to yourself with the same patience you offer to someone you love.',
    paragraphs: [
      'You make one mistake and turn it into a description of your entire personality. You miss a deadline and call yourself lazy. You struggle with a decision and decide you are incapable. The event may be small; the punishment you give yourself can last for days.',
      'Accountability matters. If you hurt someone, repair what you can. If you avoid a responsibility, face it. If a habit is making your life harder, work on changing it. But shame is not the same as accountability. Shame says you are the problem. Accountability asks what happened and what you will do next.',
      'Think about how you would respond to a friend who was trying, learning and occasionally getting things wrong. You would probably offer perspective instead of cruelty. You would remind them that one difficult week is not their whole story. You are allowed to receive that same fairness.',
      'When the inner voice becomes harsh, make it specific. Replace “I ruin everything” with “I did not handle that conversation well, and I can try to repair it.” Replace “I am going nowhere” with “I feel stuck, so I need to choose one practical step.” Specific language leaves room for change.',
      'You do not need to become your biggest fan overnight. Begin by becoming someone who does not abandon you when you make a mistake.'
    ],
    reflection: ['What label do I use when I am disappointed in myself?', 'What would accountability look like without self-punishment?', 'What is one repair or next step I can take?'],
    closing: 'Do not turn a difficult chapter into a cruel definition of who you are.'
  },
  {
    slug: '10', title: 'I Quit Being Afraid of Starting Again', part: 'PART IV · LEARNING TO LET GO',
    opening: 'Starting again does not erase what you learned. It gives that learning somewhere new to go.',
    paragraphs: [
      'There is a particular embarrassment in beginning again. You thought you would be further along by now. You told people about the plan. You invested time, money or hope. Now you are standing at a new beginning and wondering whether it means you failed.',
      'Sometimes a restart is necessary because the plan changed. Sometimes you discovered that the path did not fit. Sometimes life interrupted you. And sometimes you made a mistake. These are not all the same story, and none of them makes you permanently incapable.',
      'You do not need to throw away every lesson to change direction. Keep the skills. Keep the relationships that supported you. Keep the parts of the dream that still feel honest. Release the version that only survives because you are afraid to admit it needs changing.',
      'Make the restart smaller than your fear. Take one class, send one application, write one page, make one call, build one prototype. You do not need a perfect announcement. You need a beginning you can repeat.',
      'There is courage in continuing, and there is courage in admitting that continuing in the same way is not working. Wisdom is learning which kind of courage the moment requires.'
    ],
    reflection: ['What have I learned that I can carry into a new attempt?', 'Am I continuing because I care, or because I fear looking inconsistent?', 'What is the smallest useful restart?'],
    closing: 'You are not starting from zero. You are starting with everything the last attempt taught you.'
  },
  {
    slug: '11', title: 'I Quit Carrying My Past', part: 'PART IV · LEARNING TO LET GO',
    opening: 'Your past can explain some of your reactions without being allowed to decide every future one.',
    paragraphs: [
      'Some memories return without asking. A sentence someone said, a choice you regret, a version of yourself you wish you could revisit. You may find yourself rehearsing what you should have done, as if enough replaying could change the ending.',
      'Reflection can help you understand a pattern. Rumination keeps you trapped inside it. The difference is whether the memory is helping you learn something useful or simply making you relive pain without a way forward.',
      'You cannot edit the moment that has passed. You can apologise where appropriate, make amends where possible and change what you do next time. If someone will not forgive you, you can still take responsibility. If someone hurt you, you can acknowledge the impact without letting the hurt become your only identity.',
      'Some things take time, and some experiences deserve support beyond a page in a book. You do not have to force forgiveness or pretend that something did not matter. Healing is not a deadline, and moving forward does not require calling the past acceptable.',
      'Let the past become a teacher rather than a permanent address. Take what it taught you. Leave what no longer needs to travel with you.'
    ],
    reflection: ['What lesson can I take without replaying the entire pain?', 'Is there an apology, repair or boundary still needed?', 'What would moving forward look like in one small action?'],
    closing: 'You can remember where you have been without living there.'
  },
  {
    slug: '12', title: 'I Quit Living Someone Else’s Dream', part: 'PART IV · LEARNING TO LET GO',
    opening: 'A life can look successful from the outside and still feel unfamiliar from the inside.',
    paragraphs: [
      'Expectations often arrive dressed as advice. Choose the safe option. Earn a certain amount. Follow the path that makes sense to everyone. Make decisions that are easy to explain at family gatherings. Some advice comes from love and experience. Some comes from fear. It is worth learning the difference.',
      'You may genuinely want stability, recognition or a particular career. There is nothing wrong with those goals. The question is whether they are yours, or whether you have accepted them because disappointing someone feels harder than disappointing yourself.',
      'You do not have to reject every expectation to become independent. Listen carefully. Understand the practical consequences of your choices. Consider the people affected by them. Then make a decision you are willing to take responsibility for.',
      'Sometimes your own dream is not perfectly clear yet. That is okay. Curiosity can be a starting point. Try things, learn what gives you energy and notice what you are doing only to maintain an image. Direction often becomes clearer through honest experiments, not endless pressure to have the final answer.',
      'The people who love you may not understand every choice immediately. Give them room to ask questions, and give yourself room to grow beyond the first plan anyone made for you.'
    ],
    reflection: ['Which goal feels meaningful even when nobody praises it?', 'Whose expectations am I afraid to disappoint?', 'What small experiment could help me learn what I want?'],
    closing: 'You are allowed to build a life that makes sense to the person who has to live it.'
  },
  {
    slug: '13', title: 'I Quit Waiting for the Perfect Time', part: 'PART IV · LEARNING TO LET GO',
    opening: 'The perfect time is a comforting idea. It lets us imagine a beginning without asking us to risk one.',
    paragraphs: [
      'You wait until you have more confidence, more money, more knowledge, more time or a clearer plan. Preparation is useful. But there is a point where preparation becomes a beautiful hiding place for fear.',
      'You will rarely feel completely ready. A new job, a difficult conversation, a creative project or a personal change will always contain something you cannot predict. Waiting for certainty can mean waiting until the opportunity has quietly passed.',
      'This does not mean acting recklessly. Some decisions need research, savings, advice or a safety plan. Courage is not ignoring reality. It is doing the preparation that matters and then taking a reasonable step before every doubt disappears.',
      'Make the first version small. Draft the message without sending it yet. Build a simple prototype. Apply for one role. Write the first page. Ask one honest question. A small action gives you information that thinking alone cannot provide.',
      'Momentum is not always dramatic. It is often a collection of ordinary starts made by someone who decided that imperfect progress was better than permanent postponement.'
    ],
    reflection: ['What am I waiting to feel before I begin?', 'What preparation is genuinely necessary?', 'What safe, small step can I take this week?'],
    closing: 'You do not need the perfect moment. You need a real one, and the courage to use it.'
  },
  {
    slug: '14', title: 'I Quit Trying to Control Everything', part: 'PART IV · LEARNING TO LET GO',
    opening: 'You can plan carefully and still meet a life that refuses to follow the plan.',
    paragraphs: [
      'When something matters, uncertainty can feel unbearable. You try to predict every response, prevent every misunderstanding and prepare for every possible ending. You call it being responsible. Sometimes it is. Sometimes it is anxiety asking for a guarantee that no person can give.',
      'You can control the honesty of your words, the effort you make, the boundaries you set and the choices you take next. You cannot control another person’s feelings, every outcome or the timing of every opportunity. Confusing those categories turns care into constant tension.',
      'Planning is useful when it helps you act. It becomes exhausting when it asks you to solve imaginary problems all day. When you notice yourself spiralling, return to the question: what is actually within my control in the next hour?',
      'There are moments when the best next step is a conversation. There are moments when it is patience. There are moments when it is accepting that you do not have enough information yet. You can be thoughtful without trying to force certainty out of an uncertain situation.',
      'Letting go of control is not giving up responsibility. It is choosing to spend your energy where it can make a difference.'
    ],
    reflection: ['What part of this situation is within my control?', 'What am I trying to guarantee that cannot be guaranteed?', 'What would a calm, responsible next step look like?'],
    closing: 'Do what is yours to do. Let the rest breathe.'
  },
  {
    slug: '15', title: 'I Quit Giving Up on Myself', part: 'PART V · THE ONE THING I NEVER QUIT',
    opening: 'There are things you may need to release. Your own future should not be one of them.',
    paragraphs: [
      'By now, the words “I quit” should feel different. This was never a book about walking away from every difficult thing. It was about learning to recognise the difference between a challenge that helps you grow and a pattern that slowly asks you to disappear.',
      'Do not quit on a dream simply because the first attempt was hard. Do not abandon a responsibility because it asks for patience. Do not leave a relationship without first considering whether honesty, repair and mutual effort can make it healthier. But do not call endless self-sacrifice loyalty. Do not call fear commitment. Do not call exhaustion proof of love.',
      'You will still have uncertain days. You will compare yourself sometimes. You may reach for a message that never comes or doubt a decision you made carefully. Growth is not a permanent state of confidence. It is the practice of returning to yourself with a little more honesty each time.',
      'If there is one thing I hope you carry from these pages, it is this: you are allowed to change your mind, ask for help, begin again and protect your peace. You are allowed to be a work in progress without treating yourself like a problem that must be fixed before you deserve kindness.',
      'Keep learning. Keep building. Keep loving people with care and boundaries. Keep making room for the person you are becoming. Let go of what breaks you, but do not let go of the possibility that your life can still become something meaningful.'
    ],
    reflection: ['What am I ready to stop carrying?', 'What is still worth my patience and effort?', 'What promise can I make to myself and keep this week?'],
    closing: 'Quit what is breaking you. Never quit on who you can become.'
  }
];