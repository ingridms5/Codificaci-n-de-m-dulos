const API_URL = "https://j63fpwwj-4000.use2.devtunnels.ms";

export const loginRequest = async (email: string, password: string) => {
  const resp = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!resp.ok) throw await resp.json();

  return resp.json();
};

export const registerRequest = async (data: {
  fullname: string;
  email: string;
  password: string;
  birthdate: string;
}) => {

  const resp = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

 
 

  if (!resp.ok) throw await resp.json();
   return resp.json();
};
