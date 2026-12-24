const STORAGE_KEY = 'practice-tasks';

const form = document.getElementById('form');
const input = document.getElementById('text');
const list = document.getElementById('list');
const message = document.getElementById('message');

let tasks = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) {
      return saved.filter(item => typeof item === 'string' && item.trim().length > 0);
    }
  } catch {
    // Ignore malformed storage data and start with an empty list.
  }
  return [];
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    setMessage('Could not save tasks in this browser.', true);
  }
}

function setMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

function render() {
  list.replaceChildren();

  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'No tasks yet. Add one above.';
    list.append(empty);
    return;
  }

  tasks.forEach((text, index) => {
    const row = document.createElement('li');

    const label = document.createElement('span');
    label.textContent = text;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'delete-btn';
    button.textContent = 'Delete';
    button.setAttribute('aria-label', `Delete task: ${text}`);
    button.addEventListener('click', () => {
      tasks.splice(index, 1);
      save();
      render();
      setMessage('Task deleted.');
    });

    row.append(label, button);
    list.append(row);
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    setMessage('Please enter a task.', true);
    input.focus();
    return;
  }

  tasks.push(text);
  save();
  render();
  input.value = '';
  input.focus();
  setMessage('Task added.');
});

render();
