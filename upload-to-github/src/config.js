/**
 * ✏️  PERSONALIZE EVERYTHING HERE
 * -------------------------------------------------------------
 * Every piece of personal text on the site lives in this file.
 * Replace each value marked [INSERT ...] before you deploy.
 */
export const config = {
  // Her name (used in the letter greeting). Leave '' to say "Hey you,".
  recipientName: 'Sol',

  // Your name (used to sign the letter and the invitation card).
  senderName: 'Quân',

  // Browser tab title and link-preview text.
  siteTitle: 'A little question for you ♡',

  // The letter inside the envelope. Each string is one paragraph
  // and appears line by line.
  letter: [
    "I've been meaning to tell you something, and I figured a plain text message just wouldn't do it justice.",
    'Every conversation with you somehow ends too soon, and I always leave wanting to hear what you were going to say next.',
    "So I made you this little corner of the internet, just to ask one small question…",
  ],

  // ----- The date itself ------------------------------------------------
  date: {
    // ISO date, YYYY-MM-DD
    day: '2026-12-26',
    // 24-hour time, HH:MM
    startTime: '18:00',
    // Small line shown under the time on the card. '' to hide.
    timeNote: "I'll pick you up ♡",
    // How long the calendar event lasts, in minutes.
    durationMinutes: 180,
    // IANA time zone of the date, e.g. 'America/New_York', 'Europe/London',
    // 'Asia/Ho_Chi_Minh'. Used so the calendar invite lands at the right hour.
    timeZone: 'Asia/Ho_Chi_Minh',

    location: 'A little surprise ✨',
    // Shown under the location. Replace once the venue is decided.
    locationNote: 'Ho Chi Minh City · details coming soon',
    // Optional street address for the calendar invite & maps link. '' to hide.
    address: '',
    dressCode: 'Black & white',
    // A short teaser line shown on the card.
    note: 'Good food, better company, and absolutely no pressure.',
    // Title of the calendar event.
    calendarTitle: 'Our date ♡',
  },

  // ----- Final screen ---------------------------------------------------
  finalMessage:
    "You just made my whole week. I can't wait to see you — I'll be the one smiling a little too much.",

  // Shown if she picks "maybe another time". Keep it kind.
  declineMessage:
    "That's completely okay — thank you for reading this far. No hard feelings, ever. ♡",

  // ----- Music ----------------------------------------------------------
  // Leave '' to use the built-in, gently generated music-box melody.
  // Or drop an mp3 you have the rights to into /public (e.g. /music.mp3)
  // and put its path here.
  musicSrc: '',
}
