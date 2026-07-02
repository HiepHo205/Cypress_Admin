export const AUTH_MUTATIONS = {
  login: `mutation Login($email: String!, $password: String!) { login(email: $email, password: $password) { token user { id email name } } }`,
};
