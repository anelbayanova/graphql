import { formatXP } from "../../utils"; 

export function renderAudits(transactions) {  
  const up = transactions.filter(t => t.type === 'up')
  const down = transactions.filter(t => t.type === 'down')

  const totalUp = up.reduce((sum, t) => sum + t.amount, 0)
  const totalDown = down.reduce((sum, t) => sum + t.amount, 0)
  const ratio = totalDown === 0 ? '∞' : (totalUp / totalDown).toFixed(2)

  document.querySelector('#section-audits').innerHTML = `
    <section class="card">
      <h2>Audits</h2>
      <p>Done: ${up.length} projects,  ${formatXP(totalUp)}</p>
      <p>Received: ${down.length} projects, ${formatXP(totalDown)}</p>
      <p>Ratio: ${ratio}</p>
    </section>
  `
}