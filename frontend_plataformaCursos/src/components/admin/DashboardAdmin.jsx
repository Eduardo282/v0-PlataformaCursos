import React, { Component } from "react";
import ReactDOM from "react-dom";
import { withRouter } from "../utils/withRouter.jsx";
import {
  FaChevronRight,
  FaChevronLeft,
  FaUserCircle,
  FaBell,
  FaCog,
  FaSignOutAlt,
  FaQuestionCircle,
  FaTachometerAlt,
  FaUsers,
  FaBook,
  FaUserGraduate,
  FaCalendarAlt,
  FaStar,
  FaChevronDown, // <-- Agrego el ícono de flecha abajo
} from "react-icons/fa";
import { LineChart } from "@mui/x-charts";

class DashboardAdmin extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hora: new Date(),
      sidebarOpen: false,
      anuncioIndex: 0,
      anuncios: [
        {
          avatar: "https://randomuser.me/api/portraits/women/44.jpg",
          nombre: "Admin Plataforma",
          texto:
            "¡Bienvenido al panel de administración! Aquí podrás gestionar todos los aspectos de la plataforma.",
          badge: null,
        },
        {
          avatar: "https://randomuser.me/api/portraits/men/32.jpg",
          nombre: "Soporte Técnico",
          texto:
            "Mantenimiento programado: El sistema estará en mantenimiento el 15/07/2024 de 2:00am a 4:00am.",
          badge: "5★",
        },
        {
          avatar: "https://randomuser.me/api/portraits/lego/2.jpg",
          nombre: "Equipo de Desarrollo",
          texto:
            "Nueva función: Ahora puedes exportar reportes en PDF desde la sección de cursos.",
          badge: null,
        },
      ],
      statsIndex: 0,
      statsCards: [
        {
          icon: (
            <FaBook size={32} style={{ color: "#877267", marginBottom: 10 }} />
          ),
          label: "Total Cursos",
          value: 6,
        },
        {
          icon: (
            <FaUserGraduate
              size={32}
              style={{ color: "#2176bd", marginBottom: 10 }}
            />
          ),
          label: "Total Estudiantes",
          value: 341,
        },
        {
          icon: (
            <FaCalendarAlt
              size={32}
              style={{ color: "#957D70", marginBottom: 10 }}
            />
          ),
          label: "Eventos Programados",
          value: 3,
        },
        {
          icon: (
            <FaStar size={32} style={{ color: "#FFD700", marginBottom: 10 }} />
          ),
          label: "Rating Promedio",
          value: 4.7,
        },
      ],
      modulosDropdownOpen: false, // <-- Estado para el dropdown
      modulosDropdownCoords: { top: 0, left: 0 },
    };
    this.handleSidebarOpen = this.handleSidebarOpen.bind(this);
    this.handleSidebarClose = this.handleSidebarClose.bind(this);
    this.handleLogout = this.handleLogout.bind(this);
    this.handlePrevAnuncio = this.handlePrevAnuncio.bind(this);
    this.handleNextAnuncio = this.handleNextAnuncio.bind(this);
    this.nextStatsCard = this.nextStatsCard.bind(this);
    this.toggleModulosDropdown = this.toggleModulosDropdown.bind(this);
    this.handleClickOutsideDropdown = this.handleClickOutsideDropdown.bind(this);
    this.modulosButtonRef = React.createRef();
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ hora: new Date() });
    }, 1000);
    this.statsInterval = setInterval(this.nextStatsCard, 3000);
    document.addEventListener("mousedown", this.handleClickOutsideDropdown);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
    clearInterval(this.statsInterval);
    document.removeEventListener("mousedown", this.handleClickOutsideDropdown);
  }

  handleClickOutsideDropdown(event) {
    if (this.state.modulosDropdownOpen && this.modulosButtonRef.current && !this.modulosButtonRef.current.contains(event.target)) {
      this.setState({ modulosDropdownOpen: false });
    }
  }

  handleSidebarOpen() {
    this.setState({ sidebarOpen: true });
  }

  handleSidebarClose() {
    this.setState({ sidebarOpen: false });
  }

  handleLogout() {
    window.location.href = "/login";
  }

  handlePrevAnuncio() {
    this.setState((prev) => ({
      anuncioIndex:
        (prev.anuncioIndex - 1 + prev.anuncios.length) % prev.anuncios.length,
    }));
  }
  handleNextAnuncio() {
    this.setState((prev) => ({
      anuncioIndex: (prev.anuncioIndex + 1) % prev.anuncios.length,
    }));
  }

  nextStatsCard() {
    this.setState((prev) => ({
      statsIndex: (prev.statsIndex + 1) % prev.statsCards.length,
    }));
  }

  toggleModulosDropdown() {
    if (!this.state.modulosDropdownOpen && this.modulosButtonRef.current) {
      const rect = this.modulosButtonRef.current.getBoundingClientRect();
      this.setState({
        modulosDropdownOpen: true,
        modulosDropdownCoords: { top: rect.bottom + window.scrollY, left: rect.left + window.scrollX },
      });
    } else {
      this.setState({ modulosDropdownOpen: false });
    }
  }

  render() {
    const user = this.props.router?.location?.state?.user || this.props.user;
    const { hora, sidebarOpen } = this.state;
    const { statsIndex, statsCards } = this.state;
    return (
      <>
        {/* Sidebar oculto y pestaña, fuera del flujo principal */}
        <div>
          {/* Overlay oscuro cuando sidebar está abierto */}
          {sidebarOpen && (
            <div
              className="sidebar-overlay"
              onClick={this.handleSidebarClose}
            ></div>
          )}
          {/* Pestaña para abrir sidebar */}
          {!sidebarOpen && (
            <div
              className="sidebar-tab"
              onClick={this.handleSidebarOpen}
              title="Haz click para mostrar el panel admin"
            >
              <FaChevronRight size={22} style={{ marginBottom: 6 }} />
              <span
                style={{
                  writingMode: "vertical-rl",
                  fontWeight: 600,
                  letterSpacing: 2,
                  fontSize: 15,
                }}
              >
                Admin
              </span>
            </div>
          )}
          {/* Sidebar */}
          <div className={`sidebar-admin${sidebarOpen ? " open" : ""}`}>
            <div className="sidebar-header">
              <FaUserCircle
                size={48}
                style={{ color: "#957D70", marginBottom: 8 }}
              />
              <div style={{ fontWeight: 700, fontSize: 18, color: "#222" }}>
                {user?.name || "Admin"}
              </div>
              <div style={{ color: "#888", fontSize: 14, marginBottom: 12 }}>
                {user?.email || "admin@mail.com"}
              </div>
              <button
                className="sidebar-close"
                onClick={this.handleSidebarClose}
                title="Cerrar panel"
              >
                <FaChevronLeft size={20} />
              </button>
            </div>
            <div className="sidebar-section">
              <div className="sidebar-link">
                <FaTachometerAlt /> <span>Dashboard</span>
              </div>
              <div className="sidebar-link">
                <FaUsers /> <span>Usuarios</span>
              </div>
              <div className="sidebar-link">
                <FaBook /> <span>Cursos</span>
              </div>
              <div className="sidebar-link">
                <FaCog /> <span>Configuración</span>
              </div>
            </div>
            <div className="sidebar-section">
              <div className="sidebar-link">
                <FaBell /> <span>Notificaciones</span>{" "}
                <span className="sidebar-badge">2</span>
              </div>
              <div className="sidebar-link">
                <FaQuestionCircle /> <span>Ayuda</span>
              </div>
            </div>
            <div className="sidebar-section sidebar-status">
              <span className="sidebar-dot online"></span> <span>Online</span>
            </div>
            <div className="sidebar-section">
              <button className="sidebar-logout" onClick={this.handleLogout}>
                <FaSignOutAlt style={{ marginRight: 8 }} /> Cerrar sesión
              </button>
            </div>
          </div>
        </div>
        {/* Contenido principal del dashboard */}
        <div style={{ minHeight: "100vh", background: "#DFDDE2" }}>
          {/* Navbar Glassmorphism Sticky Full Width con sombra y detalles café */}
          <nav
            style={{
              position: "sticky",
              top: 0,
              left: 0,
              width: "100%",
              zIndex: 100,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "1.2rem 2.5rem",
              boxSizing: "border-box",
              borderRadius: 0,
              background: "rgba(0, 0, 0, 0.25)", // efecto cristal
              boxShadow:
                "0 12px 32px 0 rgba(0,0,0,0.22), 0 2px 8px 0 rgba(0,0,0,0.07), 0 1.5px 0 0 rgba(255,255,255,0.18) inset, 0 -1.5px 0 0 rgba(255,255,255,0.10) inset",
              backdropFilter: "blur(5px)",
              WebkitBackdropFilter: "blur(5px)",
              color: "#222",
              margin: 0,
              maxWidth: "100%",
              minHeight: 80,
              borderTop: "1.5px solid rgba(255,255,255,0.45)",
              borderBottom: "2.5px solid rgba(255,255,255,0.22)",
              borderLeft: 0,
              borderRight: 0,
              outline: "none",
              clipPath:
                "polygon(0% 0%, 100% 0%, 100% 70%, 95% 75%, 90% 80%, 85% 82%, 80% 83%, 75% 82%, 70% 80%, 65% 77%, 60% 73%, 55% 68%, 50% 65%, 45% 68%, 40% 73%, 35% 77%, 30% 80%, 25% 82%, 20% 83%, 15% 82%, 10% 80%, 5% 75%, 0% 70%)",
            }}
          >
            {/* Sección izquierda: enlaces */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                flex: 1,
              }}
            >
              <span
                style={{
                  fontWeight: 700,
                  fontSize: 22,
                  letterSpacing: 1,
                  color: "#222",
                }}
              >
                ExpertPath
              </span>
              <span
                style={{
                  marginLeft: 28,
                  background: "#f7f7f7",
                  borderRadius: 10,
                  padding: "4px 16px",
                  color: "#222",
                  fontWeight: 600,
                  fontSize: 15,
                  boxShadow: "none",
                  border: "1px solid #ececec",
                }}
              >
                Admin
              </span>
              <div style={{ position: "relative" }}>
                <button
                  ref={this.modulosButtonRef}
                  className="navbar-link"
                  style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", fontWeight: 600, fontSize: 16 }}
                  onClick={this.toggleModulosDropdown}
                >
                  Módulos <FaChevronDown style={{ marginLeft: 2, fontSize: 14 }} />
                </button>
                {this.state.modulosDropdownOpen && ReactDOM.createPortal(
                  <div
                    style={{
                      position: "fixed",
                      top: this.state.modulosDropdownCoords.top,
                      left: this.state.modulosDropdownCoords.left,
                      background: "#fff",
                      boxShadow: "0 4px 16px #0002",
                      borderRadius: 10,
                      minWidth: 210,
                      zIndex: 2000,
                      padding: "8px 0",
                      border: "1.5px solid #ececec",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <a href="#" className="navbar-link dropdown-link">Certificaciones</a>
                    <a href="#" className="navbar-link dropdown-link">Evidencias</a>
                    <a href="#" className="navbar-link dropdown-link">Reportes y Métricas</a>
                    <a href="#" className="navbar-link dropdown-link">Expedientes</a>
                    <a href="#" className="navbar-link dropdown-link">Cumplimiento STPS</a>
                  </div>,
                  document.body
                )}
              </div>
              <a href="#" className="navbar-link">
                Cursos
              </a>
              <a href="#" className="navbar-link">
                Usuarios
              </a>
            </div>
            {/* Sección central: logo negro centrado */}
            <div
              style={{
                flex: 1,
                display: "flex",
                justifyContent: "center",
                marginBottom: 30,
                marginRight: 200,
              }}
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                alt="Logo"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 50,
                  boxShadow: "none",
                  filter: "none",
                  background: "none",
                }}
              />
            </div>
            {/* Sección derecha: usuario, hora, logout, versión */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                flex: 1,
                justifyContent: "flex-end",
                position: "relative",
              }}
            >
              <span style={{ fontWeight: 600, color: "#222", fontSize: 16 }}>
                {user?.name}
              </span>
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="avatar"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  boxShadow: "none",
                  border: "1.5px solid #ececec",
                }}
              />
              <span
                style={{
                  marginLeft: 18,
                  fontWeight: 500,
                  color: "#222",
                  fontSize: 15,
                }}
              >
                {hora.toLocaleTimeString()}
              </span>
              <button
                style={{
                  marginLeft: 24,
                  background: "#957D70",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "7px 18px",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                  boxShadow: "0 1px 4px #0001",
                  transition: "background 0.2s, color 0.2s",
                }}
                onClick={this.handleLogout}
              >
                Cerrar sesión
              </button>
              {/* Versión del software, sutil */}
              <span
                style={{
                  marginLeft: 28,
                  fontSize: 15,
                  color: "#213547",
                  fontWeight: 700,
                  background: "#f7f7f7",
                  borderRadius: 8,
                  padding: "4px 14px",
                  border: "1px solid #ececec",
                  boxShadow: "0 1px 4px #0001",
                  alignSelf: "center",
                  letterSpacing: 1,
                }}
              >
                v0
              </span>
            </div>
          </nav>
          {/* Dashboard Content minimalista */}
          <div
            style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem 1rem" }}
          >
            <h2 style={{ color: "#222", fontWeight: 700, marginBottom: 8 }}>
              Panel de Administración
            </h2>
            <p style={{ color: "#444", marginBottom: 32 }}>
              Gestiona cursos, usuarios y contenido de la plataforma
            </p>
            {/* Stats */}
            <div className="stats-marquee">
              <div className="stats-marquee-track">
                {this.state.statsCards
                  .concat(this.state.statsCards)
                  .map((card, i) => (
                    <div
                      key={i}
                      className="dashboard-stats-panel"
                      style={{ minWidth: 260, maxWidth: 320, margin: "0 12px" }}
                    >
                      {card.icon}
                      <div style={{ color: "#222", fontWeight: 600 }}>
                        {card.label}
                      </div>
                      <div style={{ fontSize: 32, fontWeight: 700 }}>
                        {card.value}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
            {/* Recent Courses */}
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 2 }}>
                <h3
                  style={{ color: "#222", fontWeight: 600, marginBottom: 16 }}
                >
                  Cursos Recientes
                </h3>
                <div className="curso-card-3d" tabIndex={0}>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 16 }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=facearea&w=64&h=64"
                      alt="curso"
                      style={{ width: 48, height: 48, borderRadius: 8 }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, color: "#222" }}>
                        Fundamentos de Liderazgo Empresarial
                      </div>
                      <div style={{ color: "#888", fontSize: 14 }}>
                        Liderazgo · 156 estudiantes · $0
                      </div>
                    </div>
                  </div>
                </div>
                <div className="curso-card-3d" tabIndex={0}>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 16 }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=facearea&w=64&h=64"
                      alt="curso"
                      style={{ width: 48, height: 48, borderRadius: 8 }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, color: "#222" }}>
                        Marketing Digital para Empresas
                      </div>
                      <div style={{ color: "#888", fontSize: 14 }}>
                        Marketing · 67 estudiantes · $1,900
                      </div>
                    </div>
                  </div>
                </div>
                {/* Add more cards for scroll */}
                {[
                  {
                    nombre: "Introducción a Python",
                    categoria: "Programación",
                    estudiantes: 120,
                    precio: 0,
                    img: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=facearea&w=64&h=64",
                  },
                  {
                    nombre: "Marketing Digital para Empresas",
                    categoria: "Marketing",
                    estudiantes: 67,
                    precio: 1900,
                    img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=facearea&w=64&h=64",
                  },
                  {
                    nombre: "Liderazgo Empresarial",
                    categoria: "Liderazgo",
                    estudiantes: 156,
                    precio: 0,
                    img: "https://randomuser.me/api/portraits/lego/1.jpg",
                  },
                  {
                    nombre: "Diseño Gráfico Básico",
                    categoria: "Diseño",
                    estudiantes: 89,
                    precio: 1200,
                    img: "https://randomuser.me/api/portraits/lego/2.jpg",
                  },
                  {
                    nombre: "Excel para Negocios",
                    categoria: "Ofimática",
                    estudiantes: 210,
                    precio: 800,
                    img: "https://randomuser.me/api/portraits/lego/3.jpg",
                  },
                  {
                    nombre: "Fotografía Profesional",
                    categoria: "Fotografía",
                    estudiantes: 54,
                    precio: 1500,
                    img: "https://randomuser.me/api/portraits/lego/4.jpg",
                  },
                  {
                    nombre: "Inglés Intermedio",
                    categoria: "Idiomas",
                    estudiantes: 134,
                    precio: 0,
                    img: "https://randomuser.me/api/portraits/lego/5.jpg",
                  },
                  {
                    nombre: "Gestión de Proyectos Ágiles",
                    categoria: "Proyectos",
                    estudiantes: 77,
                    precio: 2000,
                    img: "https://randomuser.me/api/portraits/lego/6.jpg",
                  },
                  {
                    nombre: "Contabilidad Básica",
                    categoria: "Finanzas",
                    estudiantes: 98,
                    precio: 900,
                    img: "https://randomuser.me/api/portraits/lego/7.jpg",
                  },
                  {
                    nombre: "Desarrollo Web con React",
                    categoria: "Programación",
                    estudiantes: 143,
                    precio: 2500,
                    img: "https://randomuser.me/api/portraits/lego/8.jpg",
                  },
                ].map((curso, i) => (
                  <div key={i} className="curso-card-3d" tabIndex={0}>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 16 }}
                    >
                      <img
                        src={curso.img}
                        alt="curso"
                        style={{ width: 48, height: 48, borderRadius: 8 }}
                      />
                      <div>
                        <div style={{ fontWeight: 600, color: "#222" }}>
                          {curso.nombre}
                        </div>
                        <div style={{ color: "#888", fontSize: 14 }}>
                          {curso.categoria} · {curso.estudiantes} estudiantes ·
                          ${curso.precio}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Chart/Events */}
              <div style={{ flex: 1 }}>
                <h3
                  style={{ color: "#222", fontWeight: 600, marginBottom: 16 }}
                >
                  Próximos Eventos
                </h3>
                <div className="evento-flip-card" tabIndex={0}>
                  <div className="evento-flip-card-inner">
                    <div className="evento-flip-card-front">
                      <div style={{ fontWeight: 600, color: "#222" }}>
                        Conferencia: Futuro del Trabajo Post-COVID
                      </div>
                      <div style={{ color: "#888", fontSize: 14 }}>
                        Auditorio Central CDMX · 2/19/2024
                      </div>
                      <div
                        style={{
                          color: "#213547",
                          fontWeight: 600,
                          marginTop: 8,
                        }}
                      >
                        156/200 cupos
                      </div>
                    </div>
                    <div className="evento-flip-card-back">
                      <img
                        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=400&h=110"
                        alt="Evento"
                      />
                    </div>
                  </div>
                </div>
                <div className="evento-flip-card" tabIndex={0}>
                  <div className="evento-flip-card-inner">
                    <div className="evento-flip-card-front">
                      <div style={{ fontWeight: 600, color: "#222" }}>
                        Webinar: Actualización Fiscal 2024
                      </div>
                      <div style={{ color: "#888", fontSize: 14 }}>
                        Online · 2/24/2024
                      </div>
                      <div
                        style={{
                          color: "#213547",
                          fontWeight: 600,
                          marginTop: 8,
                        }}
                      >
                        287/500 cupos
                      </div>
                    </div>
                    <div className="evento-flip-card-back">
                      <img
                        src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=400&h=110"
                        alt="Evento"
                      />
                    </div>
                  </div>
                </div>
                {/* Placeholder for a chart/animation */}
                {/* Busco la sección 'Gráfica de Inscripciones' y reemplazo el SVG por el AreaChart funcional: */}
                <div
                  style={{
                    background: "#e7e5eb",
                    borderRadius: 12,
                    padding: 16,
                    marginTop: 32,
                    textAlign: "center",
                    boxShadow: "0 4px 16px #00000055, 0 1px 4px #0001 inset",
                  }}
                >
                  <span
                    style={{
                      color: "#222",
                      fontWeight: 600,
                      display: "block",
                      marginBottom: 12,
                    }}
                  >
                    Gráfica de Inscripciones
                  </span>
                  <LineChart
                    height={220}
                    series={[
                      {
                        data: [
                          120, 140, 180, 220, 260, 300, 340, 370, 400, 430, 460,
                          500,
                        ],
                        label: "Usuarios",
                        color: "#1976d2",
                        area: true,
                      },
                      {
                        data: [10, 15, 18, 22, 25, 28, 30, 32, 35, 37, 40, 45],
                        label: "Cursos",
                        color: "#8e24aa",
                        area: true,
                      },
                      {
                        data: [
                          60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260,
                          280,
                        ],
                        label: "Inscripciones",
                        color: "#ff9800",
                        area: true,
                      },
                    ]}
                    xAxis={[
                      {
                        scaleType: "point",
                        data: [
                          "Ene",
                          "Feb",
                          "Mar",
                          "Abr",
                          "May",
                          "Jun",
                          "Jul",
                          "Ago",
                          "Sep",
                          "Oct",
                          "Nov",
                          "Dic",
                        ],
                        label: "Mes",
                      },
                    ]}
                    yAxis={[{ label: "Cantidad" }]}
                    grid={{ vertical: true, horizontal: true }}
                    sx={{
                      background: "#e7e5eb",
                      borderRadius: 3,
                      "--ChartsLegend-rootOffsetY": "12px",
                      "--ChartsLegend-rootOffsetX": "0px",
                      "--ChartsLegend-labelFontWeight": 600,
                      "--ChartsLegend-labelFontSize": "15px",
                    }}
                  />
                </div>
                {/* Más contenido para scroll */}
                <div style={{ marginTop: 40 }}>
                  <h4
                    style={{ color: "#222", fontWeight: 600, marginBottom: 12 }}
                  >
                    Usuarios Recientes
                  </h4>
                  <div className="usuarios-recientes-table">
                    <div className="usuarios-recientes-header">
                      <span>Nombre</span>
                      <span>Correo</span>
                      <span>Rol</span>
                    </div>
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="usuarios-recientes-row">
                        <span className="usuarios-recientes-nombre">
                          Usuario {i + 1}
                        </span>
                        <span className="usuarios-recientes-correo">
                          usuario{i + 1}@mail.com
                        </span>
                        <span className="usuarios-recientes-rol">admin</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: 40 }}>
                  <h4
                    style={{
                      color: "#222",
                      fontWeight: 600,
                      marginBottom: 50,
                      textAlign: "center",
                    }}
                  >
                    Notas y Anuncios
                  </h4>
                  {(() => {
                    const anuncio =
                      this.state.anuncios[this.state.anuncioIndex];
                    return (
                      <div
                        style={{
                          background: "#DFDDE2",
                          borderRadius: 16,
                          boxShadow:
                            "0 4px 16px #e1bdac55, 0 1px 4px #0001 inset",
                          padding: 32,
                          border: "1.5px solid #877267",
                          maxWidth: 420,
                          margin: "0 auto",
                          position: "relative",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            top: -38,
                            left: "50%",
                            transform: "translateX(-50%)",
                          }}
                        >
                          <img
                            src={anuncio.avatar}
                            alt="avatar"
                            style={{
                              width: 76,
                              height: 76,
                              borderRadius: "50%",
                              border: "4px solid #fff",
                              boxShadow: "0 2px 8px #0001",
                            }}
                          />
                        </div>
                        {anuncio.badge && (
                          <div
                            style={{
                              position: "absolute",
                              top: 8,
                              right: 16,
                              background: "#fff",
                              color: "#E87D23",
                              borderRadius: "50%",
                              width: 32,
                              height: 32,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontWeight: 700,
                              fontSize: 15,
                              boxShadow: "0 2px 8px #0001",
                            }}
                          >
                            {anuncio.badge}
                          </div>
                        )}
                        <div
                          style={{
                            marginTop: 48,
                            fontWeight: 700,
                            fontSize: 20,
                          }}
                        >
                          {anuncio.nombre}
                        </div>
                        <div
                          style={{
                            color: "#444",
                            margin: "18px 0 28px 0",
                            fontSize: 16,
                          }}
                        >
                          {anuncio.texto}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 32,
                          }}
                        >
                          <button
                            onClick={this.handlePrevAnuncio}
                            style={{
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                            }}
                          >
                            <FaChevronLeft
                              size={28}
                              style={{ color: "#E87D23" }}
                            />
                          </button>
                          <button
                            onClick={this.handleNextAnuncio}
                            style={{
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                            }}
                          >
                            <FaChevronRight
                              size={28}
                              style={{ color: "#E87D23" }}
                            />
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
            {/* Más secciones para hacer scroll */}
            <div style={{ marginTop: 64, marginBottom: 64 }}>
              <h2 style={{ color: "#222", fontWeight: 700, marginBottom: 24 }}>
                Reportes y Actividad Reciente
              </h2>
              <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="report-card-custom"
                    style={{ minWidth: 320, flex: 1, marginBottom: 24 }}
                  >
                    <div className="report-card-logo">
                      <span className="report-card-logo-circle">EP</span>
                    </div>
                    <div className="report-card-title">REPORTE</div>
                    <div className="report-card-desc">
                      Actividad reciente, cambios en cursos, usuarios o eventos.
                      Detalles y métricas relevantes para el administrador.
                    </div>
                    <div className="report-card-divider"></div>
                    <button className="report-card-btn">
                      VER DETALLES{" "}
                      <span style={{ marginLeft: 6, fontWeight: 700 }}>
                        &rarr;
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
            {/* Inserto el gráfico en la sección de estadísticas o debajo de las cards: */}
            <div
              style={{
                maxWidth: 900,
                margin: "0 auto 40px auto",
                background: "#fff",
                borderRadius: 16,
                boxShadow: "0 2px 12px #0001",
                padding: 32,
              }}
            >
              <h3
                style={{
                  color: "#222",
                  fontWeight: 700,
                  marginBottom: 18,
                  textAlign: "center",
                }}
              >
                Actividad Administrativa (2025)
              </h3>
              <LineChart
                height={320}
                series={[
                  {
                    data: [5, 7, 8, 10, 12, 14, 13, 15, 16, 18, 20, 22],
                    label: "Reportes",
                    color: "#1976d2",
                    area: true,
                  },
                  {
                    data: [2, 3, 4, 5, 6, 7, 6, 8, 9, 10, 11, 12],
                    label: "Eventos",
                    color: "#ff9800",
                    area: true,
                  },
                  {
                    data: [1, 2, 2, 3, 4, 4, 5, 5, 6, 7, 7, 8],
                    label: "Notas/Anuncios",
                    color: "#8e24aa",
                    area: true,
                  },
                ]}
                xAxis={[
                  {
                    scaleType: "point",
                    data: [
                      "Ene",
                      "Feb",
                      "Mar",
                      "Abr",
                      "May",
                      "Jun",
                      "Jul",
                      "Ago",
                      "Sep",
                      "Oct",
                      "Nov",
                      "Dic",
                    ],
                    label: "Mes",
                  },
                ]}
                yAxis={[{ label: "Cantidad" }]}
                grid={{ vertical: true, horizontal: true }}
                sx={{
                  background: "#fff",
                  borderRadius: 3,
                  boxShadow: 1,
                  "--ChartsLegend-rootOffsetY": "12px",
                  "--ChartsLegend-rootOffsetX": "0px",
                  "--ChartsLegend-labelFontWeight": 600,
                  "--ChartsLegend-labelFontSize": "15px",
                }}
              />
            </div>
          </div>
        </div>
        <style>{`
...existing code...
.usuarios-recientes-table {
  width: 100%;
  background: #f7f7fa;
  border-radius: 14px;
  box-shadow: 0 2px 12px #e1bdac33, 0 1px 4px #0001 inset;
  padding: 8px 0 8px 0;
  font-size: 15px;
  margin-bottom: 8px;
  overflow: hidden;
}
.usuarios-recientes-header {
  display: flex;
  justify-content: space-between;
  background: #e7e5eb;
  color: #213547;
  font-weight: 700;
  padding: 12px 24px;
  font-size: 16px;
  border-bottom: 2px solid #e1bdac;
}
.usuarios-recientes-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  margin: 0 16px 12px 16px;
  border-radius: 10px;
  box-shadow: 0 1px 6px #e1bdac22;
  padding: 12px 24px;
  transition: box-shadow 0.18s;
}
.usuarios-recientes-row:hover {
  box-shadow: 0 2px 12px #e1bdac44;
}
.usuarios-recientes-nombre {
  color: #222;
  font-weight: 600;
}
.usuarios-recientes-correo {
  color: #444;
}
.usuarios-recientes-rol {
  color: #957D70;
  font-weight: 500;
}
/* Reportes y Actividad Reciente - Card Custom Design */
.report-card-custom {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 12px #0001, 0 8px 32px 0 rgba(31,38,135,0.10);
  border: 2.5px solid #e1bdac;
  padding: 38px 32px 32px 32px;
  color: #222;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-height: 340px;
  max-width: 370px;
  margin: 0 auto 24px auto;
}
.report-card-logo {
  position: absolute;
  top: -32px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
}
.report-card-logo-circle {
  background: #222;
  color: #fff;
  font-weight: 700;
  font-size: 22px;
  border-radius: 50%;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px #0002;
  border: 4px solid #fff;
  margin-bottom: 8px;
}
.report-card-title {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-align: center;
  margin-top: 38px;
  margin-bottom: 18px;
  color: #222;
  font-family: inherit;
}
.report-card-desc {
  font-size: 17px;
  color: #444;
  text-align: center;
  margin-bottom: 18px;
  margin-top: 0;
  line-height: 1.5;
}
.report-card-divider {
  width: 60px;
  height: 2.5px;
  background: #e1bdac;
  margin: 0 auto 24px auto;
  border-radius: 2px;
}
.report-card-btn {
  font-size: 16px;
  font-weight: 700;
  color: #c76c3a;
  background: none;
  border: none;
  letter-spacing: 0.12em;
  margin-top: 8px;
  cursor: pointer;
  transition: color 0.18s;
  outline: none;
  text-align: center;
  font-family: inherit;
}
.report-card-btn:hover {
  color: #a94e1a;
  text-decoration: underline;
}
.sidebar-tab {
  position: fixed;
  top: 120px;
  left: 0;
  z-index: 200;
  background: #2176bd;
  color: #fff;
  border-radius: 0 12px 12px 0;
  box-shadow: 2px 4px 16px #0002;
  padding: 12px 6px 12px 4px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: background 0.2s;
  font-family: inherit;
}
.sidebar-tab:hover {
  background: #12518a;
}
.sidebar-admin {
  position: fixed;
  top: 0;
  left: -280px;
  width: 280px;
  height: 100vh;
  background: rgba(255, 255, 255, 0.25);
  box-shadow: 4px 0 24px #0002;
  border-right: 1.5px solid #21100F;
  z-index: 300;
  display: flex;
  flex-direction: column;
  padding: 0 0 24px 0;
  transition: left 0.35s cubic-bezier(.68,-0.55,.27,1.55);
  font-family: inherit;
  pointer-events: none;
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}
.sidebar-admin.open {
  left: 0;
  pointer-events: auto;
}
.sidebar-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 0 16px 0;
  border-bottom: 1.5px solid #21100F;
  position: relative;
}
.sidebar-close {
  position: absolute;
  right: 12px;
  top: 12px;
  background: #E1BDAC;
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px #e1bdac44;
  transition: background 0.2s;
}
.sidebar-close:hover {
  background: #957D70;
}
.sidebar-section {
  margin: 18px 0 0 0;
  padding: 0 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sidebar-link {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #222;
  font-weight: 500;
  font-size: 16px;
  padding: 8px 0;
  cursor: pointer;
  border-radius: 6px;
  transition: background 0.18s, color 0.18s;
}
.sidebar-link:hover {
  background: #e1bdac33;
  color: #957D70;
}
.sidebar-badge {
  background: #957D70;
  color: #fff;
  font-size: 12px;
  border-radius: 8px;
  padding: 2px 8px;
  margin-left: auto;
  font-weight: 600;
}
.sidebar-status {
  flex-direction: row;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  font-size: 15px;
  color: #888;
}
.sidebar-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 4px;
}
.sidebar-dot.online {
  background: #4fd964;
  box-shadow: 0 0 6px #4fd96499;
}
.sidebar-logout {
  margin-top: 18px;
  background: #957D70;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 10px 18px;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  box-shadow: 0 1px 4px #0001;
  transition: background 0.2s, color 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sidebar-logout:hover {
  background: #7d665a;
}
.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,0.18);
  z-index: 250;
  transition: background 0.2s;
}
.curso-card-3d {
  background: #DFDDE2;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 8px 24px #bfae9e55, 0 2px 8px #0001 inset, 0 1.5px 0 #fff inset;
  border: 1.5px solid #877267;
  border-bottom: 2.5px solid #877267;
  border-right: 2.5px solid #877267;
  transition: 
    box-shadow 0.18s cubic-bezier(.4,2,.6,1), 
    transform 0.12s cubic-bezier(.4,2,.6,1),
    border-bottom 0.12s, border-right 0.12s;
  cursor: pointer;
  will-change: transform, box-shadow;
  position: relative;
  outline: none;
}
.curso-card-3d:active,
.curso-card-3d:focus:active {
  transform: translateY(6px) scale(0.98);
  box-shadow: 0 2px 6px #bfae9e33, 0 1px 2px #0001 inset;
  border-bottom: 1px solid #877267;
  border-right: 1px solid #877267;
}
.curso-card-3d:focus {
  box-shadow: 0 0 0 2px #4f8cff55, 0 8px 24px #bfae9e55, 0 2px 8px #0001 inset;
}
.evento-flip-card {
  background: none;
  width: 100%;
  height: 110px;
  perspective: 900px;
  margin-bottom: 16px;
  border-radius: 16px;
  display: flex;
  align-items: stretch;
}
.evento-flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.7s cubic-bezier(.4,2,.6,1);
  transform-style: preserve-3d;
  border-radius: 16px;
}
.evento-flip-card:hover .evento-flip-card-inner,
.evento-flip-card:focus-within .evento-flip-card-inner {
  transform: rotateY(180deg);
}
.evento-flip-card-front, .evento-flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 16px;
  overflow: hidden;
  box-sizing: border-box;
}
.evento-flip-card-front {
  background: #f8f7f9;
  box-shadow: 0 2px 8px #e1bdac33;
  padding: 18px 20px 12px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.evento-flip-card-back {
  background: #222;
  color: #fff;
  transform: rotateY(180deg);
  display: flex;
  align-items: center;
  justify-content: center;
}
.evento-flip-card-back img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px;
}
.navbar-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 3px 12px;
  border-radius: 14px;
  color: #213547;
  font-weight: 600;
  font-size: 16px;
  text-decoration: none;
  background: none;
  transition: color 0.18s cubic-bezier(.4,2,.6,1);
  z-index: 1;
  overflow: visible;
}
.navbar-link::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 75%;
  width: 100px;
  height: 75px;
  transform: translate(-50%, -55%) scale(0.7, 0.7);
  border-radius: 32px 32px 40px 40px / 32px 32px 60px 60px;
  background: #fff;
  opacity: 0;
  box-shadow: 0 8px 32px 0 rgba(31,38,135,0.10), 0 2px 8px 0 rgba(0,0,0,0.07);
  transition: opacity 0.22s cubic-bezier(.4,2,.6,1), transform 0.22s cubic-bezier(.4,2,.6,1), box-shadow 0.22s cubic-bezier(.4,2,.6,1);
  z-index: -1;
}
.navbar-link:hover, .navbar-link:focus {
  color: #000000ff;
  font-weight: 700;
  background: #DFDDE2;
}
.navbar-link:hover::before, .navbar-link:focus::before {
  opacity: 1;
  transform: translate(-50%, -55%) scale(1, 1.1);
  background: #DFDDE2;
}
.table, table, th, td {
  border: 1.5px solid #21100F;
}
.dashboard-stats-panel {
  background: none !important;
  border: none !important;
  box-shadow: none !important;
}
.stats-marquee {
  position: relative;
  display: flex;
  width: 100%;
  max-width: 1320px;
  overflow: hidden;
  margin: 0 auto 32px auto;
  mask-image: linear-gradient(90deg, transparent, #fff 10%, #fff 90%, transparent);
}
.stats-marquee-track {
  display: flex;
  white-space: nowrap;
  animation: stats-marquee-anim 25s linear infinite;
}
.stats-marquee:hover .stats-marquee-track {
  animation-play-state: paused;
}
@keyframes stats-marquee-anim {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.navbar-link.dropdown-link::before {
  display: none !important;
  content: none !important;
  background: none !important;
  box-shadow: none !important;
}
.navbar-link.dropdown-link {
  background: none !important;
  font-weight: 700;
}
.navbar-link.dropdown-link:hover, .navbar-link.dropdown-link:focus {
  background: #f7f7fa !important;
  color: #000 !important;
  font-weight: 700;
}
`}</style>
      </>
    );
  }
}

export default withRouter(DashboardAdmin);
