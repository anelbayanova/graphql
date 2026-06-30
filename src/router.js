import store from './store.js'
import { renderLogin } from './pages/login.js'
import { renderProfile } from './pages/profile.js'

export function initRouter() {
  if (store.isAuthenticated()) {
    navigateTo('profile')
  } else {
    navigateTo('login')
  }
}

export function navigateTo(page) {
  if (page === 'login') {
    renderLogin(() => navigateTo('profile'))
    return
  }

  if (page === 'profile') {
    renderProfile(() => navigateTo('login'))
    return
  }
}