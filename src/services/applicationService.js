import api from './api'

export const getApplications = async (userId) => {
  const res = await api.get('/applications', { params: { userId } })
  return res.data
}

export const getApplication = async (id) => {
  const res = await api.get(`/applications/${id}`)
  return res.data
}

export const createApplication = async (application) => {
  const res = await api.post('/applications', application)
  return res.data
}

export const updateApplication = async (id, updates) => {
  const res = await api.patch(`/applications/${id}`, updates)
  return res.data
}

export const deleteApplication = async (id) => {
  const res = await api.delete(`/applications/${id}`)
  return res.data
}
