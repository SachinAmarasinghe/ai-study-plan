/* AI Application Engineer Study Plan — progress tracker
 * Plain JavaScript, no build step. Progress is stored in localStorage and,
 * optionally, synced to a private GitHub Gist so it follows you across devices.
 */
(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // Plan content. Edit freely: ids must stay unique and stable, because
  // progress is saved by id.
  // ---------------------------------------------------------------------------
  var DEFAULT_START = '2026-12-07';

  var PLAN = [
    {
      id: 'p1', title: 'Phase 1: Python basics', weeks: [1, 4],
      goal: 'Write and run small Python programs and a basic API without looking everything up. Focus on what differs from JavaScript.',
      resources: [
        { id: 'p1r1', title: 'The Python Tutorial (official)', url: 'https://docs.python.org/3/tutorial/', meta: 'Weeks 1–2 · written for programmers new to Python' },
        { id: 'p1r2', title: 'FastAPI tutorial', url: 'https://fastapi.tiangolo.com/tutorial/', meta: 'Week 3 · REST APIs with type hints' }
      ],
      tasks: [
        { id: 'p1t1', text: 'Finish chapters 3–9 of the official tutorial, typing the examples yourself' },
        { id: 'p1t2', text: 'Note the JS → Python differences that trip you up (truthiness, list/dict methods, imports, async)' },
        { id: 'p1t3', text: 'Learn virtual environments (venv or uv), pip, .env files, and calling an HTTP API with httpx or requests' },
        { id: 'p1t4', text: 'Build a small FastAPI app with two endpoints and run it locally' },
        { id: 'p1t5', text: 'Write one pytest test for it' },
        { id: 'p1t6', text: 'Call an LLM API from Python and print the reply' },
        { id: 'p1m', text: 'Milestone: Python FastAPI back end that calls an LLM API, pushed to GitHub' }
      ]
    },
    {
      id: 'p2', title: 'Phase 2: How LLMs work', weeks: [5, 6],
      goal: 'Understand what happens inside the model you call, so agent behaviour makes sense later. Aim for intuition, not math.',
      resources: [
        { id: 'p2r1', title: 'Neural Networks series — 3Blue1Brown', url: 'https://www.3blue1brown.com/topics/neural-networks', meta: '~3 h · chapters 5–7 matter most' },
        { id: 'p2r2', title: 'Deep Dive into LLMs like ChatGPT — Andrej Karpathy', url: 'https://youtu.be/7xTGNNLPyMI', meta: '~3.5 h' },
        { id: 'p2r3', title: 'Stanford CME295 Transformers & LLMs — Amidi', url: 'https://cme295.stanford.edu/syllabus/', meta: '~8 h · Transformer, LLMs, Agentic LLMs, Evaluation lectures first' }
      ],
      tasks: [
        { id: 'p2t1', text: 'Write a one-page note: tokens, context window, temperature, why models hallucinate' },
        { id: 'p2t2', text: 'Experiment with temperature and the system prompt on your Phase 1 script; record what changes' },
        { id: 'p2m', text: 'Milestone: LLM notes and prompt experiments in the repo' }
      ]
    },
    {
      id: 'p3', title: 'Phase 3: Building agents', weeks: [7, 10],
      goal: 'Build your first working agent and learn to find out why it fails.',
      resources: [
        { id: 'p3r1', title: 'Agentic AI — Andrew Ng (DeepLearning.AI)', url: 'https://www.deeplearning.ai/courses/agentic-ai/', meta: 'Weeks 7–8 · ~8 h video · free videos; certificate needs Pro' },
        { id: 'p3r2', title: 'Context Engineering for Agents — LangChain', url: 'https://youtu.be/4GiqzUHD5AA', meta: 'Week 8 · 22 min' },
        { id: 'p3r3', title: 'Building Agents with MCP — Mahesh Murag', url: 'https://youtu.be/kQmXtrmQ5Zg', meta: 'Week 9 · workshop' },
        { id: 'p3r4', title: "Don't Build Agents, Build Skills Instead — Barry Zhang & Mahesh Murag", url: 'https://youtu.be/CEvIs9y1uog', meta: 'Week 10 · talk' },
        { id: 'p3r5', title: 'Error Analysis — Hamel Husain', url: 'https://youtu.be/e2i6JbU2R-s', meta: 'Week 10 · 12 min' },
        { id: 'p3r6', title: 'Claude Code in Action — Anthropic Academy (optional)', url: 'https://anthropic.skilljar.com/', meta: 'Optional · free certificate' }
      ],
      tasks: [
        { id: 'p3t1', text: 'Week 9: build a document Q&A agent with at least two tools, one exposed as an MCP server' },
        { id: 'p3t2', text: 'Week 10: log 20–30 real runs and read the traces' },
        { id: 'p3t3', text: 'Week 10: list the top three failure types with a fix for each' },
        { id: 'p3m', text: 'Milestone: working agent with tools + MCP server, plus a written error analysis' }
      ]
    },
    {
      id: 'p4', title: 'Phase 4: Stanford CS 329Z Engineering AI Agents', weeks: [11, 22],
      goal: 'Go from "my agent works once" to "my agent works reliably". The homework and project are the valuable part.',
      resources: [
        { id: 'p4r1', title: 'Engineering AI Systems that Endure the Bitter Lesson — Omar Khattab', url: 'https://youtu.be/qdmxApz3EJI', meta: 'Watch first · DSPy background' },
        { id: 'p4r2', title: 'CS 329Z course site (lectures, slides, readings)', url: 'https://cs329z.stanford.edu/', meta: 'Weeks 11–20' }
      ],
      tasks: [
        { id: 'p4t1', text: 'Weeks 11–12: agent foundations, LLM internals, RAG' },
        { id: 'p4t2', text: 'Weeks 13–14: tool use and MCP, frameworks (DSPy, LangGraph)' },
        { id: 'p4t3', text: 'Weeks 15–16: agent design patterns, memory, multi-agent systems' },
        { id: 'p4t4', text: 'Weeks 17–18: optimization, data for agents, evaluation and LLM-as-judge' },
        { id: 'p4t5', text: 'Weeks 19–20: safety, guardrails, prompt injection; coding and personal agents' },
        { id: 'p4t6', text: 'Do the homework assignments if the handouts are public' },
        { id: 'p4t7', text: "Rebuild your Phase 3 agent's RAG and tool loop from scratch" },
        { id: 'p4t8', text: 'Rewrite one part in DSPy and one in LangGraph; note which you prefer and why' },
        { id: 'p4t9', text: 'Build an eval set of 20–50 test cases and track the score as you change things' },
        { id: 'p4t10', text: 'Add a prompt-injection test and a guardrail' },
        { id: 'p4t11', text: 'Add a React front end (English/French, accessible)' },
        { id: 'p4m', text: 'Milestone (weeks 21–22): README with design + eval results, and a 3–5 minute demo video' }
      ]
    },
    {
      id: 'any', title: 'Watch anytime', weeks: null,
      goal: "These don't depend on the phases. Fit them into weekends or commutes.",
      resources: [
        { id: 'anyr1', title: 'Software Is Changing (Again) — Andrej Karpathy', url: 'https://youtu.be/LCEmiRjPEtQ', meta: 'Good first watch' },
        { id: 'anyr2', title: 'Berkeley Agentic AI MOOC — Dawn Song', url: 'https://rdi.berkeley.edu/agentic-ai/f25', meta: '12 lectures, ~2 h each · one every week or two from Phase 3' }
      ],
      tasks: []
    },
    {
      id: 'next', title: 'Next: WatSPEED back-end courses', weeks: null,
      goal: 'From about May 2027. Prices in CAD before tax, as listed Nov 30, 2026. Only one discount applies per purchase.',
      resources: [
        { id: 'nextr1', title: 'Back-End Frameworks and Architecture', url: 'https://watspeed.uwaterloo.ca/programs-and-courses/course-back-end-frameworks-and-architecture.html', meta: '$995 · 10 weeks · start here' },
        { id: 'nextr2', title: 'Security, Database Design, and Concurrency', url: 'https://watspeed.uwaterloo.ca/programs-and-courses/course-security-database-design-concurrency.html', meta: '$995 · 10 weeks' },
        { id: 'nextr3', title: 'Cloud Services', url: 'https://watspeed.uwaterloo.ca/programs-and-courses/course-cloud-services.html', meta: '$995 · 10 weeks' },
        { id: 'nextr4', title: 'Coding Agents (optional)', url: 'https://watspeed.uwaterloo.ca/programs-and-courses/course-coding-agents.html', meta: '$699 · 3 weeks' },
        { id: 'nextr5', title: 'Discounts (early bird EARLY10, bundle)', url: 'https://watspeed.uwaterloo.ca/programs-and-courses/discounts-general-early-bird-and-alumni.html#bundle', meta: 'Early bird 10% if registered 4 weeks before start' }
      ],
      tasks: [
        { id: 'nextt1', text: 'March 2027: check Back-End Frameworks start dates and register 4 weeks early with EARLY10' },
        { id: 'nextt2', text: 'Decide: full certificate (bundle) or just the back-end courses' }
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // Storage
  // ---------------------------------------------------------------------------
  var KEY_STATE = 'aiplan.state.v1';
  var KEY_SYNC = 'aiplan.sync.v1';
  var KEY_THEME = 'aiplan.theme';
  var GIST_FILE = 'ai-study-progress.json';
  var DAY = 864e5;

  function readJSON(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage full or blocked */ }
  }

  function normalize(s) {
    s = s && typeof s === 'object' ? s : {};
    return {
      version: 1,
      startDate: /^\d{4}-\d{2}-\d{2}$/.test(s.startDate || '') ? s.startDate : DEFAULT_START,
      done: s.done && typeof s.done === 'object' ? s.done : {},
      notes: s.notes && typeof s.notes === 'object' ? s.notes : {},
      updatedAt: typeof s.updatedAt === 'number' ? s.updatedAt : 0
    };
  }

  var state = normalize(readJSON(KEY_STATE, null));
  var sync = readJSON(KEY_SYNC, { token: '', gistId: '' }) || { token: '', gistId: '' };
  var openNotes = {};

  function touch() {
    state.updatedAt = Date.now();
    writeJSON(KEY_STATE, state);
    schedulePush();
  }

  // ---------------------------------------------------------------------------
  // Dates
  // ---------------------------------------------------------------------------
  function parseDate(str) {
    var p = str.split('-').map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function fmt(d) { return d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }); }
  function fmtFull(d) { return d.toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' }); }

  function currentWeek() {
    var diff = Math.round((today() - parseDate(state.startDate)) / DAY);
    return diff < 0 ? 0 : Math.floor(diff / 7) + 1; // 0 = not started
  }
  function weekRange(weeks) {
    var start = parseDate(state.startDate);
    return fmt(addDays(start, (weeks[0] - 1) * 7)) + ' – ' + fmt(addDays(start, weeks[1] * 7 - 1));
  }

  // ---------------------------------------------------------------------------
  // Progress maths
  // ---------------------------------------------------------------------------
  function itemsOf(phase) { return phase.resources.concat(phase.tasks); }
  function countDone(items) { return items.filter(function (i) { return state.done[i.id]; }).length; }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  // Expected items done by now, counting only scheduled phases
  function expectedDone(week) {
    var exp = 0;
    PLAN.forEach(function (ph) {
      if (!ph.weeks) return;
      var len = ph.weeks[1] - ph.weeks[0] + 1;
      // treat the current week as half done
      var elapsed = Math.min(Math.max(week - ph.weeks[0] + 0.5, 0), len);
      exp += itemsOf(ph).length * (elapsed / len);
    });
    return exp;
  }

  // ---------------------------------------------------------------------------
  // Rendering
  // ---------------------------------------------------------------------------
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  function bar(p, extraClass) {
    var span = el('span');
    span.style.width = p + '%';
    return el('div', { class: 'bar' + (p === 100 ? ' done' : '') + (extraClass ? ' ' + extraClass : ''), role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(p) }, [span]);
  }

  function renderItem(item, isResource) {
    var checked = !!state.done[item.id];
    var hasNote = !!(state.notes[item.id] || '').trim();

    var box = el('input', { type: 'checkbox', id: 'cb-' + item.id, 'aria-label': (isResource ? item.title : item.text) });
    box.checked = checked;
    box.addEventListener('change', function () {
      if (box.checked) state.done[item.id] = Date.now(); else delete state.done[item.id];
      touch();
      render();
      var again = document.getElementById('cb-' + item.id);
      if (again) again.focus();
    });

    var main = isResource
      ? el('a', { class: 'item-main', href: item.url, target: '_blank', rel: 'noopener' }, [item.title])
      : el('span', { class: 'item-main' }, [item.text]);

    var text = el('div', { class: 'item-text' }, [main, isResource && item.meta ? el('span', { class: 'item-sub', text: item.meta }) : null]);
    if (checked && typeof state.done[item.id] === 'number' && state.done[item.id] > 1) {
      text.appendChild(el('div', { class: 'done-date', text: '✓ ' + fmtFull(new Date(state.done[item.id])) }));
    }

    var noteBtn = el('button', {
      type: 'button', class: 'btn small note-btn' + (hasNote ? ' has-note' : ''),
      'aria-expanded': String(!!openNotes[item.id]),
      title: hasNote ? 'Edit note' : 'Add note'
    }, [hasNote ? 'Note ✎' : 'Note']);

    var li = el('li', { class: 'item' + (checked ? ' checked' : '') }, [el('div', { class: 'item-row' }, [box, text, noteBtn])]);

    function addArea() {
      var ta = el('textarea', { class: 'note', placeholder: 'What did you learn? Links to commits, questions…', 'aria-label': 'Note' });
      ta.value = state.notes[item.id] || '';
      var t;
      ta.addEventListener('input', function () {
        clearTimeout(t);
        t = setTimeout(function () {
          if (ta.value.trim()) state.notes[item.id] = ta.value; else delete state.notes[item.id];
          noteBtn.classList.toggle('has-note', !!ta.value.trim());
          noteBtn.textContent = ta.value.trim() ? 'Note ✎' : 'Note';
          touch();
        }, 500);
      });
      li.appendChild(ta);
      return ta;
    }
    if (openNotes[item.id]) addArea();

    noteBtn.addEventListener('click', function () {
      openNotes[item.id] = !openNotes[item.id];
      noteBtn.setAttribute('aria-expanded', String(openNotes[item.id]));
      var existing = li.querySelector('textarea');
      if (openNotes[item.id] && !existing) addArea().focus();
      if (!openNotes[item.id] && existing) existing.remove();
    });

    return li;
  }

  var openPhases = null; // remembers which phases the user expanded

  function render() {
    var week = currentWeek();
    var lastWeek = 22;

    // Header line
    var start = parseDate(state.startDate);
    var line;
    if (week === 0) {
      var days = Math.round((start - today()) / DAY);
      line = 'Starts ' + fmtFull(start) + ' (in ' + days + ' day' + (days === 1 ? '' : 's') + ')';
    } else if (week > lastWeek) {
      line = 'Week ' + week + ' · core plan finished ' + fmtFull(addDays(start, lastWeek * 7 - 1));
    } else {
      line = 'Week ' + week + ' of ' + lastWeek + ' · started ' + fmtFull(start);
    }
    $('weekLine').textContent = line;

    // Overall (scheduled phases only)
    var scheduled = PLAN.filter(function (p) { return p.weeks; });
    var all = [].concat.apply([], scheduled.map(itemsOf));
    var done = countDone(all);
    var p = pct(done, all.length);
    $('overallPct').textContent = p + '%';
    $('overallCount').textContent = done + ' of ' + all.length + ' items in phases 1–4';
    var ob = $('overallBar');
    ob.style.width = p + '%';
    ob.parentNode.classList.toggle('done', p === 100);
    ob.parentNode.setAttribute('role', 'progressbar');
    ob.parentNode.setAttribute('aria-valuenow', String(p));

    // On-track status
    var st = $('trackStatus');
    st.className = 'status';
    if (week === 0) {
      st.textContent = 'Not started yet';
    } else {
      var diff = done - Math.round(expectedDone(week));
      if (diff >= 0) { st.textContent = diff === 0 ? 'On track' : 'Ahead by ' + diff; st.classList.add('good'); }
      else if (diff >= -3) { st.textContent = 'Slightly behind (' + -diff + ')'; st.classList.add('warn'); }
      else { st.textContent = 'Behind by ' + -diff + ' items'; st.classList.add('bad'); }
    }

    // Phases
    if (!openPhases) {
      openPhases = {};
      var cur = scheduled.filter(function (ph) { return week >= ph.weeks[0] && week <= ph.weeks[1]; })[0];
      openPhases[(cur || scheduled[0]).id] = true;
    }

    var wrap = $('phases');
    wrap.textContent = '';
    PLAN.forEach(function (ph) {
      var items = itemsOf(ph);
      var d = countDone(items);
      var pp = pct(d, items.length);
      var isCurrent = ph.weeks && week >= ph.weeks[0] && week <= ph.weeks[1];

      var title = el('div', { class: 'phase-title' }, [ph.title, isCurrent ? el('span', { class: 'badge', text: 'Current' }) : null]);
      var meta = el('div', { class: 'phase-meta', text: ph.weeks ? 'Weeks ' + ph.weeks[0] + '–' + ph.weeks[1] + ' · ' + weekRange(ph.weeks) : 'Unscheduled' });
      var summary = el('summary', null, [
        el('div', null, [title, meta]),
        el('div', { class: 'phase-pct', text: d + '/' + items.length + ' · ' + pp + '%' }),
        bar(pp)
      ]);

      var body = el('div', { class: 'phase-body' }, [el('p', { class: 'goal', text: ph.goal })]);
      if (ph.resources.length) {
        body.appendChild(el('h3', { text: 'Resources' }));
        body.appendChild(el('ul', { class: 'items' }, ph.resources.map(function (r) { return renderItem(r, true); })));
      }
      if (ph.tasks.length) {
        body.appendChild(el('h3', { text: 'Tasks' }));
        body.appendChild(el('ul', { class: 'items' }, ph.tasks.map(function (t) { return renderItem(t, false); })));
      }

      var det = el('details', { class: 'phase card' + (isCurrent ? ' current' : ''), id: ph.id }, [summary, body]);
      if (openPhases[ph.id]) det.open = true;
      det.addEventListener('toggle', function () { openPhases[ph.id] = det.open; });
      wrap.appendChild(det);
    });
  }

  // ---------------------------------------------------------------------------
  // Theme
  // ---------------------------------------------------------------------------
  function themeLabel() {
    $('themeBtn').textContent = document.documentElement.dataset.theme === 'dark' ? '☀ Light' : '☾ Dark';
  }
  $('themeBtn').addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY_THEME, next); } catch (e) {}
    themeLabel();
  });
  themeLabel();

  // ---------------------------------------------------------------------------
  // GitHub Gist sync (last write wins, whole document)
  // ---------------------------------------------------------------------------
  function setSyncStatus(kind, label) {
    $('syncDot').className = 'dot' + (kind ? ' ' + kind : '');
    $('syncLabel').textContent = label;
    $('syncBtn').title = 'Sync: ' + label;
  }

  function connected() { return !!sync.token; }

  function gh(path, method, body) {
    var headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': 'Bearer ' + sync.token,
      'X-GitHub-Api-Version': '2022-11-28'
    };
    if (body) headers['Content-Type'] = 'application/json';
    return fetch('https://api.github.com' + path, {
      method: method || 'GET', headers: headers, body: body ? JSON.stringify(body) : undefined, cache: 'no-store'
    }).then(function (res) {
      if (!res.ok) {
        var msg = res.status === 401 ? 'Token rejected (401)'
          : res.status === 403 ? 'Token lacks Gist permission (403)'
          : res.status === 404 ? 'Gist not found (404)'
          : 'GitHub error ' + res.status;
        throw new Error(msg);
      }
      return res.json();
    });
  }

  function pull() {
    if (!sync.gistId) return Promise.resolve(null);
    return gh('/gists/' + encodeURIComponent(sync.gistId)).then(function (g) {
      var f = g.files && g.files[GIST_FILE];
      if (!f) return null;
      if (f.truncated && f.raw_url) {
        return fetch(f.raw_url, { cache: 'no-store' }).then(function (r) { return r.json(); });
      }
      return JSON.parse(f.content);
    });
  }

  function push() {
    var files = {};
    files[GIST_FILE] = { content: JSON.stringify(state, null, 2) };
    if (!sync.gistId) {
      return gh('/gists', 'POST', { description: 'AI study plan progress', public: false, files: files })
        .then(function (g) {
          sync.gistId = g.id;
          writeJSON(KEY_SYNC, sync);
          $('gistId').value = g.id;
        });
    }
    return gh('/gists/' + encodeURIComponent(sync.gistId), 'PATCH', { files: files });
  }

  var busy = false;
  function syncNow() {
    if (!connected()) { setSyncStatus('', 'Sync off'); return Promise.resolve(); }
    if (busy) return Promise.resolve();
    busy = true;
    setSyncStatus('busy', 'Syncing…');
    return pull()
      .then(function (remote) {
        remote = remote ? normalize(remote) : null;
        if (remote && remote.updatedAt > state.updatedAt) {
          state = remote;
          writeJSON(KEY_STATE, state);
          $('startDate').value = state.startDate;
          render();
          return;
        }
        if (!remote || state.updatedAt > remote.updatedAt) return push();
      })
      .then(function () {
        setSyncStatus('ok', 'Synced');
      })
      .catch(function (err) {
        setSyncStatus('err', 'Sync error');
        $('syncMsg').textContent = err.message;
      })
      .then(function () { busy = false; });
  }

  var pushTimer;
  function schedulePush() {
    if (!connected()) return;
    setSyncStatus('busy', 'Unsaved…');
    clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      busy = true;
      setSyncStatus('busy', 'Syncing…');
      push()
        .then(function () { setSyncStatus('ok', 'Synced'); })
        .catch(function (err) { setSyncStatus('err', 'Sync error'); $('syncMsg').textContent = err.message; })
        .then(function () { busy = false; });
    }, 1500);
  }

  // Pull when you come back to the tab, so another device's changes show up
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') syncNow();
  });

  // ---------------------------------------------------------------------------
  // Settings dialog
  // ---------------------------------------------------------------------------
  var dlg = $('settings');
  function openSettings() {
    $('startDate').value = state.startDate;
    $('token').value = sync.token || '';
    $('gistId').value = sync.gistId || '';
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function closeSettings() { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); }

  $('syncBtn').addEventListener('click', openSettings);
  $('closeBtn').addEventListener('click', closeSettings);

  $('saveBtn').addEventListener('click', function () {
    var sd = $('startDate').value;
    if (sd && sd !== state.startDate) { state.startDate = sd; openPhases = null; touch(); }
    var newToken = $('token').value.trim();
    var newGist = $('gistId').value.trim();
    var changedGist = newGist !== sync.gistId;
    sync = { token: newToken, gistId: newGist };
    writeJSON(KEY_SYNC, sync);
    render();
    $('syncMsg').textContent = '';
    if (!connected()) { setSyncStatus('', 'Sync off'); return; }
    // Joining an existing gist from a new device: prefer the remote copy
    if (changedGist && newGist) state.updatedAt = 0;
    syncNow().then(function () {
      if ($('syncDot').classList.contains('ok')) {
        $('syncMsg').textContent = 'Connected. Gist ID: ' + sync.gistId + ' (use it on your other devices).';
      }
    });
  });

  $('disconnectBtn').addEventListener('click', function () {
    sync = { token: '', gistId: '' };
    writeJSON(KEY_SYNC, sync);
    $('token').value = '';
    $('gistId').value = '';
    $('syncMsg').textContent = 'Disconnected. Progress stays in this browser; your gist is untouched.';
    setSyncStatus('', 'Sync off');
  });

  // ---------------------------------------------------------------------------
  // Start
  // ---------------------------------------------------------------------------
  render();
  if (connected()) syncNow(); else setSyncStatus('', 'Sync off');

  // Roll over to a new week at midnight without a reload
  var renderedWeek = currentWeek();
  setInterval(function () {
    if (currentWeek() !== renderedWeek) { renderedWeek = currentWeek(); openPhases = null; render(); }
  }, 60 * 60 * 1000);
})();
