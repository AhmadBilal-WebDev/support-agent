"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  ReactNode,
  useCallback,
  useEffect,
} from "react";
import { Loader } from "@/components/Loader";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import Cookies from "js-cookie";

type User = {
  profilePicture: string | undefined;
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  status: string;
  isEmailVerified: boolean;
  token: string;
};

type AppState = {
  user: User | null;
  isLoading: boolean;
};

enum Theme {
  LIGHT = "light",
  DARK = "dark",
}

type AppAction =
  | { type: "SET_USER"; payload: User }
  | { type: "REMOVE_USER" }
  | { type: "SET_LOADING"; payload: boolean };

const initialState: AppState = {
  user: null, // Always start with null to avoid hydration mismatch
  isLoading: false,
};

const AppContext = createContext<{
  state: AppState;
  theme: Theme;

  updateTheme: (theme: Theme) => void;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_USER":
      if (typeof window !== "undefined") {
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload));

        if (action.payload.token) {
          Cookies.set("Authorization", action.payload.token, {
            expires: 365,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
          });
        }
      }
      return {
        ...state,
        user: action.payload,
      };
    case "REMOVE_USER":
      if (typeof window !== "undefined") {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        Cookies.remove("Authorization", { path: "/" });
      }
      return {
        ...state,
        user: null,
      };
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
      };

    default:
      return state;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
  },
});

const fetchUserProfile = async (token: string): Promise<User> => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/info`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("UNAUTHORIZED");
    }
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  const userData = data.data ?? data;
  const finalUser = { ...userData, token };
  return finalUser;
};

export function AppProviderInternal({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [theme, setTheme] = React.useState<Theme>(Theme.LIGHT);
  const pathname = usePathname();
  useEffect(() => {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("user");
      if (user) {
        try {
          const parsedUser = JSON.parse(user);
          dispatch({ type: "SET_USER", payload: parsedUser });
        } catch (error) {
          console.error("Error parsing user from localStorage:", error);
          localStorage.removeItem("user");
        }
      }
    }
  }, []);

  useEffect(() => {
    if (state.user) {
      localStorage.setItem("user", JSON.stringify(state.user));
      localStorage.setItem("token", state.user.token);
    } else {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    }
  }, [state.user]);

  const updateTheme = useCallback((theme: Theme) => {
    localStorage.setItem("theme", theme);
    setTheme(theme);
  }, []);

  const {
    data: userProfile,
    isLoading: isUserLoading,
    error,
    refetch: refetchUser,
  } = useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("NO_TOKEN");
      return fetchUserProfile(token);
    },
    enabled: typeof window !== "undefined" && !!localStorage.getItem("token"),
    refetchInterval: 30000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    onSuccess: (data: User) => {
      dispatch({ type: "SET_USER", payload: data });
    },
    onError: (error: Error) => {
      console.error("Error fetching user:", error);
      if (error.message === "UNAUTHORIZED") {
        dispatch({ type: "REMOVE_USER" });
      }
    },
  });

  useEffect(() => {
    if (userProfile) {
      const oldUser = JSON.parse(localStorage.getItem("user") || "{}");
      const updatedUser = { ...oldUser, ...userProfile };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      dispatch({ type: "SET_USER", payload: updatedUser });
    }
  }, [userProfile]);

  useEffect(() => {
    if (state.user?.token) {
      refetchUser();
    }
  }, [pathname]);

  const value = {
    state,
    theme,
    updateTheme,
    dispatch,
  };

  return (
    <AppContext.Provider value={value}>
      {state.isLoading && <Loader fullScreen />}
      {children}
    </AppContext.Provider>
  );
}

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProviderInternal>{children}</AppProviderInternal>
    </QueryClientProvider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
