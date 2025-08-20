const actions = require("../actions/userActions");

const signup = async (_, { name, lastname, email, id_admin, password }) => {
  const signup_data = await actions.signup({
    name,
    lastname,
    email,
    id_admin,
    password,
  });
  return signup_data;
};

module.exports = {
  signup,
};