import api from './api'

export const getNotes = async (userId) => {
  const res = await api.get('/notes', { params: { userId } })
  return res.data
}

export const createNote = async (note) => {
  const res = await api.post('/notes', note)
  return res.data
}

export const updateNote = async (id, updates) => {
  const res = await api.patch(`/notes/${id}`, updates)
  return res.data
}

export const deleteNote = async (id) => {
  const res = await api.delete(`/notes/${id}`)
  return res.data
}
