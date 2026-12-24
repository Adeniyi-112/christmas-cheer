import { next } from '@vercel/functions';

// Christmas Cheer is available on December 24 and 25 in Nigeria time.
// Everyone, including the site owner, is subject to this schedule.
export default function christmasSchedule(request) {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos',
    day: '2-digit',
    month: '2-digit'
  }).formatToParts(now);
  const day = parts.find(part => part.type === 'day')?.value;
  const month = parts.find(part => part.type === 'month')?.value;
  const isChristmasPeriod = month === '12' && (day === '24' || day === '25');

  const url = new URL(request.url);
  if (!isChristmasPeriod && url.pathname !== '/closed.html') {
    return Response.redirect(new URL('/closed.html', request.url), 307);
  }
  if (isChristmasPeriod && url.pathname === '/closed.html') {
    return Response.redirect(new URL('/', request.url), 307);
  }
  return next();
}
