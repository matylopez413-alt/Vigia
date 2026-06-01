const VIGIA_DATA = {
  concejales: [
    {
      id: "juan-rodriguez",
      distrito: "berazategui",
      nombre: "Juan Rodríguez",
      partido: "Partido Justicialista",
      mandato: "2023–2027",
      foto: null,
      asistencia: 87,
      proyectos_presentados: 3,
      redes: {
        instagram: { seguidores: 4200, engagement: 4.6 },
        twitter: { seguidores: 1800 }
      },
      proyectos: [
        { id: 1, titulo: "Iluminación LED barrio El Pato", estado: "Aprobado", fecha: "15/03/2026" },
        { id: 2, titulo: "Reducción de tasas municipales para pymes", estado: "En comisión", fecha: "02/05/2026" },
        { id: 3, titulo: "Creación de centro cultural barrio Sourigues", estado: "Aprobado", fecha: "20/01/2026" }
      ],
      votaciones: [
        { id: 1, proyecto: "Presupuesto municipal 2026", fecha: "10/12/2025", voto: "A FAVOR" },
        { id: 2, proyecto: "Aumento salarial empleados municipales", fecha: "05/03/2026", voto: "A FAVOR" },
        { id: 3, proyecto: "Privatización del servicio de agua", fecha: "18/04/2026", voto: "EN CONTRA" },
        { id: 4, proyecto: "Ordenanza de tránsito", fecha: "22/04/2026", voto: "ABSTENCIÓN" }
      ]
    },
    {
      id: "maria-fernandez",
      distrito: "berazategui",
      nombre: "María Fernández",
      partido: "Unión por la Patria",
      mandato: "2021–2025",
      foto: null,
      asistencia: 92,
      proyectos_presentados: 5,
      redes: {
        instagram: { seguidores: 6100, engagement: 5.2 },
        twitter: { seguidores: 2300 }
      },
      proyectos: [
        { id: 4, titulo: "Programa de becas universitarias municipales", estado: "Aprobado", fecha: "10/02/2026" },
        { id: 5, titulo: "Ordenanza de accesibilidad urbana", estado: "Aprobado", fecha: "15/04/2026" },
        { id: 6, titulo: "Fondo de apoyo a emprendedores", estado: "En comisión", fecha: "28/04/2026" }
      ],
      votaciones: [
        { id: 5, proyecto: "Presupuesto municipal 2026", fecha: "10/12/2025", voto: "EN CONTRA" },
        { id: 6, proyecto: "Aumento salarial empleados municipales", fecha: "05/03/2026", voto: "A FAVOR" },
        { id: 7, proyecto: "Privatización del servicio de agua", fecha: "18/04/2026", voto: "EN CONTRA" },
        { id: 8, proyecto: "Ordenanza de tránsito", fecha: "22/04/2026", voto: "A FAVOR" }
      ]
    }
  ],

  // Panel credentials (MVP — hardcoded)
  panel_user: { usuario: "concejal", password: "vigia2026" },

  // Simulated analytics
  analytics: {
    visitas_perfil: 1243,
    proyecto_mas_leido: "Iluminación LED barrio El Pato",
    visitas_semana: [120, 98, 145, 210, 180, 220, 270]
  }
};

function getConcejal(distrito, id) {
  return VIGIA_DATA.concejales.find(c => c.distrito === distrito && c.id === id) || null;
}

function getConcejalesByDistrito(distrito) {
  return VIGIA_DATA.concejales.filter(c => c.distrito === distrito);
}

function getStoredProjects(concejal_id) {
  const stored = localStorage.getItem(`vigia_projects_${concejal_id}`);
  return stored ? JSON.parse(stored) : [];
}

function saveProject(concejal_id, project) {
  const projects = getStoredProjects(concejal_id);
  project.id = Date.now();
  projects.push(project);
  localStorage.setItem(`vigia_projects_${concejal_id}`, JSON.stringify(projects));
  return projects;
}

function getStoredVotes(concejal_id) {
  const stored = localStorage.getItem(`vigia_votes_${concejal_id}`);
  return stored ? JSON.parse(stored) : [];
}

function saveVote(concejal_id, vote) {
  const votes = getStoredVotes(concejal_id);
  vote.id = Date.now();
  votes.push(vote);
  localStorage.setItem(`vigia_votes_${concejal_id}`, JSON.stringify(votes));
  return votes;
}

function checkLogin(usuario, password) {
  return usuario === VIGIA_DATA.panel_user.usuario && password === VIGIA_DATA.panel_user.password;
}

function isLoggedIn() {
  return sessionStorage.getItem("vigia_auth") === "true";
}

function doLogin(usuario, password) {
  if (checkLogin(usuario, password)) {
    sessionStorage.setItem("vigia_auth", "true");
    return true;
  }
  return false;
}

function doLogout() {
  sessionStorage.removeItem("vigia_auth");
}
