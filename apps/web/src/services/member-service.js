const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export async function fetchProjectMembers(projectId) {
  const response = await fetch(`${API_URL}/projects/${projectId}/members`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to fetch members");
  }

  const result = await response.json();
  return result.data;
}

export async function createMember(projectId, memberData) {
  const response = await fetch(`${API_URL}/projects/${projectId}/members`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(memberData),
    credentials: "include",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to add member");
  }

  const result = await response.json();
  return result.data;
}

export async function updateMember(id, memberData) {
  const response = await fetch(`${API_URL}/members/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(memberData),
    credentials: "include",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to update member");
  }

  const result = await response.json();
  return result.data;
}

export async function deleteMember(id) {
  const response = await fetch(`${API_URL}/members/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to delete member");
  }

  const result = await response.json();
  return result.data;
}
