/**
 * Utility for normalizing and displaying processing step types.
 * Maps stored "Pressing" values to "Cold Pressing" for display.
 */

export function displayStepType(stepType: string): string {
  if (stepType === 'Pressing') {
    return 'Cold Pressing';
  }
  return stepType;
}
