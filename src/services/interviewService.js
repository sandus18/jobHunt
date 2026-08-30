import api from './api'

export const getInterviews = async (userId) => {
  const res = await api.get('/interviews', { params: { userId } })
  return res.data
}

export const createInterview = async (interview) => {
  const res = await api.post('/interviews', interview)
  return res.data
}

export const updateInterview = async (id, updates) => {
  const res = await api.patch(`/interviews/${id}`, updates)
  return res.data
}

export const deleteInterview = async (id) => {
  const res = await api.delete(`/interviews/${id}`)
  return res.data
}
