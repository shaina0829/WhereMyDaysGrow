export const dateLabel = (day) => {
  const [, month, date] = day.split('-');
  return Number(month) + '월 ' + Number(date) + '일';
};
export const timeLabel = (time) => new Date(time).toLocaleTimeString('ko-KR', {
  hour: '2-digit', minute: '2-digit', hour12: false,
});
export const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
