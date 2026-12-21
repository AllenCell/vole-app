/**
 * Adapted from @aics/vole-core:
 *  - https://github.com/AllenCell/vole-core/blob/main/src/constants/time.ts
 *  - https://github.com/AllenCell/vole-core/blob/main/src/utils/num_utils.ts
 *
 * Changes were made to how timestamps + spatial axis values without time-based
 * units (referred to as "progress" values) are formatted.
 */

export const enum TimeUnit {
  MILLISECOND = 0,
  SECOND = 1,
  MINUTE = 2,
  HOUR = 3,
  DAY = 4,
}

const recognizedTimeUnits: Record<TimeUnit, Set<string>> = {
  [TimeUnit.MILLISECOND]: new Set(["ms", "millisecond", "milliseconds"]),
  [TimeUnit.SECOND]: new Set(["s", "sec", "second", "seconds"]),
  [TimeUnit.MINUTE]: new Set(["m", "min", "minute", "minutes"]),
  [TimeUnit.HOUR]: new Set(["h", "hr", "hour", "hours"]),
  [TimeUnit.DAY]: new Set(["d", "day", "days"]),
};

/**
 * Parses an OME-compatible time unit into a TimeUnit enum.
 * @param unit string unit
 * @returns
 * - `TimeUnit.MILLISECOND` if unit is "ms", "millisecond", or "milliseconds"
 * - `TimeUnit.SECOND` if unit is "s", "sec", "second", or "seconds"
 * - `TimeUnit.MINUTE` if unit is "m", "min", "minute", or "minutes"
 * - `TimeUnit.HOUR` if unit is "h", "hr", "hour", or "hours"
 * - `TimeUnit.DAY` if unit is "d", "day", or "days"
 * - `undefined` if unit is not recognized
 */
export function parseTimeUnit(unit: string): TimeUnit | undefined {
  for (const [timeUnit, recognizedUnits] of Object.entries(recognizedTimeUnits)) {
    if (recognizedUnits.has(unit)) {
      return Number.parseInt(timeUnit, 10) as TimeUnit;
    }
  }
  return undefined;
}

export const DEFAULT_SIG_FIGS = 5;

const SECONDS_IN_MS = 1000;
const MINUTES_IN_MS = SECONDS_IN_MS * 60;
const HOURS_IN_MS = MINUTES_IN_MS * 60;
const DAYS_IN_MS = HOURS_IN_MS * 24;

// Adapted from https://gist.github.com/ArneS/2ecfbe4a9d7072ac56c0.
function digitToUnicodeSupercript(n: number): string {
  const subst = [0x2070, 185, 178, 179, 0x2074, 0x2075, 0x2076, 0x2077, 0x2078, 0x2079];
  return String.fromCharCode(subst[n]);
}

/**
 * Returns whether, when rounding to one past the first significant digit of the
 * increment, the next digit would also be non-zero.
 * @example
 * doesIncrementRoundToTwoSigFigs(1.0) // false
 * doesIncrementRoundToTwoSigFigs(1.1) // true
 * doesIncrementRoundToTwoSigFigs(1.05) // true
 * doesIncrementRoundToTwoSigFigs(0.00023) // false
 * doesIncrementRoundToTwoSigFigs(0.00025) // true
 */
function doesIncrementRoundToTwoSigFigs(n: number): boolean {
  const absNumber = Math.abs(n);
  if (absNumber === 0) {
    return false;
  }
  const power = Math.floor(Math.log10(absNumber));
  const tensPlace = Math.round(absNumber / Math.pow(10, power - 1));
  return tensPlace % 10 !== 0;
}

/**
 * Formats progression values along a spatial or temporal axis, returning a
 * string in the format "{current} / {total} {unit}".
 *
 * - If the progress is in integers, it is returned as a string.
 * - If the progress is in decimals, the progress and total will be formatted to
 *   the same number of decimal places. If the value is very large or very
 *   small, scientific notation will be used.
 */
export function formatProgress(index: number, steps: number, increment: number, unit: string): string {
  const progress = index * increment;
  const total = steps * increment;
  const incrementPower = Math.floor(Math.log10(Math.abs(increment)));

  const showExtraDigit = doesIncrementRoundToTwoSigFigs(increment);

  if (Number.isInteger(increment)) {
    // Just stringify integers
    return `${progress.toString()} / ${total.toString()} ${unit}`.trim();
  } else if ((total <= 100_000 && total > 0.001) || total === 0) {
    // Keep consistent decimals between numerator and denominator. If increment
    // is a decimal (incrementPower < 0), show the number of decimals required
    // to show up to its first two significant digits. Otherwise, show no
    // decimals.
    const decimalPlaces = Math.max(-incrementPower, 0) + (showExtraDigit ? 1 : 0);
    return `${progress.toFixed(decimalPlaces)} / ${total.toFixed(decimalPlaces)} ${unit}`.trim();
  } else {
    // Very large or very small numbers; use scientific notation.
    // ex: 1.23 / 4.56 ×10³
    const exponent = Math.floor(Math.log10(Math.abs(total)));

    const decimalPlaces = Math.max(exponent - incrementPower, 0) + (showExtraDigit ? 1 : 0);
    const expSign = exponent < 0 ? "⁻" : "";
    const expDigits = Math.abs(exponent).toString().split("");
    const expSuperscript = expDigits.map((digit) => digitToUnicodeSupercript(Number(digit))).join("");

    const progressExp = (progress / Math.pow(10, exponent)).toFixed(decimalPlaces);
    const totalExp = (total / Math.pow(10, exponent)).toFixed(decimalPlaces);

    return `${progressExp} / ${totalExp} ×10${expSign}${expSuperscript} ${unit}`.trim();
  }
}

const timeUnitEnumToMilliseconds = {
  [TimeUnit.MILLISECOND]: 1,
  [TimeUnit.SECOND]: SECONDS_IN_MS,
  [TimeUnit.MINUTE]: MINUTES_IN_MS,
  [TimeUnit.HOUR]: HOURS_IN_MS,
  [TimeUnit.DAY]: DAYS_IN_MS,
};

export function timeToMilliseconds(time: number, unit: TimeUnit): number {
  const timeUnitMultiplier = timeUnitEnumToMilliseconds[unit];
  if (timeUnitMultiplier === undefined) {
    throw new Error("Unrecognized time unit");
  }
  return time * timeUnitMultiplier;
}

/**
 * Pads the `value` with zeroes to the specified `length` if `shouldPad` is true
 * and returns the resulting string. Otherwise, returns the string representation of `value`.
 */
function padConditionally(value: number, length: number, shouldPad: boolean): string {
  return shouldPad ? value.toString().padStart(length, "0") : value.toString();
}

function formatTimestamp(
  timeMs: number,
  options: {
    useMs: boolean;
    useSec: boolean;
    useMin: boolean;
    useHours: boolean;
    useDays: boolean;
  }
): { timestamp: string; units: string } {
  const { useMs, useSec, useMin, useHours, useDays } = options;
  const digits: string[] = [];
  const units: string[] = [];

  if (useDays) {
    const days = Math.floor(timeMs / DAYS_IN_MS);
    digits.push(days.toString());
    units.push("d");
  }
  if (useHours) {
    const hours = Math.floor((timeMs % DAYS_IN_MS) / HOURS_IN_MS);
    // If the previous unit is included, pad the hours to 2 digits so the
    // timestamp is consistent.
    digits.push(padConditionally(hours, 2, useDays));
    units.push("h");
  }
  if (useMin) {
    const minutes = Math.floor((timeMs % HOURS_IN_MS) / MINUTES_IN_MS);
    digits.push(padConditionally(minutes, 2, useHours));
    units.push("m");
  }
  if (useSec) {
    const seconds = Math.floor((timeMs % MINUTES_IN_MS) / SECONDS_IN_MS);
    let secondString = padConditionally(seconds, 2, useMin);
    units.push("s");
    // If using milliseconds, add as a decimal to the seconds string.
    if (useMs) {
      const milliseconds = Math.floor(timeMs % SECONDS_IN_MS);
      secondString += "." + milliseconds.toString().padStart(3, "0");
      // Do not add milliseconds to unit label, since they'll be shown as
      // part of the seconds string.
    }
    digits.push(secondString);
  } else if (useMs) {
    const milliseconds = Math.floor(timeMs % SECONDS_IN_MS);
    digits.push(milliseconds.toString());
    units.push("ms");
  }
  return { timestamp: digits.join(":"), units: units.join(":") };
}

/**
 * Gets a timestamp formatted as `{current} / {total} {unit}`. If `unit` is a
 * recognized time unit, the timestamp will be formatted as a `d:hh:mm:ss.ms`
 * string.
 *
 * @param timeIndex Current time step index, as a 0-based integer.
 * @param totalIndices Total number of time steps (integer).
 * @param timeScale The scale of the time steps, in the specified unit. 1 time
 * step index corresponds to `timeScale` units of time.
 * @param unit The unit of time.
 * @returns A formatted timestamp string.
 * - If `unit` is an empty string and `timeScale` is 1, the timestamp will be
 *   shown as a slice total `{time + 1} / {total} slice`, using 1-based indexing
 *   for the current time step.
 * - If `unit` is not recognized, the timestamp will be formatted as `{time} /
 *   {total} {unit}`, where `time` and `total` are scaled by timeScale and
 *   formatted with significant digits as needed.
 * - If `unit` is recognized, the timestamp will be formatted as
 *   `d:hh:mm:ss.ms`, specifying the most significant unit based on the total
 *   time, and the least significant unit with `unit`. See `parseTimeUnit()` for
 *   recognized time units.
 */
export function getTimestamp(timeIndex: number, totalIndices: number, timeScale: number, unit: string): string {
  if (unit === "" && timeScale === 1) {
    // Represents a slice; use 1-based indexing
    return `${timeIndex + 1} / ${totalIndices}`;
  }

  // Otherwise, represents a timestamp.
  const timeUnit = parseTimeUnit(unit);
  const scaledTime = timeIndex * timeScale;
  const scaledMaxTime = (totalIndices - 1) * timeScale;

  if (timeUnit === undefined) {
    // Display timestamps with unrecognized units as progression
    const steps = totalIndices - 1;
    return formatProgress(timeIndex, steps, timeScale, unit);
  }

  const timeMs = timeToMilliseconds(scaledTime, timeUnit);
  const totalMs = timeToMilliseconds(scaledMaxTime, timeUnit);

  // Toggle each unit based on the total time and the provided timeUnit.
  // Exploit an enum property where TimeUnit.Milliseconds < TimeUnit.Second < TimeUnit.Minute ... etc.
  const options = {
    useMs: timeUnit === TimeUnit.MILLISECOND,
    useSec: timeUnit === TimeUnit.SECOND || (timeUnit <= TimeUnit.SECOND && totalMs >= SECONDS_IN_MS),
    useMin: timeUnit === TimeUnit.MINUTE || (timeUnit <= TimeUnit.MINUTE && totalMs >= MINUTES_IN_MS),
    useHours: timeUnit === TimeUnit.HOUR || (timeUnit <= TimeUnit.HOUR && totalMs >= HOURS_IN_MS),
    useDays: timeUnit === TimeUnit.DAY || (timeUnit <= TimeUnit.DAY && totalMs >= DAYS_IN_MS),
  };

  const { timestamp, units } = formatTimestamp(timeMs, options);
  const { timestamp: totalTimestamp } = formatTimestamp(totalMs, options);

  return `${timestamp} / ${totalTimestamp} ${units}`;
}

/**
 * Formats progression (progress / total) along a spatial or temporal axis.
 * @param index - The current progress index.
 * @param totalIndices - The total number of indices.
 * @param increment - The increment per step.
 * @param unit - The unit of measurement (ex: "um" for micrometers).
 * @returns A formatted string representing the progress and total along the
 * specified axis, in the format "{current} / {total} {unit}".
 */
export function getProgressLabel(index: number, totalIndices: number, increment: number, unit: string): string {
  if (unit === "" && increment === 1) {
    // Represents a slice; use 1-based indexing
    return `${index + 1} / ${totalIndices}`;
  }

  return formatProgress(index, totalIndices - 1, increment, unit);
}

/** Space the width of one digit (0-9) */
const FIGURE_SPACE_UNICODE = "\u2007";

/**
 * Pads the numerator of a timestamp or progress label (see {@link getTimestamp}
 * and {@link getProgressLabel}) with figure spaces so the numerator has the
 * same width as the denominator.
 *
 * A figure space is whitespace the width of a single numeric digit. This
 * prevents shifting of surrounding elements when the numerator changes length.
 */
export function padTimestamp(timestamp: string): string {
  // {current} / {total} {unit}
  const [current, totalAndUnit] = timestamp.split(" / ");
  const [total] = totalAndUnit.split(" ");
  const currentLength = current.length;
  const totalLength = total.length;
  const paddingCount = Math.max(totalLength - currentLength, 0);

  return FIGURE_SPACE_UNICODE.repeat(paddingCount) + timestamp;
}
