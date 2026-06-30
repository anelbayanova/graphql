import { renderLineChart } from '../charts/lineChart.js'
import { renderPieChart } from '../charts/pieChart.js'

export function renderCharts(xpTransactions, results) {
  document.querySelector('#section-charts').innerHTML = `
    <section class="card">
      <h2>Charts</h2>
      <div id="chart-line"></div>
      <div id="chart-pie"></div>
    </section>
  `

  renderLineChart(xpTransactions)
  renderPieChart(results)
}