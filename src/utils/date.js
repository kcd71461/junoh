export function getDday(targetDateStr) {
  const now = new Date()
  const target = new Date(targetDateStr)
  const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const targetDate = new Date(target.getFullYear(), target.getMonth(), target.getDate())
  const diff = targetDate - nowDate
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export function formatCountdown(dday) {
  if (dday > 0) return `D-${dday}`
  if (dday === 0) return 'D-Day'
  return `결혼한 지 ${Math.abs(dday)}일`
}
