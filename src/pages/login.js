import { login } from '../api/auth.js'

export function renderLogin(onSuccess) {
  document.querySelector('#app').innerHTML = `
    <div class="login-container">
      <h1>Sign In</h1>
      <form id="login-form">
        <input 
          type="text" 
          id="identifier" 
          placeholder="Username or Email" 
          required 
        />
        <input 
          type="password" 
          id="password" 
          placeholder="Password" 
          required 
        />
        <button type="submit">Login</button>
        <p id="error-msg" class="error hidden"></p>
      </form>
    </div>
  `

  document.querySelector('#login-form').addEventListener('submit', async (e) => {
    e.preventDefault()

    const identifier = document.querySelector('#identifier').value.trim()
    const password = document.querySelector('#password').value.trim()
    const errorMsg = document.querySelector('#error-msg')

    errorMsg.classList.add('hidden')

    try {
      await login(identifier, password)
      onSuccess()
    } catch (err) {
      errorMsg.textContent = 'Invalid username/email or password'
      errorMsg.classList.remove('hidden')
    }
  })
}