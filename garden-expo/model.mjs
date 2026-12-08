export const STAGES = [1, 3, 7, 15, 30];
export const newGarden = (today) => ({
  habits: [
    { id: 'reading', name: '독서', started: today },
    { id: 'walking', name: '산책', started: today },
  ],
  records: [],
});

export function dateKey(date = new Date()) {
  const pad = (number) => String(number).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function offsetDay(day, offset) {
  const date = new Date(day + 'T12:00:00');
  date.setDate(date.getDate() + offset);
  return dateKey(date);
}

export function gardenProgress(records) {
  const dates = [...new Set(records.map((record) => record.day))].sort();
  const gardens = dates.filter((_, index) => (index + 1) % 30 === 0);
  const count = dates.length === 0 ? 0 : ((dates.length - 1) % 30) + 1;
  const stage = STAGES.filter((threshold) => threshold <= count).at(-1) ?? 1;
  return { count, stage, gardens };
}

export function weeklyStats({ habits, records }, today) {
  const days = Array.from({ length: 7 }, (_, index) => offsetDay(today, index - 6));
  const byHabit = habits.map((habit) => {
    const allDates = [...new Set(records.filter((record) => record.habitId === habit.id)
      .map((record) => record.day))].sort();
    let streak = 0;
    let longest = 0;
    let previous = null;
    for (const date of allDates) {
      streak = previous && offsetDay(previous, 1) === date ? streak + 1 : 1;
      longest = Math.max(longest, streak);
      previous = date;
    }
    return {
      ...habit,
      longest,
      cells: days.map((day) => {
        if (allDates.includes(day)) return 1;
        return day >= habit.started && (!habit.archived || day <= habit.archived) ? 0 : null;
      }),
    };
  });
  const bars = days.map((_, index) => byHabit.filter((habit) => habit.cells[index] === 1).length);
  const total = bars.reduce((sum, count) => sum + count, 0);
  const opportunities = byHabit.flatMap((habit) => habit.cells).filter((cell) => cell !== null).length;
  return {
    days, bars, total, byHabit,
    rate: opportunities ? Math.round(total * 100 / opportunities) : 0,
    longest: Math.max(0, ...byHabit.map((habit) => habit.longest)),
  };
}
