import { logout } from '../api/auth.js'
import { getUser, getUserXP, getAudits, getResults } from '../api/graphql.js'
import { renderUserInfo } from '../components/sections/userInfo.js'
import { renderXPInfo } from '../components/sections/xpInfo.js'
import { renderAudits } from '../components/sections/audits.js'
import { renderCharts } from '../components/sections/charts.js'
import { getModuleTransactions, getModuleTransactionsResults } from '../utils.js'

export async function renderProfile(onLogout) {
  document.querySelector('#app').innerHTML = `
    <div class="profile-wrapper">
      <header class="profile-header">
        <h1>Tomorrows School | Core Program Profile</h1>
        <button id="logout-btn">Logout</button>
      </header>
      <main class="profile-main">
        <div id="section-user"></div>
        <div id="section-xp"></div>
        <div id="section-audits"></div>
        <div id="section-charts"></div>
      </main>
    </div>
  `

  document.querySelector('#logout-btn').addEventListener('click', () => {
    logout()
    onLogout()
  })

  try {
    const [userData, xpData, auditData, resultData] = await Promise.all([
      getUser(),
      getUserXP(),
      getAudits(),
      getResults()
    ])

    const transactionsModule = getModuleTransactions(xpData.transaction)
    const auditsModule = getModuleTransactions(auditData.transaction)
    const resultDataModule = getModuleTransactionsResults(resultData.result)

    console.log(transactionsModule)
    console.log(resultDataModule)
    renderUserInfo(userData.user[0])
    renderXPInfo(transactionsModule)
    renderAudits(auditsModule)
    renderCharts(transactionsModule, resultDataModule)

  } catch (err) {
    document.querySelector('.profile-main').innerHTML = `
      <p class="error">Failed to load profile data: ${err.message}</p>
    `
  }
}