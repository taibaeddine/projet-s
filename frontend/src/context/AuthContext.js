import { createContext, useEffect, useState } from 'react';
import client from '../api/client';

const TOKEN_KEY = 'roadmap_token';
const USER_KEY = 'roadmap_user';

export const AuthContext = createContext(null);

function readStoredUser() {
  const storedUser = localStorage.getItem(USER_KEY);

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch (error) {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(readStoredUser);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));

  useEffect(() => {
    let isMounted = true;

    if (!token) {
      setLoading(false);
      return undefined;
    }

    client.get('/user')
      .then(({ data }) => {
        if (!isMounted) {
          return;
        }

        setUser(data);
        localStorage.setItem(USER_KEY, JSON.stringify(data));
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }

        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setToken(null);
        setUser(null);
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [token]);

  async function register(payload) {
    const { data } = await client.post('/register', payload);

    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);

    return data;
  }

  async function login(payload) {
    const { data } = await client.post('/login', payload);

    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);

    return data;
  }

  async function logout() {
    try {
      await client.post('/logout');
    } catch (error) {
      // Ignore API logout errors and clear the local session either way.
    }

    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{
      token,
      user,
      loading,
      isAuthenticated: Boolean(token),
      register,
      login,
      logout,
    }}
    >
      {children}
    </AuthContext.Provider>
  );
}
