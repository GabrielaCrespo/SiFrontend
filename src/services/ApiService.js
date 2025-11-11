const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';

class ApiService {
  static async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = localStorage.getItem('token');

    // Configuración base del request
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // ✅ Si hay token, añadirlo al header Authorization
    if (token && !options.skipAuth) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        console.error(`❌ Error en ${url}:`, data);
        throw new Error(data.message || 'Error en la petición');
      }

      return data;
    } catch (error) {
      console.error('⚠️ Error de conexión o backend:', error.message);
      throw error;
    }
  }

  // 🔐 Auth endpoints
  static async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
      skipAuth: true, // evita enviar un token antes de tenerlo
    });
  }

  static async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
      skipAuth: true,
    });
  }

  static async logout() {
    localStorage.removeItem('token'); // limpiamos token al salir
    return this.request('/auth/logout', { method: 'POST' });
  }

  static async getUserProfile() {
    return this.request('/auth/me');
  }

  // 🧑‍💼 Usuarios
  static async getUsers() {
    return this.request('/usuarios');
  }

  static async createUser(userData) {
    return this.request('/usuarios', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  static async updateUser(id, userData) {
    return this.request(`/usuarios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  static async deleteUser(id) {
    return this.request(`/usuarios/${id}`, { method: 'DELETE' });
  }

  // ⚙️ Roles
  static async getRoles() {
    return this.request('/roles');
  }

  static async createRole(roleData) {
    return this.request('/roles', {
      method: 'POST',
      body: JSON.stringify(roleData),
    });
  }

  static async updateRole(id, roleData) {
    return this.request(`/roles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(roleData),
    });
  }

  static async deleteRole(id) {
    return this.request(`/roles/${id}`, { method: 'DELETE' });
  }

  // 🔑 Permisos
  static async getPermissions() {
    return this.request('/permisos');
  }

  static async createPermission(permissionData) {
    return this.request('/permisos', {
      method: 'POST',
      body: JSON.stringify(permissionData),
    });
  }

  static async updatePermission(id, permissionData) {
    return this.request(`/permisos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(permissionData),
    });
  }

  static async deletePermission(id) {
    return this.request(`/permisos/${id}`, { method: 'DELETE' });
  }

  // 👨‍🏫 Docentes
  static async getDocentes() {
    return this.request('/docentes');
  }

  static async createDocente(docenteData) {
    return this.request('/docentes', {
      method: 'POST',
      body: JSON.stringify(docenteData),
    });
  }

  static async updateDocente(id, docenteData) {
    return this.request(`/docentes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(docenteData),
    });
  }

  static async deleteDocente(id) {
    return this.request(`/docentes/${id}`, { method: 'DELETE' });
  }

  // 🧑‍💼 Coordinadores
  static async getCoordinadores() {
    return this.request('/coordinadores');
  }

  static async createCoordinador(coordinadorData) {
    return this.request('/coordinadores', {
      method: 'POST',
      body: JSON.stringify(coordinadorData),
    });
  }

  static async updateCoordinador(id, coordinadorData) {
    return this.request(`/coordinadores/${id}`, {
      method: 'PUT',
      body: JSON.stringify(coordinadorData),
    });
  }

  static async deleteCoordinador(id) {
    return this.request(`/coordinadores/${id}`, { method: 'DELETE' });
  }

  // 📚 Materias
  static async getMaterias() {
    return this.request('/materias');
  }

  static async createMateria(materiaData) {
    return this.request('/materias', {
      method: 'POST',
      body: JSON.stringify(materiaData),
    });
  }

  static async updateMateria(id, materiaData) {
    return this.request(`/materias/${id}`, {
      method: 'PUT',
      body: JSON.stringify(materiaData),
    });
  }

  static async deleteMateria(id) {
    return this.request(`/materias/${id}`, { method: 'DELETE' });
  }

  // 🏫 Aulas
  static async getAulas() {
    return this.request('/aulas');
  }

  static async createAula(aulaData) {
    return this.request('/aulas', {
      method: 'POST',
      body: JSON.stringify(aulaData),
    });
  }

  static async updateAula(id, aulaData) {
    return this.request(`/aulas/${id}`, {
      method: 'PUT',
      body: JSON.stringify(aulaData),
    });
  }

  static async deleteAula(id) {
    return this.request(`/aulas/${id}`, { method: 'DELETE' });
  }

  // 🕒 Horarios
  static async getHorarios() {
    return this.request('/horarios');
  }

  static async createHorario(horarioData) {
    return this.request('/horarios', {
      method: 'POST',
      body: JSON.stringify(horarioData),
    });
  }

  static async updateHorario(id, horarioData) {
    return this.request(`/horarios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(horarioData),
    });
  }

  static async deleteHorario(id) {
    return this.request(`/horarios/${id}`, { method: 'DELETE' });
  }

  // 🎓 Carreras
  static async getCarreras() {
    return this.request('/carreras');
  }

  static async createCarrera(carreraData) {
    return this.request('/carreras', {
      method: 'POST',
      body: JSON.stringify(carreraData),
    });
  }

  static async updateCarrera(id, carreraData) {
    return this.request(`/carreras/${id}`, {
      method: 'PUT',
      body: JSON.stringify(carreraData),
    });
  }

  static async deleteCarrera(id) {
    return this.request(`/carreras/${id}`, { method: 'DELETE' });
  }

  // 🏛 Facultades
  static async getFacultades() {
    return this.request('/facultades');
  }

  static async createFacultad(facultadData) {
    return this.request('/facultades', {
      method: 'POST',
      body: JSON.stringify(facultadData),
    });
  }

  static async updateFacultad(id, facultadData) {
    return this.request(`/facultades/${id}`, {
      method: 'PUT',
      body: JSON.stringify(facultadData),
    });
  }

  static async deleteFacultad(id) {
    return this.request(`/facultades/${id}`, { method: 'DELETE' });
  }

  // 📆 Gestiones
  static async getGestiones() {
    return this.request('/gestiones');
  }

  static async createGestion(gestionData) {
    return this.request('/gestiones', {
      method: 'POST',
      body: JSON.stringify(gestionData),
    });
  }

  static async updateGestion(id, gestionData) {
    return this.request(`/gestiones/${id}`, {
      method: 'PUT',
      body: JSON.stringify(gestionData),
    });
  }

  static async deleteGestion(id) {
    return this.request(`/gestiones/${id}`, { method: 'DELETE' });
  }
}

export default ApiService;
