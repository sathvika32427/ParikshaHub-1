import Decimal from 'decimal.js';

/**
 * Exact Page 3 Assessment Normalisation Formula:
 * normalised = ((raw - shift mean) / shift standard deviation) * overall standard deviation + overall mean,
 * rounded to 2 decimal places (half-up).
 *
 * Zero-variance guard:
 * If shiftStandardDeviation == 0, standardized z-score is defined as 0,
 * so normalised = round_2(overallMean).
 */
export interface NormalisationInput {
  rawScore: number | string | Decimal;
  shiftMean: number | string | Decimal;
  shiftStandardDeviation: number | string | Decimal;
  overallMean: number | string | Decimal;
  overallStandardDeviation: number | string | Decimal;
}

export function calculateNormalisedScore(input: NormalisationInput): number {
  const raw = new Decimal(input.rawScore);
  const shiftMean = new Decimal(input.shiftMean);
  const shiftSd = new Decimal(input.shiftStandardDeviation);
  const overallMean = new Decimal(input.overallMean);
  const overallSd = new Decimal(input.overallStandardDeviation);

  if (shiftSd.isZero()) {
    return overallMean.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toNumber();
  }

  const zScore = raw.minus(shiftMean).dividedBy(shiftSd);
  const normalised = zScore.times(overallSd).plus(overallMean);
  return normalised.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toNumber();
}

export function computePopulationStats(values: Array<number | string | Decimal>): {
  count: number;
  mean: Decimal;
  standardDeviation: Decimal;
} {
  if (values.length === 0) {
    return {
      count: 0,
      mean: new Decimal(0),
      standardDeviation: new Decimal(0),
    };
  }

  const decimals = values.map((v) => new Decimal(v));
  const count = new Decimal(decimals.length);
  const sum = decimals.reduce((acc, v) => acc.plus(v), new Decimal(0));
  const mean = sum.dividedBy(count);

  const sqDiffSum = decimals.reduce(
    (acc, v) => acc.plus(v.minus(mean).pow(2)),
    new Decimal(0),
  );
  const variance = sqDiffSum.dividedBy(count);
  const standardDeviation = variance.sqrt();

  return {
    count: decimals.length,
    mean,
    standardDeviation,
  };
}
