export function renderLineChart(transactions) {
  if (!transactions.length) return

  // --- подготовка данных ---
  let cumulative = 0
  const points = transactions.map(t => {
    cumulative += t.amount
    return {
      date: new Date(t.createdAt),
      xp: cumulative
    }
  })

  // --- размеры и отступы ---
  const W = 600
  const H = 300
  const PAD = { top: 20, right: 40, bottom: 50, left: 60 }
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom

  // --- шкалы ---
  const minDate = points[0].date.getTime()
  const maxDate = points[points.length - 1].date.getTime()
  const maxXP = points[points.length - 1].xp

  const scaleX = (date) =>
    ((date.getTime() - minDate) / (maxDate - minDate)) * innerW

  const scaleY = (xp) =>
    innerH - (xp / maxXP) * innerH

  // --- polyline points ---
  const polylinePoints = points
    .map(p => `${scaleX(p.date)},${scaleY(p.xp)}`)
    .join(' ')

  // --- Y-axis ticks ---
  const yTicks = 5
  const yTicksHTML = Array.from({ length: yTicks + 1 }, (_, i) => {
    const value = Math.round((maxXP / yTicks) * i)
    const y = scaleY(value)
    return `
      <line x1="0" y1="${y}" x2="${innerW}" y2="${y}" class="chart-grid" />
      <text x="-8" y="${y + 4}" class="chart-label" text-anchor="end">
        ${(value / 1000).toFixed(0)}k
      </text>
    `
  }).join('')

  // --- X-axis ticks ---
  const xTickCount = 3
  const dateRange = maxDate - minDate

  const xTicksHTML = Array.from({ length: xTickCount + 1 }, (_, i) => {
    const targetTime = minDate + (dateRange / xTickCount) * i
    // находим ближайшую точку к целевому времени
    const p = points.reduce((closest, curr) =>
      Math.abs(curr.date.getTime() - targetTime) < Math.abs(closest.date.getTime() - targetTime)
        ? curr : closest
    )
    const x = scaleX(p.date)
    const label = p.date.toLocaleDateString('en', { month: 'short', year: '2-digit' })
    return `
      <text x="${x}" y="${innerH + 24}" class="chart-label" text-anchor="middle">
        ${label}
      </text>
    `
  }).join('')

  document.querySelector('#chart-line').innerHTML = `
    <h3>XP Progress Over Time</h3>
    <svg viewBox="0 0 ${W} ${H}" class="chart-svg">
      <g transform="translate(${PAD.left}, ${PAD.top})">

        ${yTicksHTML}
        ${xTicksHTML}

        <polyline
          points="${polylinePoints}"
          fill="none"
          stroke="var(--accent)"
          stroke-width="2"
        />

        ${points.map(p => `
          <circle
            cx="${scaleX(p.date)}"
            cy="${scaleY(p.xp)}"
            r="3"
            fill="var(--accent)"
            class="chart-dot"
          >
            <title>${p.xp.toLocaleString()} XP — ${p.date.toLocaleDateString()}</title>
          </circle>
        `).join('')}

        <line x1="0" y1="${innerH}" x2="${innerW}" y2="${innerH}" class="chart-axis" />
        <line x1="0" y1="0" x2="0" y2="${innerH}" class="chart-axis" />

      </g>
    </svg>
  `
}