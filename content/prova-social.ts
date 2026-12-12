import type { Depoimento, Parceiro } from "./types";

/**
 * PROVA SOCIAL
 * As duas listas começam VAZIAS de propósito: a seção só aparece no site quando houver
 * dados reais. Nunca coloque depoimento inventado.
 *
 * Exemplo de parceiro:
 *   { nome: "Restaurante X", instagram: "restaurantex", cidade: "Curitiba", logo: "/images/parceiros/restaurante-x.png" }
 *
 * Exemplo de depoimento (com autorização da pessoa):
 *   { texto: "…", autor: "Nome Sobrenome", contexto: "Dona do Restaurante X, Curitiba" }
 */
export const parceiros: Parceiro[] = [];

export const depoimentos: Depoimento[] = [];
