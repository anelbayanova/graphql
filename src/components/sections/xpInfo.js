import { formatXP } from "../../utils"; 

export function renderXPInfo(transactions) {
  const moduleXp = transactions.reduce((s, t) => s + t.amount, 0)

  const top5OfModule = [...transactions]
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5)
  const top5OfModuleRows = top5OfModule.map(t => `
    <tr>
      <td>${t.object?.name ?? t.path.split('/').pop()}</td>
      <td>${formatXP(t.amount)}</td>
    </tr>
  `).join('')

  
  document.querySelector('#section-xp').innerHTML = `
    <section class="card">
      <h2>XP amount</h2>

      <p class="xp-total">XP: ${formatXP(moduleXp)}</p>
      <p>Top 5 projects by XP</p>
      <table>
        <thead>
          <tr><th>Project</th><th>XP</th></tr>
        </thead>
        <tbody>${top5OfModuleRows}</tbody>
      </table>
    </section>
  `
}