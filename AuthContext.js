import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getCurrentUser,
  signIn,
  signOut,
  signUp,
  confirmSignUp,
  resetPassword,
  confirmResetPassword,
} from 'aws-amplify/auth';
import { record } from 'aws-amplify/analytics';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      record({ name: 'SessionRestored', attributes: { userId: currentUser.userId } });
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    const result = await signIn({ username, password });
    if (result.isSignedIn) {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      record({ name: 'UserLogin', attributes: { userId: currentUser.userId } });
    }
    return result;
  };

  const logout = async () => {
    if (user) record({ name: 'UserLogout', attributes: { userId: user.userId } });
    await signOut();
    setUser(null);
  };

  const register = async (username, password, email) => {
    return await signUp({
      username,
      password,
      options: { userAttributes: { email } },
    });
  };

  const confirmRegistration = async (username, code) => {
    return await confirmSignUp({ username, confirmationCode: code });
  };

  const forgotPassword = async (username) => {
    return await resetPassword({ username });
  };

  const confirmForgotPassword = async (username, code, newPassword) => {
    return await confirmResetPassword({ username, confirmationCode: code, newPassword });
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, logout, register, confirmRegistration, forgotPassword, confirmForgotPassword }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
