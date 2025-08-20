// In-memory users array
const users = [
  {
    id: "1",
    name: "Lalo",
    lastname: "Francisco Garcia",
    email: "lalo.francisco@gmail.com",
    id_admin: "EMP001",
    password: "123",
    active: 1,
    current_role: "admin",
    last_access: null,
  },
  {
    id: "2",
    name: "Ana",
    lastname: "Martinez Lopez",
    email: "ana.martinez@gmail.com",
    id_admin: "EMP002",
    password: "abc123",
    active: 1,
    current_role: "admin",
    last_access: null,
  },
  {
    id: "3",
    name: "Juan",
    lastname: "Perez Garcia",
    email: "juan.perez@gmail.com",
    id_admin: "EMP003",
    password: "12348",
    active: 1,
    current_role: "admin",
    last_access: null,
  },
  {
    id: "4",
    name: "Maria",
    lastname: "Garcia Lopez",
    email: "maria.garcia@gmail.com",
    id_admin: "EMP004",
    password: "888",
    active: 1,
    current_role: "admin",
    last_access: null,
  },
  {
    id: "5",
    name: "Pedro",
    lastname: "Garcia Lopez",
    email: "pedro.garcia@gmail.com",
    id_admin: "EMP005",
    password: "123",
    active: 1,
    current_role: "admin",
    last_access: null,
  },
];

// Login function
const login = async ({ name, email, password }) => {
  const user = users.find(
    (u) => u.email === email && u.password === password && u.name === name
  );
  if (user) {
    user.last_access = new Date().toISOString();
    return {
      id: user.id,
      name: user.name,
      lastname: user.lastname,
      email: user.email,
      id_admin: user.id_admin,
      active: user.active,
      current_role: user.current_role,
      last_access: user.last_access,
      message: "Inicio de sesion exitoso",
    };
  } else {
    return { message: "Usuario, nombre o contraseña incorrectos" };
  }
};

// Signup function
const signup = async ({ name, lastname, email, id_admin, password }) => {
  // Check if user already exists by email
  const exists = users.some((u) => u.email === email);
  if (exists) {
    return { message: "El correo ya está registrado", id: null };
  }
  // Check if id_empleado is unique (if provided)
  if (id_admin && users.some((u) => u.id_admin === id_admin)) {
    return { message: "El ID de empleado ya está registrado", id: null };
  }
  // Create new user
  const newUser = {
    id: (users.length + 1).toString(),
    name,
    lastname,
    email,
    id_admin: id_admin || null,
    password,
    active: 1,
    current_role: "admin",
    last_access: null,
  };
  users.push(newUser);
  return { message: "registro exitoso", id: newUser.id };
};

module.exports = {
  login,
  signup,
};
