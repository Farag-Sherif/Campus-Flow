import api from "./api";

function stripPassword(user) {
  if (!user) return null;
  const { password: _, ...safeUser } = user;
  return safeUser;
}

export async function loginUser(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const { data } = await api.get("/users", {
    params: { email: normalizedEmail },
  });

  const matched = Array.isArray(data) ? data[0] : null;
  if (!matched || matched.password !== password) {
    throw new Error("Invalid email or password.");
  }

  return stripPassword(matched);
}

export async function registerUser({
  name,
  email,
  password,
  university = "",
  major = "",
  year = "",
}) {
  const normalizedEmail = email.trim().toLowerCase();
  const { data: existing } = await api.get("/users", {
    params: { email: normalizedEmail },
  });

  if (Array.isArray(existing) && existing.length > 0) {
    throw new Error("An account with this email already exists.");
  }

  const { data: created } = await api.post("/users", {
    name: name.trim(),
    email: normalizedEmail,
    password,
    university: university.trim(),
    major: major.trim(),
    year: year.trim(),
    avatar: "",
  });

  return stripPassword(created);
}

export async function updateUserProfile(id, updates) {
  const { data: updated } = await api.patch(`/users/${id}`, updates);
  return stripPassword(updated);
}
