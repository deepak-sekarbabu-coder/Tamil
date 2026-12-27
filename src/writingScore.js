export function calculateTraceScore(tracePixels, guidePixels) {
  let guideCount = 0
  let guideMatched = 0
  let traceCount = 0
  let traceMatched = 0

  for (let index = 0; index < tracePixels.length; index += 4) {
    const isGuidePixel = guidePixels[index + 3] > 20
    const isTracePixel = tracePixels[index + 3] > 20

    if (isGuidePixel) {
      guideCount += 1
      if (isTracePixel) guideMatched += 1
    }
    if (isTracePixel) {
      traceCount += 1
      if (isGuidePixel) traceMatched += 1
    }
  }

  if (traceCount === 0 || guideCount === 0) return 0

  const recall = guideMatched / guideCount
  const precision = traceMatched / traceCount
  return Math.round(recall * 70 + precision * 30)
}
