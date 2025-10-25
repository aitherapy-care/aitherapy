// import crypto from 'crypto';

export function getTimeAgo(
  pastTimestamp: number,
  currentTimestamp: number = Date.now(),
): string {
  const secondsAgo = Math.floor((currentTimestamp - pastTimestamp) / 1000);

  if (secondsAgo < 0) {
    return 'in the future';
  }

  // Less than 1 minute
  if (secondsAgo < 60) {
    if (secondsAgo < 10) return 'just now';
    if (secondsAgo < 30) return 'a few seconds ago';
    return 'less than a minute ago';
  }

  const minutesAgo = Math.floor(secondsAgo / 60);

  // Less than 1 hour
  if (minutesAgo < 60) {
    if (minutesAgo === 1) return 'a minute ago';
    if (minutesAgo < 5) return 'a few minutes ago';
    if (minutesAgo < 15) return 'several minutes ago';
    if (minutesAgo < 30) return 'about half an hour ago';
    return 'about an hour ago';
  }

  const hoursAgo = Math.floor(minutesAgo / 60);
  const pastDate = new Date(pastTimestamp);
  const currentDate = new Date(currentTimestamp);

  // Same day - use time-of-day references
  if (pastDate.toDateString() === currentDate.toDateString()) {
    const currentHour = currentDate.getHours();
    const pastHour = pastDate.getHours();

    if (hoursAgo === 1) return 'an hour ago';
    if (hoursAgo < 4) return 'a few hours ago';

    // Time of day references
    if (pastHour < 12 && currentHour >= 12) return 'this morning';
    if (pastHour < 17 && currentHour >= 17) return 'this afternoon';
    if (pastHour < 20 && currentHour >= 20) return 'this evening';

    return `${hoursAgo} hours ago`;
  }

  const daysAgo = Math.floor(hoursAgo / 24);

  // Yesterday
  const yesterday = new Date(currentTimestamp - 24 * 60 * 60 * 1000);
  if (pastDate.toDateString() === yesterday.toDateString()) {
    const pastHour = pastDate.getHours();
    if (pastHour < 12) return 'yesterday morning';
    if (pastHour < 17) return 'yesterday afternoon';
    if (pastHour < 20) return 'yesterday evening';
    return 'yesterday';
  }

  // Less than a week
  if (daysAgo < 7) {
    if (daysAgo === 2) return 'a couple days ago';
    if (daysAgo < 4) return 'a few days ago';
    return 'about a week ago';
  }

  const weeksAgo = Math.floor(daysAgo / 7);

  // Less than a month
  if (weeksAgo < 4) {
    if (weeksAgo === 1) return 'a week ago';
    if (weeksAgo === 2) return 'a couple weeks ago';
    return 'a few weeks ago';
  }

  const monthsAgo = Math.floor(daysAgo / 30);

  // Less than a year
  if (monthsAgo < 12) {
    if (monthsAgo === 1) return 'a month ago';
    if (monthsAgo === 2) return 'a couple months ago';
    if (monthsAgo < 6) return 'a few months ago';
    return 'several months ago';
  }

  const yearsAgo = Math.floor(daysAgo / 365);

  if (yearsAgo === 1) return 'a year ago';
  if (yearsAgo === 2) return 'a couple years ago';
  if (yearsAgo < 5) return 'a few years ago';
  return 'many years ago';
}

// export function createReferralCode(length = 6) {
//   const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
//   const bytes = crypto.randomBytes(length);
//   let code = '';

//   for (let i = 0; i < length; i++) {
//     code += chars[bytes[i] % chars.length];
//   }

//   return code;
// }
