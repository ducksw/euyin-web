/**
 * Actualiza el rol de un usuario según su ID de rol.
 * @param {number} roleId - El ID del rol del usuario.
 * @returns {string} - La cadena HTML que representa el rol del usuario con el estilo apropiado.
 */

export function updateRole(roleId) {
  const roles = {
    1: { name: "EUYIN Member", color: "#EA580C" },
    2: { name: "Moderator", color: "#A855F7" },
    3: { name: "Admin", color: "#DC2626" },
    4: { name: "Super Admin", color: "darkred" },
  };

  const role = roles[roleId] || roles[1];

  return `<span style="color: ${role.color};">${role.name}</span>`;
}

export function updateColorRole(roleId) {
  const roles = {
    1: { name: "EUYIN Member", color: "#EA580C" },
    2: { name: "Moderator", color: "#A855F7" },
    3: { name: "Admin", color: "#DC2626" },
    4: { name: "Super Admin", color: "darkred" },
  };

  const role = roles[roleId] || roles[1];

  return role.color;
}
