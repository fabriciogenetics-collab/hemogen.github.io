# HEMOGEN Analytics

Plataforma web profissional para Hemoterapia, Imunohematologia e pesquisa epidemiológica de grupos sanguíneos, construída com Next.js 15, TypeScript, Tailwind CSS, Supabase, Recharts e React Leaflet.

## Módulos

- Dashboard principal com indicadores ABO/Rh, fenótipos, anticorpos e linha temporal.
- Cadastro e busca de amostras com estrutura preparada para React Hook Form + Zod.
- Estatística científica: frequência absoluta/relativa, IC95%, média, mediana, desvio padrão e Qui-quadrado.
- Mapa epidemiológico com OpenStreetMap.
- Exportação Excel, CSV e PDF.
- Módulo de pesquisa com filtros e comparação de grupos.
- IA científica integrada à OpenAI via rota `/api/ai`.
- Dashboard de doadores raros.
- Supabase SQL completo com RLS, auditoria e logs.

## Configuração

```bash
npm install
cp .env.example .env.local
npm run dev
```

Crie as tabelas executando `supabase/schema.sql` no SQL Editor do Supabase.

## Variáveis de ambiente

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
```
