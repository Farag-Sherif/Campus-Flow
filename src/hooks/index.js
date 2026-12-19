import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const PROFILE_STORAGE_KEY = "cf-profile";

const DEFAULT_PROFILE = {
  name: "Student",
  email: "",
  university: "",
  major: "",
  year: "",
  avatar: "",
};

function readStoredProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function useProfile() {
  const [profile, setProfile] = useState(readStoredProfile);

  useEffect(() => {
    const sync = () => setProfile(readStoredProfile());
    window.addEventListener("cf-profile-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("cf-profile-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const updateProfile = (next) => {
    const merged = { ...readStoredProfile(), ...next };
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      /* storage unavailable */
    }
    setProfile(merged);
    window.dispatchEvent(new Event("cf-profile-updated"));
    return merged;
  };

  return { profile, updateProfile };
}

/* Reusable title hook used by pages */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} — Campus Flow`;
  }, [title]);
}

export function useScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
}
