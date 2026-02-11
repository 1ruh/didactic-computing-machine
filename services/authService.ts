import { User } from '../types';

const USERS_STORAGE_KEY = 'roflex_users_db_v1';
const SESSION_STORAGE_KEY = 'roflex_session_v1';

// Simulate network delay for realism
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  /**
   * Log in an existing user
   */
  async login(email: string, password: string): Promise<User> {
    await delay(800); // Simulate API latency
    
    const usersStr = localStorage.getItem(USERS_STORAGE_KEY);
    const users = usersStr ? JSON.parse(usersStr) : {};
    
    // Case insensitive email check
    const userKey = Object.keys(users).find(k => k.toLowerCase() === email.toLowerCase());
    const user = userKey ? users[userKey] : null;
    
    if (!user) {
      throw new Error("No account found with this email.");
    }
    
    if (user.password !== password) {
      throw new Error("Incorrect password.");
    }
    
    const sessionUser: User = {
      id: user.id,
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl
    };
    
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
    return sessionUser;
  },

  /**
   * Register a new user
   */
  async signup(name: string, email: string, password: string): Promise<User> {
    await delay(1000); // Simulate API latency
    
    const usersStr = localStorage.getItem(USERS_STORAGE_KEY);
    const users = usersStr ? JSON.parse(usersStr) : {};
    
    // Check if email exists
    const emailExists = Object.keys(users).some(k => k.toLowerCase() === email.toLowerCase());
    
    if (emailExists) {
      throw new Error("Account already exists with this email.");
    }
    
    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password, // In a real production app, never store plain text passwords!
      createdAt: Date.now()
    };
    
    users[email] = newUser;
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    
    const sessionUser: User = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    };
    
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
    return sessionUser;
  },

  /**
   * Destroy session
   */
  logout() {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  },

  /**
   * Get current session
   */
  getCurrentUser(): User | null {
    const sessionStr = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!sessionStr) return null;
    try {
      return JSON.parse(sessionStr);
    } catch {
      return null;
    }
  }
};
