import { formatDate } from "../../utils" 

export function renderUserInfo(user) {
  document.querySelector('#section-user').innerHTML = `
    <section class="card">
      <h2>Basic user identification</h2>
      <p>Welcome, ${user.firstName} ${user.lastName}</p>
      <p>Username: ${user.login}</p>
      <p><span>Campus:</span> ${user.campus}</p>
      <p><span>Member since:</span> ${formatDate(user.createdAt)}</p>
    </section>
  `
}