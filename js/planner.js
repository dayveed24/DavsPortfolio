// ============================================================
// planner.js — Academic Planner interactive task manager
// Demonstrates: arrays & functions, DOM manipulation,
// event handling, dynamic content updates, localStorage
// ============================================================

(function () {
  'use strict';

  var STORAGE_KEY = 'cos106-academic-planner-tasks';

  // ---- Seed data shown the very first time a visitor opens the page ----
  var SEED_TASKS = [
    { id: cryptoId(), title: 'Submit COS 106 term project', due: addDays(4), priority: 'high', done: false },
    { id: cryptoId(), title: 'Read Chapter 7 — Database Normalization', due: addDays(2), priority: 'medium', done: false },
    { id: cryptoId(), title: 'Push project repo to GitHub', due: addDays(1), priority: 'high', done: true }
  ];

  /** All tasks currently held in memory (array of task objects). */
  var tasks = loadTasks();

  /** Current filter: 'all' | 'pending' | 'done' */
  var currentFilter = 'all';

  // ---- DOM references ----
  var form = document.getElementById('task-form');
  var titleInput = document.getElementById('task-title');
  var dueInput = document.getElementById('task-due');
  var priorityInput = document.getElementById('task-priority');
  var list = document.getElementById('task-list');
  var filterButtons = document.querySelectorAll('.filter-btn');
  var clearCompletedBtn = document.getElementById('clear-completed');

  var statTotal = document.getElementById('stat-total');
  var statPending = document.getElementById('stat-pending');
  var statDone = document.getElementById('stat-done');

  // ---------------------------------------------------------
  // Helper functions
  // ---------------------------------------------------------

  function cryptoId() {
    return 't-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }

  function addDays(n) {
    var d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10); // YYYY-MM-DD
  }

  function loadTasks() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (err) {
      console.warn('Could not read saved tasks, starting fresh.', err);
    }
    return SEED_TASKS;
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.warn('Could not save tasks to localStorage.', err);
    }
  }

  function formatDueDate(isoDate) {
    if (!isoDate) return 'No due date';
    var due = new Date(isoDate + 'T00:00:00');
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var diffMs = due - today;
    var diffDays = Math.round(diffMs / 86400000);

    var formatted = due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    if (diffDays === 0) return formatted + ' · due today';
    if (diffDays === 1) return formatted + ' · due tomorrow';
    if (diffDays > 1) return formatted + ' · in ' + diffDays + ' days';
    return formatted + ' · overdue';
  }

  function getFilteredTasks() {
    if (currentFilter === 'pending') return tasks.filter(function (t) { return !t.done; });
    if (currentFilter === 'done') return tasks.filter(function (t) { return t.done; });
    return tasks;
  }

  // ---------------------------------------------------------
  // Rendering
  // ---------------------------------------------------------

  function render() {
    var visible = getFilteredTasks();
    list.innerHTML = '';

    if (visible.length === 0) {
      var empty = document.createElement('li');
      empty.className = 'empty-state';
      empty.innerHTML =
        '<div class="glyph">—</div>' +
        '<p>' + (tasks.length === 0
          ? 'No tasks yet. Add your first assignment above.'
          : 'Nothing here for this filter.') + '</p>';
      list.appendChild(empty);
    } else {
      visible.forEach(function (task) {
        list.appendChild(buildTaskElement(task));
      });
    }

    updateStats();
  }

  function buildTaskElement(task) {
    var li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' done' : '');
    li.dataset.id = task.id;

    // Checkbox
    var check = document.createElement('button');
    check.type = 'button';
    check.className = 'task-check';
    check.setAttribute('aria-label', task.done ? 'Mark as not done' : 'Mark as done');
    check.addEventListener('click', function () { toggleDone(task.id); });

    // Info block
    var info = document.createElement('div');
    info.className = 'task-info';

    var title = document.createElement('div');
    title.className = 'task-title';
    title.textContent = task.title;

    var meta = document.createElement('div');
    meta.className = 'task-meta';

    var dueSpan = document.createElement('span');
    dueSpan.textContent = '📅 ' + formatDueDate(task.due);

    var priSpan = document.createElement('span');
    priSpan.className = 'tag-priority ' + task.priority;
    priSpan.textContent = task.priority;

    meta.appendChild(dueSpan);
    meta.appendChild(priSpan);
    info.appendChild(title);
    info.appendChild(meta);

    // Status chip (redundant-visual, purely decorative on wide screens)
    var statusChip = document.createElement('span');
    statusChip.className = 'chip';
    statusChip.textContent = task.done ? 'Done' : 'Pending';

    // Delete button
    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'task-delete';
    del.setAttribute('aria-label', 'Delete task: ' + task.title);
    del.innerHTML = '✕';
    del.addEventListener('click', function () { deleteTask(task.id); });

    li.appendChild(check);
    li.appendChild(info);
    li.appendChild(statusChip);
    li.appendChild(del);

    return li;
  }

  function updateStats() {
    var total = tasks.length;
    var done = tasks.filter(function (t) { return t.done; }).length;
    statTotal.textContent = total;
    statDone.textContent = done;
    statPending.textContent = total - done;
  }

  // ---------------------------------------------------------
  // Task operations
  // ---------------------------------------------------------

  function addTask(title, due, priority) {
    tasks.unshift({
      id: cryptoId(),
      title: title,
      due: due || '',
      priority: priority || 'medium',
      done: false
    });
    saveTasks();
    render();
  }

  function toggleDone(id) {
    tasks = tasks.map(function (t) {
      if (t.id === id) {
        return Object.assign({}, t, { done: !t.done });
      }
      return t;
    });
    saveTasks();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter(function (t) { return t.id !== id; });
    saveTasks();
    render();
  }

  function clearCompleted() {
    tasks = tasks.filter(function (t) { return !t.done; });
    saveTasks();
    render();
  }

  // ---------------------------------------------------------
  // Event listeners
  // ---------------------------------------------------------

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var title = titleInput.value.trim();
    if (!title) {
      titleInput.focus();
      return;
    }
    addTask(title, dueInput.value, priorityInput.value);
    form.reset();
    priorityInput.value = 'medium';
    titleInput.focus();
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentFilter = btn.dataset.filter;
      filterButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      render();
    });
  });

  clearCompletedBtn.addEventListener('click', clearCompleted);

  // ---------------------------------------------------------
  // Initial paint
  // ---------------------------------------------------------
  saveTasks(); // persist seed data on first-ever visit
  render();

})();
