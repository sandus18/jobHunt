import React, { createContext, useState, useEffect } from 'react'
import * as authService from '../services/authService'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('jobhunt_user')
    if (stored) {
      try {
        setCurrentUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem('jobhunt_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const user = await authService.login({ email, password })
    localStorage.setItem('jobhunt_user', JSON.stringify(user))
    localStorage.setItem('jobhunt_userId', user.id)
    setCurrentUser(user)
    return user
  }

  const register = async (fullName, email, password) => {
    return authService.register({ fullName, email, password })
  }

  const logout = () => {
    localStorage.removeItem('jobhunt_user')
    localStorage.removeItem('jobhunt_userId')
    setCurrentUser(null)
  }

  const updateCurrentUser = (updatedFields) => {
    const updated = { ...currentUser, ...updatedFields }
    localStorage.setItem('jobhunt_user', JSON.stringify(updated))
    setCurrentUser(updated)
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        loading,
        login,
        register,
        logout,
        updateCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
