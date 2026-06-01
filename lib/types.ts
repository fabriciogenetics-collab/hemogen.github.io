export type Perfil = "Administrador" | "Pesquisador" | "Visualizador";
export type GrupoAbo = "A" | "B" | "AB" | "O";
export type FatorRh = "Positivo" | "Negativo";
export type Sexo = "Feminino" | "Masculino" | "Outro" | "Não informado";

export type Fenotipo = {
  id: string;
  amostra_id: string;
  D: boolean;
  C: boolean;
  c: boolean;
  E: boolean;
  e: boolean;
  K: boolean;
  k: boolean;
  Fya: boolean;
  Fyb: boolean;
  Jka: boolean;
  Jkb: boolean;
  S: boolean;
  s: boolean;
};

export type Anticorpo = {
  id: string;
  amostra_id: string;
  anticorpo: string;
  titulo: string;
  data_identificacao: string;
};

export type Amostra = {
  id: string;
  data_coleta: string;
  grupo_abo: GrupoAbo;
  fator_rh: FatorRh;
  sexo: Sexo;
  idade: number;
  municipio: string;
  bairro: string;
  unidade_coleta: string;
  observacoes?: string | null;
  created_at: string;
  fenotipo?: Partial<Fenotipo>;
  anticorpos?: Anticorpo[];
};
