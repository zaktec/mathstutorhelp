import programmes from '../data/gcseProgrammes.json';
import { courseSchedule } from './siteDetails';

export type GcseTier = 'foundation' | 'higher';

// Derive holiday exceptions from the same dated programme shown on the class pages.
export const getGcseLessonSchedule = (tier: GcseTier) => {
  const startDateTime = courseSchedule.gcse[tier === 'foundation' ? 'foundationStartDateTime' : 'higherStartDateTime'];
  const endDateTime = courseSchedule.gcse[tier === 'foundation' ? 'foundationEndDateTime' : 'higherEndDateTime'];
  const firstYear = Number(startDateTime.slice(0, 4));
  const firstMonth = Number(startDateTime.slice(5, 7));
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const lessonDates = new Set(
    programmes[tier]
      .flatMap((block) => block.rows)
      .filter(([number]) => /^\d+$/.test(number))
      .map(([, date]) => {
        const [day, monthName] = date.split(' ');
        const month = months.indexOf(monthName) + 1;
        const year = month < firstMonth ? firstYear + 1 : firstYear;
        return `${year}-${String(month).padStart(2, '0')}-${day.padStart(2, '0')}`;
      })
  );
  const exceptDate: string[] = [];
  const cursor = new Date(`${startDateTime.slice(0, 10)}T00:00:00Z`);
  const lastDate = endDateTime.slice(0, 10);
  while (cursor.toISOString().slice(0, 10) <= lastDate) {
    const date = cursor.toISOString().slice(0, 10);
    if (!lessonDates.has(date)) exceptDate.push(date);
    cursor.setUTCDate(cursor.getUTCDate() + 7);
  }

  return {
    '@type': 'Schedule',
    startDate: startDateTime.slice(0, 10),
    endDate: lastDate,
    startTime: startDateTime.slice(11, 19),
    endTime: endDateTime.slice(11, 19),
    scheduleTimezone: 'Europe/London',
    repeatFrequency: 'P1W',
    byDay: 'https://schema.org/Sunday',
    duration: 'PT1H',
    exceptDate,
  };
};
