import { seedProducts } from '../data/products'

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const mockApi = {
  async getProducts({ shouldFail = false } = {}) {
    await wait(850)
    if (shouldFail) throw new Error('Unable to load products. Please try again.')
    return seedProducts
  },
  async login({ email, password }) {
    await wait(650)
    if (!email || !password || password.length < 4) {
      throw new Error('Enter a valid email and a password of at least 4 characters.')
    }
    return { id: 'user-1', name: email.split('@')[0], email }
  },
  async placeOrder(order) {
    await wait(900)
    return { ...order, id: `SV${Date.now().toString().slice(-7)}`, status: 'Processing', placedAt: new Date().toISOString() }
  }
}
