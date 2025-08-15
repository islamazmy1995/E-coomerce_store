"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import API from "@/lib/api"

interface User {
  id: string
  name: string
  email: string
  role: "user" | "admin"
  createdAt?: string
}

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  accessToken: string | null
  refreshToken: string | null
}

type AuthAction =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS"; payload: { user: User; accessToken: string; refreshToken: string } }
  | { type: "LOGIN_FAILURE" }
  | { type: "LOGOUT" }
  | { type: "UPDATE_USER"; payload: Partial<User> }
  | { type: "LOAD_USER"; payload: { user: User | null; accessToken: string | null; refreshToken: string | null } }

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "LOGIN_START":
      return {
        ...state,
        isLoading: true,
      }

    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.payload.user,
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken,
        isLoading: false,
        isAuthenticated: true,
      }

    case "LOGIN_FAILURE":
      return {
        ...state,
        user: null,
        accessToken: null,
        refreshToken: null,
        isLoading: false,
        isAuthenticated: false,
      }

    case "LOGOUT":
      return {
        ...state,
        user: null,
        accessToken: null,
        refreshToken: null,
        isLoading: false,
        isAuthenticated: false,
      }

    case "UPDATE_USER":
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      }

    case "LOAD_USER":
      return {
        ...state,
        user: action.payload.user,
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken,
        isLoading: false,
        isAuthenticated: !!action.payload.user,
      }

    default:
      return state
  }
}

interface AuthContextType {
  state: AuthState
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (userData: {
    email: string
    password: string
    name: string
  }) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  updateUser: (userData: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isLoading: true,
    isAuthenticated: false,
    accessToken: null,
    refreshToken: null,
  })

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    const savedAccessToken = localStorage.getItem("accessToken")
    const savedRefreshToken = localStorage.getItem("refreshToken")

    if (savedUser && savedAccessToken) {
      try {
        const user = JSON.parse(savedUser)
        dispatch({
          type: "LOAD_USER",
          payload: {
            user,
            accessToken: savedAccessToken,
            refreshToken: savedRefreshToken,
          },
        })
      } catch (error) {
        console.error("Failed to load user from localStorage:", error)
        dispatch({ type: "LOAD_USER", payload: { user: null, accessToken: null, refreshToken: null } })
      }
    } else {
      dispatch({ type: "LOAD_USER", payload: { user: null, accessToken: null, refreshToken: null } })
    }
  }, [])

  // Save auth data to localStorage whenever it changes
  useEffect(() => {
    if (state.user && state.accessToken) {
      localStorage.setItem("user", JSON.stringify(state.user))
      localStorage.setItem("accessToken", state.accessToken)
      if (state.refreshToken) {
        localStorage.setItem("refreshToken", state.refreshToken)
      }
    } else {
      localStorage.removeItem("user")
      localStorage.removeItem("accessToken")
      localStorage.removeItem("refreshToken")
    }
  }, [state.user, state.accessToken, state.refreshToken])

  const login = async (email: string, password: string) => {
    dispatch({ type: "LOGIN_START" })

    try {
      const response = await API.auth.login({ email, password })

      if (response.success && response.data) {
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: {
            user: response.data.user,
            accessToken: response.data.accessToken,
            refreshToken: response.data.refreshToken,
          },
        })
        return { success: true }
      } else {
        dispatch({ type: "LOGIN_FAILURE" })
        return { success: false, error: response.message || "Login failed" }
      }
    } catch (error) {
      dispatch({ type: "LOGIN_FAILURE" })
      return { success: false, error: API.utils.formatError(error) }
    }
  }

  const register = async (userData: { email: string; password: string; name: string }) => {
    dispatch({ type: "LOGIN_START" })

    try {
      const response = await API.auth.register(userData)

      if (response.success && response.data) {
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: {
            user: response.data.user,
            accessToken: response.data.accessToken,
            refreshToken: response.data.refreshToken,
          },
        })
        return { success: true }
      } else {
        dispatch({ type: "LOGIN_FAILURE" })
        return { success: false, error: response.message || "Registration failed" }
      }
    } catch (error) {
      dispatch({ type: "LOGIN_FAILURE" })
      return { success: false, error: API.utils.formatError(error) }
    }
  }

  const logout = async () => {
    try {
      if (state.refreshToken && state.accessToken) {
        await API.auth.logout(state.refreshToken, state.accessToken)
      }
    } catch (error) {
      console.error("Logout API call failed:", error)
    } finally {
      dispatch({ type: "LOGOUT" })
    }
  }

  const updateUser = (userData: Partial<User>) => {
    dispatch({ type: "UPDATE_USER", payload: userData })
  }

  return (
    <AuthContext.Provider
      value={{
        state,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export type { User }
