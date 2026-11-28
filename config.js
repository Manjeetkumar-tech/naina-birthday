/**
 * ============================================================================
 *  BIRTHDAY SURPRISE CONFIGURATION — EASY TO EDIT!
 * ============================================================================
 *  Edit anything in this file to customize Naina's birthday site:
 *   1. Change `firstMetDDMMYYYY` to your real date (8 digits, DDMMYYYY).
 *   2. Change `unlockDateIST` to Naina's birthday date (YYYY-MM-DD, 12:00 AM IST).
 *   3. Drop real photos into `site/photos/` and update the `image` paths below.
 *   4. Customize any message, memory caption, or card text!
 * ============================================================================
 */

export const BIRTHDAY_CONFIG = {
  herName: 'Naina',
  fromName: 'Love you ♥',
  fromLocation: 'Japan',
  herLocation: 'India',

  /** Birthday gate passcode in DDMMYYYY format (8 digits). */
  firstMetDDMMYYYY: '03032023',
  passcodePrompt: 'When did we first meet?',
  passcodeHint: 'Enter the date in DDMMYYYY format (8 digits)',

  /**
   * Countdown lock in India Standard Time (Asia/Kolkata, 12:00 AM IST).
   * Example: '2026-11-28' locks until 2026-11-28 00:00:00 IST.
   * To open immediately without waiting for midnight, set `enableCountdownLock: false`
   * (or append `?preview=unlock` to the URL when testing).
   */
  enableCountdownLock: false,
  unlockDateIST: '2026-11-28',
  unlockTimeIST: '00:00:00',

  cover: {
    title: 'Happy Birthday, Naina',
    subtitle: 'here is a little something made by hand',
    polaroidCaption: 'my favourite person ♥',
    polaroidImage: './site/photos/fav_person.jpeg',
    polaroidTheme: 'bunny',
    cta: 'this way next ♥',
  },

  letter: {
    greeting: 'Hey Naina ♥',
    paragraphs: [
      'Happy birthday! I wish I could be there with you today, so I made you this little surprise from Japan.',
      'I hope you eat something really good, laugh a lot, and get a little spoiled.',
      'Okay, keep going. I’ve got more for you. ♥',
    ],
    bottlePrompt: 'Pull the ribbon for a little secret',
    bottleSecret: 'In case you need to hear it today, I’m proud of you. ♥',
    cta: "this one's for you ♥",
  },

  memories: [
    {
      title: 'My Favourite Person',
      caption: 'You make my days brighter just by being you',
      date: 'Memory #1',
      image: './site/photos/memory_1.jpeg',
      theme: 'sunshine',
    },
    {
      title: 'Our Cuppa Chai Moments',
      caption: 'Talking with you for hours is my favourite habit',
      date: 'Memory #2',
      image: './site/photos/memory_2.jpeg',
      theme: 'chai',
    },
    {
      title: 'Japan ✈ India',
      caption: 'Miles apart, yet you are always right here in my heart',
      date: 'Memory #3',
      image: './site/photos/memory_3.jpeg',
      theme: 'flight',
    },
    {
      title: 'You Complete Me',
      caption: 'So lucky to have you in my life, today and always',
      date: 'Memory #4',
      image: './site/photos/extra.jpeg',
      theme: 'puzzle',
    },
    {
      title: 'One More Memory',
      caption: 'One more little moment ♥',
      date: 'Memory #5',
      image: './site/photos/memory_4.jpeg',
      sticker: 'I <3 U',
    },
  ],

  /**
   * Inspired by the handmade doodle cards & mini-booklet in your reference videos.
   */
  loveCards: [
    {
      id: 'sunshine',
      label: 'Your smile',
      frontHint: 'Tap to flip',
      title: 'You are my Sunshine',
      note: 'You make my days brighter and my bad days softer.',
      doodle: 'sunshine',
      image: './site/photos/love_1.jpeg',
    },
    {
      id: 'constant',
      label: 'My constant',
      frontHint: 'Tap to flip',
      title: 'π You are my CONSTANT',
      note: 'No matter the timezone or distance, you are always my constant.',
      doodle: 'pi',
      image: './site/photos/love_2.jpeg',
    },
    {
      id: 'chai',
      label: 'Our talks',
      frontHint: 'Tap to flip',
      title: 'You are my Cuppa ~ Chai',
      note: 'Warm, comforting, and my favourite part of every single day.',
      doodle: 'chai',
      image: './site/photos/love_3.jpeg',
    },
    {
      id: 'tissue',
      label: 'Always here',
      frontHint: 'Tap to flip',
      title: 'I am your tissue paper',
      note: 'I will always be here for you on rainy days and messy days.',
      doodle: 'tissue',
      image: './site/photos/love_4.jpeg',
    },
    {
      id: 'sprout',
      label: 'Little reminder',
      frontHint: 'Tap to flip',
      title: 'I believe in you!',
      note: 'Drink water. Stop overthinking. You got this. Smile today!',
      doodle: 'sprout',
      image: './site/photos/love_5.jpeg',
    },
    {
      id: 'puzzle',
      label: 'Us together',
      frontHint: 'Tap to flip',
      title: 'You complete me ♥',
      note: 'Amazing, special, strong, kind, precious, and completely worth it.',
      doodle: 'puzzle',
      image: './site/photos/love_6.jpeg',
    },
  ],

  questions: [
    {
      prompt: 'Does food taste better when we eat together?',
      icon: '🍜',
      noReplies: [
        'Ohh, okay. The fries would like a second opinion. Try Yes. 🍟',
        'What if I promise you the last bite? I’m making a serious offer here.',
        'I asked the menu. It ships us.',
        'Fine, you pick the food and I’ll bring my very best dinner-date face. 🥺',
        'Even instant noodles feel like a date with you. The bowl agrees with me.',
        'I’ll let you steal my fries and call it sharing. That’s love.',
      ],
      extraNoReplies: [
        'No number {count} has been sent to the kitchen. The chef still recommends dinner with you.',
        'Attempt {count}. I’ve added another fry to your side of the plate as a peace offering. 🍟',
        'Round {count} of dinner negotiations. My final offer is you, me, and whatever you’re craving.',
      ],
      yesReply: 'It’s a date. You pick the food, and the last bite is yours. ♥',
    },
    {
      prompt: 'Can I steal a birthday hug when I see you?',
      icon: '🐰',
      noReplies: [
        'Okay, okay. I’ll settle for one extremely long hug. Tap Yes to book it.',
        'Japan to India is a long way to travel for a handshake, Naina.',
        'What if I label it “very important birthday business”?',
        'My arms have been rehearsing for this. I told them to play it cool.',
        'One hug from you and I’ll probably forget what I was going to say anyway.',
        'The bunny has volunteered for a practice hug. It still thinks yours would be better. 🐰',
      ],
      extraNoReplies: [
        'No number {count}. My arms have gone back to rehearsal. They’re taking this very seriously.',
        'Attempt {count}. I’ve added another little heart to your imaginary hug voucher. ♥',
        'Round {count}. The bunny is quietly rooting for me from the sidelines.',
      ],
      yesReply: 'One very long hug reserved for the next time I see you. ♥',
    },
    {
      prompt: 'Will you save me a bite of birthday cake?',
      icon: '🎂',
      noReplies: [
        'Ohh, okay. I’ll just smell the cake from Japan. One tiny bite? 🥺',
        'I have remeasured. The bite is now the size of a crumb. Please tap Yes.',
        'Can I at least be in the cake’s family photo?',
        'I promise to tell the cake it was lucky to be chosen by you.',
        'Fine, I’ll bring my own spoon and stand here looking adorable. Any luck?',
        'Save me the crumb that looks most like a heart. I’ll know you thought of me. ♥',
      ],
      extraNoReplies: [
        'No number {count}. My spoon is still dressed up for the occasion. 🥄',
        'Attempt {count}. I’ve downgraded my request to one very photogenic crumb.',
        'Round {count}. I’ve baked you a tiny imaginary cake to sweeten the deal. 🎂',
      ],
      yesReply: 'Deal. You get the biggest slice. I’ll take my crumb. 🎂',
    },
  ],

  cake: {
    heading: 'Blow out the candles',
    subtext: 'Tap each candle flame to make it disappear',
    doneTitle: 'You did it!',
    doneSubtext: 'Every candle out — your wish is waiting ✨',
    cta: 'make a wish ♥',
  },

  wish: {
    heading: 'Make a wish, Naina',
    subtext: 'Close your eyes for a second. Think of something beautiful.',
    cta: 'Send my wish ✨',
    formingText: 'Your wish is forming…',
    sentHeading: 'Wish sent to the universe',
    sentSubtext: 'May every quiet prayer of yours find its way to you.',
    nextCta: 'one tiny game ♥',
  },

  challenge: {
    heading: 'One tiny challenge',
    subtext: 'Pop 5 floating hearts to unlock the last letter',
    targetCount: 5,
    completeText: 'All 5 hearts caught! Opening your final note…',
  },

  finalLetter: {
    heading: 'One last thing…',
    envelopeText: 'Tap to open',
    greeting: 'Hey, birthday girl ♥',
    body: [
      'You made it! I hope this made you smile.',
      'I miss you. I wish I could hold your hand right now. Next time I see you, dinner’s on me. You pick the food.',
      'Happy birthday, Naina. I love you. ♥',
    ],
    cta: 'see the finale ✨',
  },

  finale: {
    title: 'HAPPY BIRTHDAY, NAINA',
    subtitle: 'May this year be gentle, bright, and full of joy.',
    finaleImage: './site/photos/finale-hands.png',
    finaleImageAlt: 'Two hands clasped together',
    badge: 'Japan ✈ India • Made with ♥',
    replayCta: 'Replay from the start ↺',
  },
};
