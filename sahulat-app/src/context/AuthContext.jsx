import { createContext, useContext, useEffect, useState } from 'react'
import { auth, db } from '../lib/firebase'
import { onAuthStateChanged, signOut as fbSignOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'

const AuthContext = createContext({})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = async (uid) => {
    const snap = await getDoc(doc(db, 'profiles', uid))
    if (snap.exists()) setProfile({ id: snap.id, ...snap.data() })
    else setProfile(null)
    setLoading(false)
  }

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      if (currentUser) fetchProfile(currentUser.uid)
      else {
        setProfile(null)
        setLoading(false)
      }
    })
    return () => unsub()
  }, [])

  const signOut = () => fbSignOut(auth)

  return (
    <AuthContext.Provider value={{ user, profile, loading, fetchProfile, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
