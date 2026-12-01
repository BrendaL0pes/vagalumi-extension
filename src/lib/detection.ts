export type FieldType =
  | "FULL_NAME" | "EMAIL" | "PHONE" | "CITY" | "STATE" | "COUNTRY"
  | "LINKEDIN" | "GITHUB" | "PORTFOLIO" | "SUMMARY" | "EDUCATION_INSTITUTION"
  | "COURSE" | "DEGREE" | "START_DATE" | "EXPECTED_GRADUATION" | "EDUCATION_STATUS"
  | "JOB_TITLE" | "COMPANY" | "EXPERIENCE_TYPE" | "PERIOD" | "EXPERIENCE" | "DESCRIPTION"
  | "SKILLS" | "LANGUAGE_LEVEL" | "AVAILABILITY" | "WORK_MODE" | "SALARY"
  | "CONTRACT_TYPE" | "MOTIVATION" | "PROJECT" | "STRENGTHS" | "CAREER_GOAL"
  | "UNKNOWN";

export interface DetectedField {
  element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
  label: string;
  type: FieldType;
  identifier: string;
}

const EXCLUDED_INPUT_TYPES = new Set([
  "hidden", "password", "file", "submit", "button", "reset",
  "image", "checkbox", "radio"
]);

const CLASSIFIERS: Array<{ type: FieldType; pattern: RegExp }> = [
  { type: "EMAIL", pattern: /\b(email|correo|correio)\b/ },
  { type: "PHONE", pattern: /\b(phone|mobile|telephone|telefone|celular|whatsapp)\b/ },
  { type: "LINKEDIN", pattern: /linkedin/ },
  { type: "GITHUB", pattern: /github/ },
  { type: "PORTFOLIO", pattern: /\b(portfolio|website|site pessoal)\b/ },
  { type: "EXPECTED_GRADUATION", pattern: /\b(previsao.*conclusao|expected graduation|graduation date)\b/ },
  { type: "EDUCATION_INSTITUTION", pattern: /\b(instituicao|institution|universidade|university|college|school)\b/ },
  { type: "EDUCATION_STATUS", pattern: /\b(situacao academica|education status|enrollment status)\b/ },
  { type: "COURSE", pattern: /\b(curso|course|major|field of study)\b/ },
  { type: "DEGREE", pattern: /\b(grau|degree|nivel de formacao)\b/ },
  { type: "CITY", pattern: /\b(cidade|city)\b/ },
  { type: "STATE", pattern: /\b(estado|state|province)\b/ },
  { type: "COUNTRY", pattern: /\b(pais|country)\b/ },
  { type: "SALARY", pattern: /\b(salario|salary|compensation|pretensao salarial)\b/ },
  { type: "AVAILABILITY", pattern: /\b(disponibilidade|availability|hours per week)\b/ },
  { type: "WORK_MODE", pattern: /\b(modelo de trabalho|work model|remote|hybrid|onsite)\b/ },
  { type: "CONTRACT_TYPE", pattern: /\b(tipo de contratacao|contract type|employment type)\b/ },
  { type: "LANGUAGE_LEVEL", pattern: /\b(idioma|language|proficiency|nivel de ingles)\b/ },
  { type: "EXPERIENCE_TYPE", pattern: /\b(tipo de experiencia|experience type|internship|projeto de extensao)\b/ },
  { type: "COMPANY", pattern: /\b(empresa|company|employer)\b/ },
  { type: "JOB_TITLE", pattern: /\b(cargo|job title|position|role)\b/ },
  { type: "EXPECTED_GRADUATION", pattern: /\b(conclusao|graduation)\b/ },
  { type: "START_DATE", pattern: /\b(inicio|start date|date started)\b/ },
  { type: "PERIOD", pattern: /\b(periodo|duration|dates employed)\b/ },
  { type: "PROJECT", pattern: /\b(projeto|project|proud of)\b/ },
  { type: "MOTIVATION", pattern: /\b(por que|why|motivation|interesse nesta empresa)\b/ },
  { type: "STRENGTHS", pattern: /\b(pontos fortes|strengths|greatest strength)\b/ },
  { type: "CAREER_GOAL", pattern: /\b(objetivo profissional|career goal|professional goal)\b/ },
  { type: "SKILLS", pattern: /\b(skills|habilidades|competencias|tecnologias|technical skills)\b/ },
  { type: "SUMMARY", pattern: /\b(summary|about you|about me|resumo|sobre voce|apresentacao|professional bio)\b/ },
  { type: "EDUCATION_INSTITUTION", pattern: /\b(education|formacao academica|educacao)\b/ },
  { type: "EXPERIENCE", pattern: /\b(experience|experiencia|work history|employment history)\b/ },
  { type: "FULL_NAME", pattern: /\b(full name|first name|last name|nome completo|nome|candidate name)\b/ },
  { type: "DESCRIPTION", pattern: /\b(descricao|description|responsibilities|details)\b/ }
];

export function detectFormFields(root: ParentNode): DetectedField[] {
  const candidates = root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
    "input, textarea, select"
  );
  const results: DetectedField[] = [];

  candidates.forEach((element) => {
    if (!isEligible(element)) return;
    const label = getFieldLabel(element);
    const identifier = [
      element.name, element.id, element.getAttribute("autocomplete"),
      element.getAttribute("placeholder"), element.getAttribute("aria-label"), label
    ].filter(Boolean).join(" ");
    results.push({
      element,
      label: label || element.name || element.id || "Campo sem identificação",
      type: classifyField(element, identifier),
      identifier
    });
  });

  return results;
}

function isEligible(
  element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
): boolean {
  if (element.disabled) return false;
  if (!(element instanceof HTMLSelectElement) && element.readOnly) return false;
  if (element instanceof HTMLInputElement && EXCLUDED_INPUT_TYPES.has(element.type.toLowerCase())) return false;
  if (element.getAttribute("aria-hidden") === "true" || element.closest("[aria-hidden='true'], [hidden]")) return false;

  const style = window.getComputedStyle(element);
  return style.display !== "none" && style.visibility !== "hidden";
}

function getFieldLabel(
  element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
): string {
  const explicitLabel = element.labels
    ? Array.from(element.labels).map((label) => label.innerText.trim()).join(" ")
    : "";
  if (explicitLabel) return explicitLabel;

  const ariaLabel = element.getAttribute("aria-label");
  if (ariaLabel) return ariaLabel.trim();

  const labelledBy = element.getAttribute("aria-labelledby");
  if (labelledBy) {
    const text = labelledBy.split(/\s+/)
      .map((id) => element.ownerDocument.getElementById(id)?.textContent?.trim() ?? "")
      .filter(Boolean).join(" ");
    if (text) return text;
  }

  const placeholder = element.getAttribute("placeholder");
  if (placeholder) return placeholder.trim();
  return element.parentElement?.innerText?.trim().slice(0, 100) ?? "";
}

function classifyField(
  element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
  identifier: string
): FieldType {
  if (element instanceof HTMLInputElement) {
    if (element.type === "email") return "EMAIL";
    if (element.type === "tel") return "PHONE";
  }

  const normalized = identifier.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return CLASSIFIERS.find(({ pattern }) => pattern.test(normalized))?.type ?? "UNKNOWN";
}
