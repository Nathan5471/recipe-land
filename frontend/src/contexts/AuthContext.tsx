import { createContext, useContext, useState } from "react";
import { getMe, logout } from "../utils/AuthAPIHandler";

interface AuthContextType {
  user: { id: number; username: string } | null | undefined;
  getUser: () => void;
  logoutUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<{ id: number; username: string } | null>();

  const getUser = async () => {
    try {
      const userData = await getMe();
      setUser(userData);
    } catch (error) {
      console.error("Error fetching user:", error);
      setUser(null);
    }
  };

  const logoutUser = async () => {
    setUser(null);
    try {
      await logout();
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const contextValue: AuthContextType = { user, getUser, logoutUser };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("userAuth must be used within an AuthProvider");
  }
  return context;
};
