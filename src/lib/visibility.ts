import { initial, emptyDay, type Journal } from './progress';
export const shareable = (id: string) => ['01', '03', '04', '06', '07', '08', '09', '11', '12'].includes(id);

// Construct a separate projection so the calendar cannot see unselected scores or work.
export function guestJournal(source: Journal): Journal {
  const result = initial();
  const prefs = source.sharing;
  for (const id of prefs.projectIds) {
    if (shareable(id) && source.projects[id] === 'completed') result.projects[id] = 'completed';
  }
  if (prefs.capstone && source.capstone === 'completed') result.capstone = 'completed';
  for (const [key, d] of Object.entries(source.days)) {
    const day = emptyDay();
    if (prefs.calendar) {
      day.minutes = d.minutes;
      day.lessons = d.lessons;
      day.exercises = d.exercises;
      day.projects = d.projects.filter((id) => result.projects[id] === 'completed');
      day.capstone = d.capstone && result.capstone === 'completed';
    }
    if (prefs.quizScores) day.quizAttempts = d.quizAttempts;
    if (
      day.minutes ||
      day.lessons.length ||
      day.exercises.length ||
      day.quizAttempts.length ||
      day.projects.length ||
      day.capstone
    )
      result.days[key] = day;
  }
  return result;
}
