import { createContext, useContext, useMemo, useState } from "react";

const STORAGE_KEY = "chenesa_user_profile";
const UserContext = createContext(null);

function readStored() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function UserProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    const stored = readStored();
    return {
      avatarUrl: stored.avatarUrl || "",
      name: stored.name || "Daniel Elephant",
    };
  });

  const updateProfile = (patch) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage full/unavailable — non-fatal */
      }
      return next;
    });
  };

  const setAvatarUrl = (avatarUrl) => updateProfile({ avatarUrl });

  const value = useMemo(
    () => ({
      avatarUrl: profile.avatarUrl,
      name: profile.name,
      setAvatarUrl,
      updateProfile,
    }),
    [profile]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used inside <UserProvider>");
  return ctx;
}