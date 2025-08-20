import React, { Component } from "react";
import actionApi from "../actionApi/actionApi.js";

class Signup extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      lastname: "",
      email: "",
      id_admin: "",
      password: "",
      confirm_password: "",
      error: "",
    };
  }

  componentDidMount() {
    setTimeout(() => {
      const container = document.getElementById("container");
      if (container) {
        container.classList.add("sign-up");
      }
    }, 200);
  }

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { name, lastname, email, id_admin, password, confirm_password } = this.state;
    if (!name || !lastname || !email || !password || !confirm_password) {
      this.setState({ error: "Todos los campos son obligatorios" });
      return;
    }
    if (password !== confirm_password) {
      this.setState({ error: "Las contraseñas no coinciden" });
      return;
    }
    // Validación de email único e id_empleado único (simulada en frontend)
    // Aquí podrías hacer una petición para obtener los usuarios y validar, pero como es fake, lo haremos tras la respuesta
    actionApi
      .signup(name, lastname, email, id_admin, password)
      .then((response) => {
        const data = response.data?.data?.signup;
        if (data && data.message === "registro exitoso") {
          alert("Usuario registrado exitosamente");
          window.location.href = "/login";
        } else {
          this.setState({ error: data?.message || "Error en registro" });
        }
      })
      .catch((e) => {
        this.setState({ error: "Error en registro" });
        console.error(e);
      });
  };

  toggle = () => {
    const formContainer = document.querySelector(".glass-form-container");
    if (formContainer) {
      formContainer.classList.add("form-exit");
    }
    setTimeout(() => {
      const container = document.getElementById("container");
      if (container) {
        container.classList.add("sign-in");
        container.classList.remove("sign-up");
      }
    }, 100);
    setTimeout(() => {
      window.location.href = "/login";
    }, 600);
  };

  render() {
    const {
      name,
      lastname,
      email,
      id_admin,
      password,
      confirm_password,
      error,
    } = this.state;
    return (
      <div id="container" className="container">
        {/* FORM SECTION */}
        <div className="row">
          {/* SIGN UP - LEFT SIDE */}
          <div
            className="col align-items-center flex-col sign-up"
            style={{
              width: "50%",
              justifyContent: "flex-start",
              alignSelf: "center",
              display: "flex",
            }}
          >
            <div className="form-wrapper align-items-center">
              <div className="glass-form-container register">
                <div className="glass-form-header">
                  <div className="glass-camera-icon">
                    <i className="bx bx-user-plus"></i>
                  </div>
                  <h2 className="glass-form-title">Crear una cuenta</h2>
                  <p className="glass-form-subtitle">Unete hoy</p>
                </div>
                {error && <div className="glass-error-message">{error}</div>}
                <form onSubmit={this.handleSubmit}>
                  <div className="glass-input-group">
                    <i className="bx bxs-user"></i>
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={name}
                      onChange={this.handleInputChange}
                      required
                    />
                  </div>
                  <div className="glass-input-group">
                    <i className="bx bxs-user"></i>
                    <input
                      type="text"
                      name="lastname"
                      placeholder="Lastname"
                      value={lastname}
                      onChange={this.handleInputChange}
                      required
                    />
                  </div>
                  <div className="glass-input-group">
                    <i className="bx bx-mail-send"></i>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={email}
                      onChange={this.handleInputChange}
                      required
                    />
                  </div>
                  <div className="glass-input-group">
                    <i className="bx bx-id-card"></i>
                    <input
                      type="text"
                      name="id_admin"
                      placeholder="ID Employee (optional)"
                      value={id_admin}
                      onChange={this.handleInputChange}
                    />
                  </div>
                  <div className="glass-input-group">
                    <i className="bx bxs-lock-alt"></i>
                    <input
                      type="password"
                      name="password"
                      placeholder="Password"
                      value={password}
                      onChange={this.handleInputChange}
                      required
                    />
                  </div>
                  <div className="glass-input-group">
                    <i className="bx bxs-lock-alt"></i>
                    <input
                      type="password"
                      name="confirm_password"
                      placeholder="Confirm Password"
                      value={confirm_password}
                      onChange={this.handleInputChange}
                      required
                    />
                  </div>
                  <button type="submit" className="glass-submit-btn">
                    Registrarse
                  </button>
                </form>
                <div className="glass-form-footer">
                  <p>
                    <span>¿Ya tienes una cuenta? </span>
                    <span className="glass-form-link" onClick={this.toggle}>
                      Iniciar sesión aquí
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* END SIGN UP */}
        </div>
        {/* END FORM SECTION */}
        {/* CONTENT SECTION */}
        <div className="row content-row">
          {/* SIGN IN CONTENT */}
          <div className="col align-items-center flex-col">
            <div className="text sign-in">
              <h2>Bienvenido</h2>
            </div>
            <div className="img sign-in"></div>
          </div>
          {/* END SIGN IN CONTENT */}
          {/* SIGN UP CONTENT */}
          <div className="col align-items-center flex-col">
            <div className="img sign-up"></div>
            <div className="text sign-up">
              <h2>Unete hoy</h2>
            </div>
          </div>
          {/* END SIGN UP CONTENT */}
        </div>
        {/* END CONTENT SECTION */}
      </div>
    );
  }
}

export default Signup;
