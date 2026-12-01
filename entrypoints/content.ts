import { createShadowRootUi } from "wxt/utils/content-script-ui/shadow-root";
import {
  detectFormFields,
  type DetectedField
} from "../src/lib/detection";
import { TEST_PROFILE, TEST_PROFILE_SECOND_EXPERIENCE } from "../src/mocks/test-profile";

export default defineContentScript({
  matches: ["http://*/*", "https://*/*"],
  runAt: "document_idle",

  async main(ctx) {
    const ui = await createShadowRootUi(ctx, {
      name: "vagalumi-inpage",
      position: "overlay",
      anchor: "body",
      onMount(container) {
        mountVagaLumi(container);
      }
    });

    ui.mount();
  }
});

function mountVagaLumi(container: HTMLElement): void {
  const host = document.createElement("div");
  host.className = "vagalumi-root";

  const style = document.createElement("style");
  style.textContent = `
    :host { all: initial; }
    * { box-sizing: border-box; }
    .vl-launcher {
      position: fixed; right: 22px; bottom: 22px; z-index: 2147483647;
      border: 0; border-radius: 999px; padding: 12px 17px;
      background: #191936; color: #fff; font: 600 14px/1.2 system-ui, sans-serif;
      box-shadow: 0 5px 22px #0003; cursor: pointer;
    }
    .vl-panel {
      position: fixed; right: 22px; bottom: 76px; z-index: 2147483647;
      width: min(370px, calc(100vw - 32px)); max-height: min(620px, calc(100vh - 110px));
      overflow: auto; border: 1px solid #dedee8; border-radius: 16px;
      background: #fff; color: #202033; box-shadow: 0 12px 42px #0003;
      font: 14px/1.45 system-ui, sans-serif;
    }
    .vl-header { display:flex; align-items:center; justify-content:space-between; padding:16px 17px 12px; border-bottom:1px solid #eeeef3; }
    .vl-title { font-size:16px; font-weight:750; }
    .vl-subtitle { color:#68687b; font-size:12px; margin-top:2px; }
    .vl-close { border:0; background:transparent; color:#55556a; font-size:22px; cursor:pointer; }
    .vl-body { padding:14px 17px 17px; }
    .vl-count { color:#57576b; font-size:12px; margin-bottom:10px; }
    .vl-list { display:grid; gap:8px; margin:0; padding:0; list-style:none; }
    .vl-item { border:1px solid #e8e8ef; border-radius:10px; padding:9px 10px; }
    .vl-item label { display:flex; align-items:flex-start; gap:8px; cursor:pointer; }
    .vl-item input { margin:3px 0 0; accent-color:#6262c9; }
    .vl-field-name { font-weight:650; display:block; }
    .vl-field-meta { display:block; color:#77778a; font-size:11px; overflow-wrap:anywhere; }
    .vl-actions { display:flex; gap:8px; margin-top:14px; }
    .vl-button { border:0; border-radius:9px; padding:10px 12px; cursor:pointer; font:650 13px system-ui,sans-serif; }
    .vl-primary { background:#191936; color:#fff; flex:1; }
    .vl-secondary { background:#f0f0f5; color:#29293b; }
    .vl-message { color:#656579; font-size:12px; margin-top:10px; }
    .vl-empty { padding:14px; background:#f7f7fa; border-radius:10px; color:#656579; }
    .vl-warning { font-size:11px; color:#77778a; margin-top:12px; }
  `;

  const launcher = document.createElement("button");
  launcher.className = "vl-launcher";
  launcher.type = "button";
  launcher.textContent = "✦ VagaLumi";

  const panel = document.createElement("section");
  panel.className = "vl-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Assistente VagaLumi");

  host.append(style, launcher, panel);
  container.append(host);

  let detected: DetectedField[] = [];

  const renderPanel = (selectedBeforeRefresh?: Set<Element>): void => {
    detected = detectFormFields(document);
    panel.replaceChildren();

    const header = document.createElement("div");
    header.className = "vl-header";

    const heading = document.createElement("div");
    const title = document.createElement("div");
    title.className = "vl-title";
    title.textContent = "VagaLumi";
    const subtitle = document.createElement("div");
    subtitle.className = "vl-subtitle";
    subtitle.textContent = "Assistente de candidatura";
    heading.append(title, subtitle);

    const close = document.createElement("button");
    close.className = "vl-close";
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", "Fechar painel");
    close.addEventListener("click", () => { panel.hidden = true; });

    header.append(heading, close);

    const body = document.createElement("div");
    body.className = "vl-body";

    const count = document.createElement("div");
    count.className = "vl-count";
    count.textContent = `${detected.length} campo(s) identificados nesta página`;
    body.append(count);

    if (detected.length === 0) {
      const empty = document.createElement("div");
      empty.className = "vl-empty";
      empty.textContent = "Não encontrei campos de formulário compatíveis nesta página. Tente abrir a etapa que contém os dados da candidatura.";
      body.append(empty);
    } else {
      const list = document.createElement("ul");
      list.className = "vl-list";

      detected.forEach((field, index) => {
        const item = document.createElement("li");
        item.className = "vl-item";

        const label = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = selectedBeforeRefresh
          ? selectedBeforeRefresh.has(field.element)
          : field.type !== "UNKNOWN";
        checkbox.dataset.fieldIndex = String(index);
        checkbox.disabled = field.type === "UNKNOWN";

        const text = document.createElement("span");
        const name = document.createElement("span");
        name.className = "vl-field-name";
        name.textContent = field.label || `Campo ${index + 1}`;
        const meta = document.createElement("span");
        meta.className = "vl-field-meta";
        meta.textContent = `${field.type} · ${field.element.tagName.toLowerCase()}`;
        text.append(name, meta);
        label.append(checkbox, text);
        item.append(label);
        list.append(item);
      });

      body.append(list);

      const actions = document.createElement("div");
      actions.className = "vl-actions";

      const rescan = document.createElement("button");
      rescan.className = "vl-button vl-secondary";
      rescan.type = "button";
      rescan.textContent = "Reexaminar";
      rescan.addEventListener("click", () => renderPanel());

      const fill = document.createElement("button");
      fill.className = "vl-button vl-primary";
      fill.type = "button";
      fill.textContent = "Preencher perfil fictício";
      fill.addEventListener("click", () => {
        const selected = Array.from(
          panel.querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-field-index]:checked')
        );
        const selectedFields = selected
          .map((checkbox) => detected[Number(checkbox.dataset.fieldIndex)])
          .filter((field): field is DetectedField => field !== undefined);

        const filled = fillWithDemoData(selectedFields);
        message.textContent = `${filled} campo(s) preenchido(s) com dados fictícios de demonstração.`;
      });

      actions.append(rescan, fill);
      body.append(actions);
    }

    const message = document.createElement("div");
    message.className = "vl-message";
    message.setAttribute("role", "status");
    body.append(message);

    const warning = document.createElement("div");
    warning.className = "vl-warning";
    warning.textContent = "Perfil fictício de teste. Nada é enviado a um servidor e o formulário nunca é enviado automaticamente.";
    body.append(warning);

    panel.append(header, body);
  };

  launcher.addEventListener("click", () => {
    const willOpen = panel.hidden;
    if (willOpen) renderPanel();
    panel.hidden = !willOpen;
  });

  // Atualiza a lista quando um formulário dinâmico adiciona ou altera campos.
  // O observer fica fora do Shadow DOM e ignora mudanças feitas pela própria UI.
  let refreshTimer: ReturnType<typeof setTimeout> | undefined;
  let nextElementId = 0;
  const elementIds = new WeakMap<Element, number>();
  const getFieldSignature = (): string => detectFormFields(document)
    .map((field) => {
      let elementId = elementIds.get(field.element);
      if (elementId === undefined) {
        elementId = ++nextElementId;
        elementIds.set(field.element, elementId);
      }
      return `${elementId}|${field.identifier}|${field.type}`;
    })
    .join("\n");
  let lastFieldSignature = "";

  const observer = new MutationObserver((mutations) => {
    const pageChanged = mutations.some((mutation) => {
      const target = mutation.target;
      return target !== host && !host.contains(target as Node);
    });
    if (!pageChanged) return;

    if (refreshTimer !== undefined) clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      const nextSignature = getFieldSignature();
      if (nextSignature === lastFieldSignature) return;
      lastFieldSignature = nextSignature;

      if (!panel.hidden) {
        const selected = new Set<DetectedField["element"]>(
          Array.from(panel.querySelectorAll<HTMLInputElement>(
            'input[type="checkbox"][data-field-index]:checked'
          )).map((checkbox) => detected[Number(checkbox.dataset.fieldIndex)]?.element)
            .filter((element): element is DetectedField["element"] => element !== undefined)
        );
        renderPanel(selected);
      }
    }, 180);
  });

  lastFieldSignature = getFieldSignature();
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["aria-hidden", "class", "disabled", "hidden", "id", "name", "placeholder", "readonly", "style", "type", "autocomplete", "aria-label", "aria-labelledby"],
    characterData: true,
    childList: true,
    subtree: true
  });
}

function fillWithDemoData(fields: DetectedField[]): number {
  let filled = 0;

  for (const field of fields) {
    const normalizedIdentifier = field.identifier.normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const isSecondExperience = /\b(second|segunda|segundo|experience 2|experiencia 2|job 2)\b/.test(normalizedIdentifier);
    const value = (isSecondExperience ? TEST_PROFILE_SECOND_EXPERIENCE : TEST_PROFILE)[field.type];
    if (!value) continue;

    const element = field.element;
    if (element instanceof HTMLInputElement) {
      setNativeValue(element, value);
    } else if (element instanceof HTMLTextAreaElement) {
      setNativeValue(element, value);
    } else if (element instanceof HTMLSelectElement) {
      const normalize = (text: string): string => text.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
      const normalizedValue = normalize(value);
      const option = Array.from(element.options).find((item) =>
        normalize(item.value) === normalizedValue || normalize(item.textContent ?? "") === normalizedValue
      );
      if (option) {
        element.value = option.value;
        element.dispatchEvent(new Event("change", { bubbles: true }));
        filled++;
      }
      continue;
    } else {
      continue;
    }

    filled++;
  }

  return filled;
}

function setNativeValue(
  element: HTMLInputElement | HTMLTextAreaElement,
  value: string
): void {
  const prototype = element instanceof HTMLInputElement
    ? HTMLInputElement.prototype
    : HTMLTextAreaElement.prototype;

  const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
  setter?.call(element, value);
  element.dispatchEvent(new Event("input", { bubbles: true }));
  element.dispatchEvent(new Event("change", { bubbles: true }));
}
