const STORAGE_KEY = "aurora.local.v1";
const initialState = { messages: [], memories: [] };
let state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && Array.isArray(saved.messages) && Array.isArray(saved.memories) ? saved : initialState;
  } catch {
    return initialState;
  }
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" })[char]);
}
function formatDate(value) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle:"short", timeStyle:"short" }).format(new Date(value));
}

const messagesEl = document.querySelector("#messages");
const memoryList = document.querySelector("#memoryList");

function renderMessages() {
  messagesEl.innerHTML = state.messages.map(message => `
    <article class="message ${message.role === "user" ? "user" : "system"}">
      <small>${message.role === "user" ? "VOCÊ" : "AURORA · NÚCLEO LOCAL"}</small>
      ${escapeHtml(message.text)}
      <small>${formatDate(message.createdAt)}</small>
    </article>`).join("");
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
function renderMemories() {
  if (!state.memories.length) {
    memoryList.innerHTML = '<p class="empty">Ainda não há registros. Guarde aqui uma ideia importante para encontrar depois.</p>';
    return;
  }
  memoryList.innerHTML = state.memories.map(item => `
    <article class="memory-item">
      <p>${escapeHtml(item.text)}<small>${formatDate(item.createdAt)}</small></p>
      <button class="delete-memory" data-delete="${item.id}" aria-label="Apagar memória">×</button>
    </article>`).join("");
}
function addMessage(role, text) {
  state.messages.push({ role, text, createdAt: new Date().toISOString() });
  saveState();
  renderMessages();
}

document.querySelector("#chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("#messageInput");
  const text = input.value.trim();
  if (!text) return;
  addMessage("user", text);
  input.value = "";
  addMessage("system", "Recebi seu registro e ele foi salvo neste navegador. Ainda não estou conectada a um modelo de inteligência artificial; essa será uma das próximas etapas do projeto.");
});

document.querySelector("#memoryForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("#memoryInput");
  const text = input.value.trim();
  if (!text) return;
  state.memories.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), text, createdAt: new Date().toISOString() });
  saveState();
  input.value = "";
  renderMemories();
});

memoryList.addEventListener("click", event => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;
  state.memories = state.memories.filter(item => item.id !== button.dataset.delete);
  saveState();
  renderMemories();
});

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    document.querySelectorAll(".view").forEach(section => section.classList.add("hidden"));
    document.querySelector("#" + (view === "chat" ? "chatView" : "memoryView")).classList.remove("hidden");
    document.querySelectorAll("[data-view]").forEach(item => item.classList.toggle("active", item === button));
    if (view === "memory") renderMemories();
  });
});

document.querySelector("#exportButton").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ exportedAt:new Date().toISOString(), ...state }, null, 2)], { type:"application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "aurora-dados-locais.json";
  link.click();
  URL.revokeObjectURL(url);
});

document.querySelector("#clearButton").addEventListener("click", () => {
  if (!confirm("Apagar todas as conversas e memórias salvas neste navegador? Esta ação não pode ser desfeita.")) return;
  state = { messages:[], memories:[] };
  saveState();
  renderMessages();
  renderMemories();
});

renderMessages();
renderMemories();
