
// /auth/register - Público - 201

// /auth/login - Público - 200 / 401

// /auth/me - Autenticado - 200 / 401

// /auth/logout - Autenticado - 200

// /eventos - Público - 200

// /eventos/:id - Público - 200 / 404

// /eventos - ADMIN - 201 / 403

// /eventos/:id - ADMIN - 200 / 404

// /eventos/:id - ADMIN - 204 /409

// /eventos/:id/modalidades - Público - 200

// /eventos/:id/modalidades - ADMIN - 201

// /atletas/me - ATLETA - 200

// /atletas/me - ATLETA - 200

// /inscricoes - ATLETA - 201 / 409

// /inscricoes/minhas - ATLETA - 200

// /inscricoes - ADMIN - 200

// /inscricoes/atleta/:cpf - ADMIN - 200

// /inscricoes/:id/cancelar - Dono ou ADMIN - 200 / 403

// /inscricoes/:id/confirmar - ADMIN - 200 / 409

// /inscricoes/:id/kit - ADMIN - 201 / 409

// /inscricoes/:id/kit/retirada - ADMIN - 200 / 409 

