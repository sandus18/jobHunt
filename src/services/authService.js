import api from './api'

// Check if an email is already registered
export const checkEmailExists = async (email) => {
  const res = await api.get('/users', { params: { email } })
  return res.data.length > 0
}

export const register = async ({ fullName, email, password }) => {
  const exists = await checkEmailExists(email)
  if (exists) {
    throw new Error('An account with this email already exists.')
  }
  const newUser = {
    id: `user${Date.now()}`,
    fullName,
    email,
    password,
    phone: '',
    location: '',
    skills: [],
    preferredRoles: [],
    preferredLocations: [],
    experience: '',
    education: '',
  }
  const res = await api.post('/users', newUser)
  return res.data
}

export const login = async ({ email, password }) => {
  const res = await api.get('/users', { params: { email } })
  const user = res.data[0]
  if (!user || user.password !== password) {
    throw new Error('Invalid email or password.')
  }
  return user
}

export const getUser = async (id) => {
  const res = await api.get(`/users/${id}`)
  return res.data
}

export const updateUser = async (id, updates) => {
  const res = await api.patch(`/users/${id}`, updates)
  return res.data
}
