const API_BASE_URL = `http://localhost:${import.meta.env.VITE_BACKEND_PORT}`;

export const loginSuperAdmin = async (email: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/auth/login/superadmin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });
  console.log('Fetch status:', response.status, response.statusText);
  return response.json();
};