// Ponto de integração para salvar contatos em backend/CRM.
// Por enquanto apenas registra localmente; o endpoint será definido com o time
// (há um backend em srv1023256.hstgr.cloud, mas nenhum endpoint de leads conhecido).
export async function submitLead(data) {
  if (import.meta.env?.DEV) {
    console.info('[submitLead] (stub) lead recebido:', data);
  }
  return { ok: true };
}
