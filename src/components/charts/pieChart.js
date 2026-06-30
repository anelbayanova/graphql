export function renderPieChart(results) {
  if (!results.length) {
    document.querySelector('#chart-pie').innerHTML = `
      <h3>Projects Pass / Fail</h3>
      <svg viewBox="0 0 300 340" class="chart-svg chart-svg--pie">
        <circle cx="150" cy="150" r="100" fill="var(--border)" />
        <circle cx="150" cy="150" r="55" fill="var(--bg)" />
        <text x="150" y="145" class="chart-center-label">—</text>
        <text x="150" y="168" class="chart-center-sublabel">no projects yet</text>
      </svg>
    `
    return
  }

  const passed = results.filter(r => r.grade >= 1).length
  const failed = results.filter(r => r.grade < 1).length
  const total = passed + failed

  const CX = 150
  const CY = 150
  const R = 100
  const INNER_R = 55

  function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = (angleDeg - 90) * (Math.PI / 180)
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    }
  }

  function slicePath(cx, cy, r, innerR, startAngle, endAngle) {
    const s1 = polarToCartesian(cx, cy, r, startAngle)
    const e1 = polarToCartesian(cx, cy, r, endAngle)
    const s2 = polarToCartesian(cx, cy, innerR, endAngle)
    const e2 = polarToCartesian(cx, cy, innerR, startAngle)
    const large = endAngle - startAngle > 180 ? 1 : 0

    return [
      `M ${s1.x} ${s1.y}`,
      `A ${r} ${r} 0 ${large} 1 ${e1.x} ${e1.y}`,
      `L ${s2.x} ${s2.y}`,
      `A ${innerR} ${innerR} 0 ${large} 0 ${e2.x} ${e2.y}`,
      'Z'
    ].join(' ')
  }

  // если все pass или все fail — рисуем полный круг через два полукруга
  function fullCirclePath(cx, cy, r, innerR) {
    const top = polarToCartesian(cx, cy, r, 0)
    const bottom = polarToCartesian(cx, cy, r, 180)
    const innerTop = polarToCartesian(cx, cy, innerR, 0)
    const innerBottom = polarToCartesian(cx, cy, innerR, 180)

    return [
      `M ${top.x} ${top.y}`,
      `A ${r} ${r} 0 1 1 ${bottom.x} ${bottom.y}`,
      `A ${r} ${r} 0 1 1 ${top.x} ${top.y}`,
      `M ${innerTop.x} ${innerTop.y}`,
      `A ${innerR} ${innerR} 0 1 0 ${innerBottom.x} ${innerBottom.y}`,
      `A ${innerR} ${innerR} 0 1 0 ${innerTop.x} ${innerTop.y}`,
      'Z'
    ].join(' ')
  }

  let slicesHTML

  if (failed === 0) {
    slicesHTML = `<path d="${fullCirclePath(CX, CY, R, INNER_R)}" fill="var(--success)" fill-rule="evenodd" />`
  } else if (passed === 0) {
    slicesHTML = `<path d="${fullCirclePath(CX, CY, R, INNER_R)}" fill="var(--danger)" fill-rule="evenodd" />`
  } else {
    const passAngle = (passed / total) * 360
    slicesHTML = `
      <path d="${slicePath(CX, CY, R, INNER_R, 0, passAngle)}" fill="var(--success)" />
      <path d="${slicePath(CX, CY, R, INNER_R, passAngle, 360)}" fill="var(--danger)" />
    `
  }

  document.querySelector('#chart-pie').innerHTML = `
    <h3>Projects Pass / Fail</h3>
    <svg viewBox="0 0 300 340" class="chart-svg chart-svg--pie">
      ${slicesHTML}

      <g transform="translate(75, 270)">
        <rect width="12" height="12" fill="var(--success)" />
        <text x="16" y="11" class="chart-legend-label">Pass (${passed})</text>
        <rect x="90" width="12" height="12" fill="var(--danger)" />
        <text x="106" y="11" class="chart-legend-label">Fail (${failed})</text>
      </g>
    </svg>
  `
}