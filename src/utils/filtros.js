// Letras que a pesquisa trata como equivalentes (com e sem acento)
const ACENTOS = {
  a: 'aáàâãäAÁÀÂÃÄ',
  e: 'eéèêëEÉÈÊË',
  i: 'iíìîïIÍÌÎÏ',
  o: 'oóòôõöOÓÒÔÕÖ',
  u: 'uúùûüUÚÙÛÜ',
  c: 'cçCÇ',
};

// Aceita apenas texto vindo da URL (ignora listas e outros formatos)
function lerTexto(valor) {
  return typeof valor === 'string' ? valor.trim().slice(0, 100) : '';
}

// Cria uma expressão regular segura, sem diferenciar maiúsculas nem acentos
function criarRegex(termo) {
  const padrao = Array.from(termo.normalize('NFC'), (letra) => {
    const base = letra.normalize('NFD')[0].toLowerCase();
    if (Object.hasOwn(ACENTOS, base)) return `[${ACENTOS[base]}]`;
    return letra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }).join('');

  return new RegExp(padrao, 'i');
}

/**
 * Monta o filtro do MongoDB a partir dos parâmetros da URL.
 * camposTexto: campos pesquisados pela caixa de busca.
 * camposExatos: { campo: [valores permitidos] } usados nas listas de seleção.
 */
function montarFiltro(query, { camposTexto, camposExatos }) {
  const filtro = {};
  const valores = { busca: lerTexto(query.busca) };

  if (valores.busca) {
    const regex = criarRegex(valores.busca);
    filtro.$or = camposTexto.map((campo) => ({ [campo]: regex }));
  }

  for (const [campo, permitidos] of Object.entries(camposExatos)) {
    const valor = lerTexto(query[campo]);
    valores[campo] = permitidos.includes(valor) ? valor : '';
    if (valores[campo]) filtro[campo] = valores[campo];
  }

  return { filtro, valores };
}

module.exports = { montarFiltro, criarRegex };
