const login = async (email, password) => {
  const response = await fetch("https://api.digitalcollege.edu.pe/api/auth/login-app", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, rememberMe: false }),
  });
  const data = await response.json();
  return data.token;
};
