const store = {
  token: localStorage.getItem('jwt') ?? null,
  user: null,

  setToken(token) {
    this.token = token
    localStorage.setItem('jwt', token)
  },

  clearToken() {
    this.token = null
    localStorage.removeItem('jwt')
  },

  isAuthenticated() {
    return !!this.token
  }
}

export default store