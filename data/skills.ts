import type { Localized } from "./types";

/**
 * Níveis honestos, sem barra de porcentagem.
 *
 * - `where`: slugs de cases (content/projects) ou ids de experiência (data/experience.ts)
 *   que comprovam o uso. Vira o "onde usei" no site. "production" sem prova visível
 *   aparece como "uso com frequência".
 * - `confirm: true`: nível ainda não confirmado pelo Gustavo. Aparece em dev, nunca em
 *   produção. Para publicar, confirme o nível e apague o `confirm`.
 */
export type SkillLevel = "production" | "frequent" | "learning";

export type Skill = {
  name: string;
  level: SkillLevel;
  where?: string[];
  confirm?: boolean;
};

export type SkillGroup = {
  id: string;
  title: Localized;
  highlight?: boolean;
  skills: Skill[];
};

export const skillLevelLabel: Record<SkillLevel, Localized> = {
  production: { pt: "uso em produção", en: "used in production" },
  frequent: { pt: "uso com frequência", en: "use often" },
  learning: { pt: "estudando", en: "learning" },
};

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: { pt: "Backend", en: "Backend" },
    skills: [
      {
        name: "Node.js",
        level: "production",
        where: ["personal-manager", "submita", "escalas-life"],
      },
      {
        name: "TypeScript",
        level: "production",
        where: ["personal-manager", "submita", "maschio-soares-advogados"],
      },
      { name: "Express", level: "production", where: ["personal-manager", "submita"] },
      {
        name: "Zod",
        level: "production",
        where: [
          "carteira-investimentos",
          "sistema-juridico",
          "agendamento-sb-inovacoes",
          "rumo",
          "app-bebe",
          "portfolio",
        ],
      },
      {
        name: "Auth.js / OAuth Google",
        level: "production",
        where: ["carteira-investimentos", "sistema-juridico"],
      },
      { name: "2FA (TOTP)", level: "production", where: ["sistema-juridico"] },
      { name: "Open Finance (Pluggy)", level: "production", where: ["carteira-investimentos"] },
      {
        name: "Mercado Pago (Pix e cartão)",
        level: "production",
        where: ["agendamento-sb-inovacoes"],
      },
      {
        name: "Web Push",
        level: "production",
        where: ["orcamento-compartilhado", "agendamento-sb-inovacoes", "app-bebe"],
      },
      {
        name: "REST APIs",
        level: "production",
        where: ["benfatto", "personal-manager", "submita", "migracao-rpa-python"],
      },
      { name: "WebSockets (Socket.io)", level: "production", where: ["personal-manager"] },
      {
        name: "Python",
        level: "production",
        where: ["contagem-pessoas-igreja", "migracao-rpa-python", "sicredi"],
      },
      { name: "FastAPI", level: "production", where: ["contagem-pessoas-igreja"] },
      { name: "PHP", level: "production", where: ["maschio-soares-advogados", "sicredi"] },
      { name: "Laravel", level: "frequent" },
      { name: "C# / .NET", level: "frequent", confirm: true },
    ],
  },
  {
    id: "frontend",
    title: { pt: "Frontend", en: "Frontend" },
    skills: [
      {
        name: "React",
        level: "production",
        where: [
          "personal-manager",
          "contagem-pessoas-igreja",
          "orcamento-compartilhado",
          "sistema-juridico",
          "agendamento-sb-inovacoes",
        ],
      },
      {
        name: "Next.js",
        level: "production",
        where: [
          "carteira-investimentos",
          "sistema-juridico",
          "agendamento-sb-inovacoes",
          "rumo",
          "portfolio",
          "maschio-soares-advogados",
          "submita",
        ],
      },
      {
        name: "Tailwind CSS",
        level: "production",
        where: [
          "carteira-investimentos",
          "sistema-juridico",
          "agendamento-sb-inovacoes",
          "rumo",
          "maschio-soares-advogados",
          "broadcast",
        ],
      },
      {
        name: "Vite",
        level: "production",
        where: ["contagem-pessoas-igreja", "orcamento-compartilhado", "app-bebe", "escalas-life"],
      },
      { name: "shadcn/ui", level: "production", where: ["carteira-investimentos"] },
      { name: "WordPress (temas)", level: "production", where: ["maschio-soares-advogados"] },
      { name: "Vue", level: "learning" },
    ],
  },
  {
    id: "mobile",
    title: { pt: "Mobile", en: "Mobile" },
    skills: [
      { name: "React Native", level: "production", where: ["personal-manager"] },
      { name: "Expo / EAS", level: "production", where: ["personal-manager"] },
      {
        name: "PWA",
        level: "production",
        where: [
          "personal-manager",
          "agendamento-sb-inovacoes",
          "orcamento-compartilhado",
          "escalas-life",
          "rumo",
          "app-bebe",
        ],
      },
      { name: "Flutter", level: "learning" },
    ],
  },
  {
    id: "dados",
    title: { pt: "Dados & BI", en: "Data & BI" },
    highlight: true,
    skills: [
      { name: "Power BI", level: "production", where: ["biopark", "dashboard-bi"] },
      { name: "DAX", level: "frequent", where: ["dashboard-bi"] },
      {
        name: "SQL",
        level: "production",
        where: ["benfatto", "migracao-rpa-python", "contagem-pessoas-igreja", "sicredi"],
      },
      { name: "Pandas", level: "frequent", where: ["previsao-atoleiros"] },
      {
        name: "Recharts",
        level: "production",
        where: ["carteira-investimentos", "contagem-pessoas-igreja", "orcamento-compartilhado"],
      },
    ],
  },
  {
    id: "ia",
    title: { pt: "IA & Visão Computacional", en: "AI & Computer Vision" },
    skills: [
      { name: "YOLOv8", level: "production", where: ["contagem-pessoas-igreja"] },
      { name: "ByteTrack", level: "production", where: ["contagem-pessoas-igreja"] },
      {
        name: "OpenCV",
        level: "frequent",
        where: ["contagem-pessoas-igreja", "previsao-atoleiros"],
      },
      { name: "Claude API (Anthropic)", level: "production", where: ["sistema-juridico"] },
      { name: "Gemini API", level: "production", where: ["personal-manager", "submita", "rumo"] },
      { name: "TensorFlow / Keras", level: "frequent", where: ["previsao-atoleiros"] },
      { name: "OpenAI API", level: "frequent" },
    ],
  },
  {
    id: "automacao",
    title: { pt: "Automação & RPA", en: "Automation & RPA" },
    skills: [
      { name: "Python (RPA)", level: "production", where: ["migracao-rpa-python", "sicredi"] },
      { name: "UiPath", level: "production", where: ["migracao-rpa-python", "sicredi"] },
      { name: "Selenium", level: "frequent" },
      { name: "Web Scraping", level: "frequent" },
    ],
  },
  {
    id: "devops",
    title: { pt: "DevOps & Infra", en: "DevOps & Infra" },
    skills: [
      {
        name: "Docker",
        level: "production",
        where: ["personal-manager", "submita", "escalas-life"],
      },
      {
        name: "GitHub Actions (CI/CD)",
        level: "production",
        where: ["portfolio", "personal-manager", "orcamento-compartilhado", "escalas-life"],
      },
      { name: "Linux", level: "production", where: ["contagem-pessoas-igreja", "biopark"] },
      { name: "Traefik", level: "production", where: ["biopark"] },
      {
        name: "Vercel",
        level: "production",
        where: [
          "carteira-investimentos",
          "sistema-juridico",
          "rumo",
          "portfolio",
          "maschio-soares-advogados",
          "escalas-life",
        ],
      },
      { name: "Railway", level: "production", where: ["personal-manager"] },
      { name: "Cloudflare Workers", level: "production", where: ["agendamento-sb-inovacoes"] },
      { name: "Cloudflare Tunnel", level: "production", where: ["contagem-pessoas-igreja"] },
      { name: "RabbitMQ", level: "frequent", where: ["biopark"] },
      { name: "Docker Swarm", level: "frequent" },
      { name: "Zabbix", level: "frequent" },
      { name: "MinIO / S3", level: "production", where: ["submita", "biopark"] },
    ],
  },
  {
    id: "testes",
    title: { pt: "Qualidade & Testes", en: "Quality & Testing" },
    skills: [
      { name: "Jest", level: "production", where: ["personal-manager"] },
      {
        name: "Vitest",
        level: "production",
        where: [
          "carteira-investimentos",
          "sistema-juridico",
          "orcamento-compartilhado",
          "agendamento-sb-inovacoes",
          "rumo",
          "app-bebe",
          "portfolio",
        ],
      },
      { name: "Playwright", level: "production", where: ["portfolio"] },
      { name: "a11y (WCAG)", level: "production", where: ["portfolio"] },
    ],
  },
  {
    id: "db",
    title: { pt: "Bancos de dados", en: "Databases" },
    skills: [
      {
        name: "PostgreSQL",
        level: "production",
        where: [
          "personal-manager",
          "carteira-investimentos",
          "contagem-pessoas-igreja",
          "escalas-life",
          "sistema-juridico",
          "agendamento-sb-inovacoes",
        ],
      },
      {
        name: "Prisma",
        level: "production",
        where: ["personal-manager", "carteira-investimentos", "sistema-juridico", "submita"],
      },
      { name: "Redis", level: "production", where: ["personal-manager"] },
      {
        name: "Supabase",
        level: "production",
        where: ["sistema-juridico", "agendamento-sb-inovacoes", "escalas-life"],
      },
      {
        name: "Firebase Firestore",
        level: "production",
        where: ["orcamento-compartilhado", "app-bebe", "rumo", "broadcast"],
      },
      { name: "MySQL", level: "production", where: ["biopark"] },
      { name: "Oracle / PL-SQL", level: "production", where: ["benfatto"] },
    ],
  },
];
