import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  User 
} from 'firebase/auth';
import { auth } from '@/src/lib/firebase';
import { firestoreService } from '@/src/lib/firestoreService';

interface AuthContextType {
  user: User | null | { isGuest: boolean };
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  guestLogin: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null | { isGuest: boolean }>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u);
      } else {
        // Only clear if not guest
        setUser(prev => (prev && 'isGuest' in prev) ? prev : null);
      }
      setLoading(false);
      if (u) {
        firestoreService.testConnection();
      }
    });
    return unsubscribe;
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
      // Fallback for iframe environments
      alert("Sign-in popup may be blocked. Try opening in a new tab or use Guest Access.");
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const guestLogin = () => {
    setUser({ isGuest: true });
    setLoading(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, guestLogin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
