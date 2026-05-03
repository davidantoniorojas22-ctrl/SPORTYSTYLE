let auth0Client;

async function initAuth() {
  auth0Client = await createAuth0Client({
    domain: "TU_DOMINIO",
    clientId: "TU_CLIENT_ID"
  });

  const isAuthenticated = await auth0Client.isAuthenticated();

  if (isAuthenticated) {
    const user = await auth0Client.getUser();
    document.getElementById("user-info").innerText =
      `Bienvenido ${user.name}`;
  }
}

async function login() {
  await auth0Client.loginWithRedirect();
}

async function logout() {
  sessionStorage.clear();
  await auth0Client.logout({
    returnTo: window.location.origin
  });
}

initAuth();
