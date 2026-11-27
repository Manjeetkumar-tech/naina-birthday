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
  fromName: 'Yours, always ♥',
  fromLocation: 'Japan',
  herLocation: 'India',

  /**
   * Privacy gate passcode in DDMMYYYY format (8 digits).
   * DEMO VALUE: '14022024' — replace with your actual first-met date!
   */
  firstMetDDMMYYYY: '14022024',
  passcodePrompt: 'When did we first meet?',
  passcodeHint: 'Enter the date in DDMMYYYY format (8 digits)',
  /** Demo hint shown only if demo passcode is still active; set to '' once updated. */
  demoNotice: 'Demo passcode: 14022024 (update in site/config.js)',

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
    /** Replace with './photos/cover.jpg' once you add her photo */
    polaroidImage: '../Naina/memory_1.jpeg',
    polaroidTheme: 'bunny',
    cta: 'this way next ♥',
  },

  letter: {
    greeting: 'My Naina,',
    paragraphs: [
      'I think you deserve something nice today for being an amazing person.',
      'Hope today reminds you of just how special you are — my safe place, my sunshine, and my favourite human.',
      'Even across all the miles between Japan and India, you deserve all the happiness, laughter, and beautiful moments in the world. Happy Birthday!',
    ],
    bottlePrompt: 'Pull the ribbon for a little secret',
    bottleSecret: 'I believe in you even when you don’t ♥',
    cta: "this one's for you ♥",
  },

  /**
   * Add your real photos in `site/photos/` (e.g. './photos/memory-1.jpg')
   * and set `image: './photos/memory-1.jpg'` on each item below.
   */
  memories: [
    {
      title: 'My Favourite Person',
      caption: 'You make my days brighter just by being you',
      date: 'Memory #1',
      image: '../Naina/memory_1.jpeg',
      theme: 'sunshine',
    },
    {
      title: 'Our Cuppa Chai Moments',
      caption: 'Talking with you for hours is my favourite habit',
      date: 'Memory #2',
      image: '../Naina/memory_1.jpeg',
      theme: 'chai',
    },
    {
      title: 'Japan ✈ India',
      caption: 'Miles apart, yet you are always right here in my heart',
      date: 'Memory #3',
      image: '../Naina/memory_1.jpeg',
      theme: 'flight',
    },
    {
      title: 'You Complete Me',
      caption: 'So lucky to have you in my life, today and always',
      date: 'Memory #4',
      image: '../Naina/memory_1.jpeg',
      theme: 'puzzle',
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
    image: '../Naina/love_1.jpeg',
    },
    {
      id: 'constant',
      label: 'My constant',
      frontHint: 'Tap to flip',
      title: 'π You are my CONSTANT',
      note: 'No matter the timezone or distance, you are always my constant.',
      doodle: 'pi',
    image: '../Naina/love_2.jpeg',
    },
    {
      id: 'chai',
      label: 'Our talks',
      frontHint: 'Tap to flip',
      title: 'You are my Cuppa ~ Chai',
      note: 'Warm, comforting, and my favourite part of every single day.',
      doodle: 'chai',
    },
    {
      id: 'tissue',
      label: 'Always here',
      frontHint: 'Tap to flip',
      title: 'I am your tissue paper',
      note: 'I will always be here for you on rainy days and messy days.',
      doodle: 'tissue',
    },
    {
      id: 'sprout',
      label: 'Little reminder',
      frontHint: 'Tap to flip',
      title: 'I believe in you!',
      note: 'Drink water. Stop overthinking. You got this. Smile today!',
      doodle: 'sprout',
    },
    {
      id: 'puzzle',
      label: 'Us together',
      frontHint: 'Tap to flip',
      title: 'You complete me ♥',
      note: 'Amazing, special, strong, kind, precious, and completely worth it.',
      doodle: 'puzzle',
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
    envelopeText: 'Tap to unseal your final letter',
    greeting: 'Dear Naina ♥',
    body: [
      "I don't know if words or websites can ever truly show how much you mean to me, but I wanted you to have this little corner on the internet made just for you.",
      'Even though I am in Japan and you are in India right now, my heart celebrates you every single second.',
      'Happy Birthday, my favourite person. Always yours.',
    ],
    cta: 'see the finale ✨',
  },

  finale: {
    title: 'HAPPY BIRTHDAY, NAINA',
    subtitle: 'May this year be gentle, bright, and full of joy.',
    badge: 'Japan ✈ India • Made with ♥',
    replayCta: 'Replay from the start ↺',
  },
};
