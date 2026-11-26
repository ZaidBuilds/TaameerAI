// Example day at a mid-size dental clinic. Illustrative, not client data.
// Minutes since 00:00. `missed` = desk was closed, busy, or at lunch.
export const DAY_START = 8 * 60;
export const DAY_END = 23 * 60;

export type Call = { t: number; missed: boolean };

const raw: [string, boolean][] = [
  ["08:12", true], ["08:47", true], ["09:31", true], ["10:05", false], ["10:22", false],
  ["10:58", true], ["11:14", false], ["11:40", false], ["12:03", true], ["12:26", false],
  ["13:07", true], ["13:19", true], ["13:44", true], ["14:10", false], ["14:52", false],
  ["15:18", true], ["15:33", false], ["16:06", false], ["16:41", true], ["17:15", false],
  ["17:48", false], ["18:20", true], ["18:57", false], ["19:34", true], ["20:02", true],
  ["20:41", true], ["21:13", true], ["21:56", true], ["22:30", true], ["22:47", true],
];

export const calls: Call[] = raw.map(([hm, missed]) => {
  const [h, m] = hm.split(":").map(Number);
  return { t: h * 60 + m, missed };
});

export const missedTotal = calls.filter((c) => c.missed).length;

export const pct = (t: number) => ((t - DAY_START) / (DAY_END - DAY_START)) * 100;

export const clock = (t: number) =>
  `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
