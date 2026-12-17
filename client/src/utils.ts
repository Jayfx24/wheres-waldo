export const formatMsToMinutesAndSeconds = (ms: number) => {
  const ts = Math.floor(ms / 1000);
  const sec = ts % 60;
  const min = Math.floor(ts / 60);

  const formattedSeconds = String(sec).padStart(2, "0");
  const formattedMinutes = String(min).padStart(2, "0");
  return formattedMinutes + ":" + formattedSeconds;
};