import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { PageStateMap } from '../api/types/common';
import type { User } from '../api/types/user';

interface AppStateContextValue {
  user: User | null;
  pageState: PageStateMap;
  login: (user: User) => void;
  logout: () => void;
  setPageState: (pageKey: string, key: string, value: unknown) => void;
  getPageState: (pageKey: string) => Record<string, unknown>;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);
const USER_STORAGE_KEY = 'ai_camera_user';

// 앱 전역 상태(사용자 정보 + 페이지 상태 전달값)를 저장하는 Provider입니다.
export const AppStateProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [pageState, setPageStateObject] = useState<PageStateMap>({});

  // 앱 사용자 정보를 로컬스토리지에 저장해 앱 재시작에도 유지합니다.
  useEffect(() => {
    const saved = localStorage.getItem(USER_STORAGE_KEY);
    if (saved) {
      try {
        setUser(JSON.parse(saved) as User);
      } catch (error) {
        console.error('사용자 정보 파싱 오류:', error);
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  }, [user]);

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const setPageState = (pageKey: string, key: string, value: unknown) => {
    setPageStateObject((prev) => ({
      ...prev,
      [pageKey]: { ...(prev[pageKey] ?? {}), [key]: value },
    }));
  };

  const getPageState = (pageKey: string) => pageState[pageKey] ?? {};

  const value = useMemo(
    () => ({ user, pageState, login, logout, setPageState, getPageState }),
    [user, pageState],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export const useAppState = (): AppStateContextValue => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState는 AppStateProvider 내부에서만 사용할 수 있습니다.');
  }
  return context;
};
