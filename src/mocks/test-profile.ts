import type { FieldType } from "../lib/detection";

/** Perfil inteiramente fictício, usado somente no protótipo local. */
export const TEST_PROFILE: Partial<Record<FieldType, string>> = {
  FULL_NAME: "Marina Costa Almeida",
  EMAIL: "marina.almeida.teste@example.com",
  PHONE: "+55 51 99999-1234",
  CITY: "Porto Alegre",
  STATE: "Rio Grande do Sul",
  COUNTRY: "Brasil",
  LINKEDIN: "https://www.linkedin.com/in/marina-almeida-teste",
  GITHUB: "https://github.com/marina-almeida-teste",
  PORTFOLIO: "https://marina-almeida.example.com",
  SUMMARY: "Estudante de Engenharia de Software com interesse em desenvolvimento backend e construção de aplicações web. Possui experiência acadêmica com Java, Spring Boot, Python, APIs REST, PostgreSQL e desenvolvimento de interfaces com React e TypeScript. Busca oportunidade de estágio ou posição júnior para aplicar conhecimentos em engenharia de software, colaborar em equipes multidisciplinares e evoluir tecnicamente.",
  EDUCATION_INSTITUTION: "Universidade Federal do Pampa",
  COURSE: "Engenharia de Software",
  DEGREE: "Bacharelado",
  START_DATE: "Março de 2023",
  EXPECTED_GRADUATION: "Dezembro de 2027",
  EDUCATION_STATUS: "Em andamento",
  JOB_TITLE: "Desenvolvedora de Software",
  COMPANY: "Projeto Acadêmico",
  EXPERIENCE_TYPE: "Projeto de extensão",
  PERIOD: "Março de 2025 – Atual",
  EXPERIENCE: "Desenvolvimento de aplicações web utilizando React, TypeScript e integração com serviços backend. Participação na definição de requisitos, implementação de funcionalidades e documentação técnica.",
  DESCRIPTION: "Apoio no desenvolvimento e manutenção de aplicações internas, elaboração de consultas SQL, testes de funcionalidades e documentação de APIs.",
  SKILLS: "Java, Spring Boot, Python, FastAPI, JavaScript, TypeScript, React, Next.js, PostgreSQL, Docker, Git, REST APIs, SQL e JUnit",
  LANGUAGE_LEVEL: "Português nativo; Inglês intermediário",
  AVAILABILITY: "30 horas semanais",
  WORK_MODE: "Remoto ou híbrido",
  SALARY: "R$ 3.500,00",
  CONTRACT_TYPE: "CLT ou estágio",
  MOTIVATION: "Tenho interesse em fazer parte de uma equipe que desenvolva soluções tecnológicas com impacto real. Vejo a oportunidade como uma forma de contribuir com meus conhecimentos em desenvolvimento de software, aprender com profissionais experientes e participar de projetos que envolvam boas práticas de engenharia.",
  PROJECT: "Desenvolvi uma aplicação web acadêmica utilizando React e TypeScript para visualização e análise de dados. O projeto envolveu a organização dos componentes, integração com bibliotecas de visualização e implementação de funcionalidades interativas. Foi uma experiência importante para compreender melhor a arquitetura frontend e a manutenção de aplicações.",
  STRENGTHS: "Tenho facilidade para aprender novas tecnologias, organização na execução de tarefas e interesse em compreender os problemas antes de implementar soluções. Também valorizo documentação, colaboração e qualidade do código.",
  CAREER_GOAL: "Quero me desenvolver como engenheira de software, inicialmente com foco em backend e arquitetura de aplicações. Pretendo aprofundar meus conhecimentos em Java, Spring Boot, bancos de dados e desenvolvimento de APIs, contribuindo para projetos com qualidade e escalabilidade."
};

export const TEST_PROFILE_SECOND_EXPERIENCE: Partial<Record<FieldType, string>> = {
  JOB_TITLE: "Estagiária de Tecnologia",
  COMPANY: "TechLab Soluções",
  EXPERIENCE_TYPE: "Estágio fictício",
  PERIOD: "Janeiro de 2025 – Junho de 2025",
  EXPERIENCE: "Apoio no desenvolvimento e manutenção de aplicações internas, elaboração de consultas SQL, testes de funcionalidades e documentação de APIs.",
  DESCRIPTION: "Apoio no desenvolvimento e manutenção de aplicações internas, elaboração de consultas SQL, testes de funcionalidades e documentação de APIs."
};
