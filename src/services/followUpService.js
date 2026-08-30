import api from './api'

export const getFollowUps = async (userId) => {
  const res = await api.get('/followUps', { params: { userId } })
  return res.data
}

export const createFollowUp = async (followUp) => {
  const res = await api.post('/followUps', followUp)
  return res.data
}

export const updateFollowUp = async (id, updates) => {
  const res = await api.patch(`/followUps/${id}`, updates)
  return res.data
}

export const deleteFollowUp = async (id) => {
  const res = await api.delete(`/followUps/${id}`)
  return res.data
}
