import { Role, type User } from "./interfaces/user.interface";
import { countUsersByStatus, getUserSummary } from "./services/user.service";

// --- Datos del Ciclo 3 ---
const users: User[] = [
  { id: 1, name: "Pedro Pimienta", email: "pedro@sena.edu.co", role: Role.INSTRUCTOR, isActive: true },
  { id: 2, name: "Maria López", email: "maria@sena.edu.co", role: Role.LEARNER, isActive: true },
  { id: 3, name: "Juan Pérez", email: "juan@sena.edu.co", role: Role.LEARNER, isActive: false },
  { id: 4, name: "Ana Gomez", email: "ana@sena.edu.co", role: Role.ADMIN, isActive: true }
];

const [firstUser, _] = users; 

// --- Código del Ciclo 4 ---
const stats = countUsersByStatus(users);
console.log(`Estadísticas de usuarios -> Activos: ${stats.active} | Inactivos: ${stats.inactive}`);

const [userName, userRole, status] = getUserSummary(firstUser);
console.log(`Resumen -> Usuario: ${userName}, Rol: ${userRole}, Estado: ${status}`);