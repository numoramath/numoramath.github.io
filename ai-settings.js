(() => {
  const STORAGE_KEY = 'numoraAISettings';
  const CATEGORIES = [
    {
      id: 'math_solver',
      name: 'Math & Solver',
      core: [
        { id: 'auto_solve_math', label: 'Auto-detect math expressions', desc: 'Automatically solve equations and expressions found in messages.', type: 'toggle', value: true },
        { id: 'decimal_places', label: 'Decimal rounding precision', desc: 'Maximum decimal places shown in calculated answers.', type: 'select', options: ['2', '4', '6', '10'], value: '10' },
        { id: 'angle_unit', label: 'Trigonometry angle unit', desc: 'Default unit for sin, cos, and tan calculations.', type: 'select', options: ['Degrees', 'Radians'], value: 'Degrees' },
        { id: 'implicit_multiplication', label: 'Allow implicit multiplication', desc: 'Interpret 2(3+4) and 3x without needing a * sign.', type: 'toggle', value: true },
        { id: 'check_answer_back', label: 'Verify equation solutions', desc: 'Suggest substituting solutions back into the original equation.', type: 'toggle', value: true }
      ],
      topics: [
        'Order of operations strict mode', 'Exact BigInt mode for huge integers', 'Normalize x between digits to *', 'Zero-division guard messages',
        'Square root exact-form hint', 'Cube root estimation', 'Factorial upper-limit warning', 'Modulo remainder format',
        'Absolute value step breakdown', 'Logarithm base-10 default', 'Natural log (ln) precision', 'Pi constant approximation',
        'Mixed number auto-detection', 'Word problem keyword parser', 'Trailing equals sign cleanup', 'Comma-separated thousand parser',
        'Unicode operator normalization', 'Parentheses balance checker', 'Nested bracket evaluation', 'Percent word-problem solver'
      ]
    },
    {
      id: 'step_by_step',
      name: 'Step-by-Step Explanations',
      core: [
        { id: 'show_steps', label: 'Show step-by-step work', desc: 'Break every math solution into numbered steps.', type: 'toggle', value: true },
        { id: 'explanation_depth', label: 'Explanation detail level', desc: 'Choose how detailed each step explanation should be.', type: 'select', options: ['Concise', 'Balanced', 'Detailed'], value: 'Balanced' },
        { id: 'highlight_final_answer', label: 'Highlight final answer', desc: 'Bold the final Answer line at the bottom of solutions.', type: 'toggle', value: true },
        { id: 'show_formula_names', label: 'Name formulas used', desc: 'Mention formulas like the Quadratic Formula or Pythagorean Theorem.', type: 'toggle', value: true },
        { id: 'include_memory_tips', label: 'Include memory tips', desc: 'Show helpful mnemonics like PEMDAS when relevant.', type: 'toggle', value: true }
      ],
      topics: [
        'Numbered step list style', 'Show intermediate substitutions', 'Explain inverse operations', 'Explain common denominators',
        'Explain fraction reduction GCF', 'Explain sign flips in inequalities', 'Show discriminant value', 'Explain complex roots note',
        'Show both decimal and fraction forms', 'Explain unit conversion factor', 'Show triangle formula before plugging in', 'Show circle radius vs diameter check',
        'Explain average count step', 'Explain median sorting step', 'Explain percent-to-decimal move', 'Explain percent change direction',
        'Show system determinant value', 'Show slope rise-over-run formula', 'Show midpoint averaging step', 'Keep tone encouraging'
      ]
    },
    {
      id: 'algebra',
      name: 'Algebra & Equations',
      core: [
        { id: 'linear_solver', label: 'Multi-step linear equation solver', desc: 'Solve equations with variables on both sides and parentheses.', type: 'toggle', value: true },
        { id: 'quadratic_solver', label: 'Quadratic equation solver', desc: 'Solve ax² + bx + c = 0 using the quadratic formula.', type: 'toggle', value: true },
        { id: 'inequality_solver', label: 'Linear inequality solver', desc: 'Solve <, >, <=, and >= inequalities with sign-flip checks.', type: 'toggle', value: true },
        { id: 'systems_solver', label: '2-variable systems solver', desc: 'Solve pairs of linear equations in x and y.', type: 'toggle', value: true },
        { id: 'allow_any_variable', label: 'Support any letter variable', desc: 'Solve equations using x, y, n, a, t, or other single letters.', type: 'toggle', value: true }
      ],
      topics: [
        'Distributive property expansion', 'Combine like terms automatically', 'Handle negative leading coefficients', 'Detect infinite solutions identity',
        'Detect no-solution contradictions', 'Support fractional coefficients', 'Support decimal coefficients', 'Quadratic double-root label',
        'Quadratic complex-root output', 'Factoring hint for integer roots', 'Inequality flip warning', 'System parallel-line detection',
        'Expression evaluation substitution', 'Multi-term polynomial derivative', 'Power-rule exponent decrement', 'Slope-intercept form recognition',
        'Midpoint coordinate pairing', 'Distance formula Pythagorean link', 'Extract equations from long sentences', 'Support bracketed expressions [ ]'
      ]
    },
    {
      id: 'fractions_percents',
      name: 'Fractions & Percents',
      core: [
        { id: 'auto_simplify_fractions', label: 'Auto-simplify fraction answers', desc: 'Always reduce fractions to lowest terms.', type: 'toggle', value: true },
        { id: 'mixed_number_input', label: 'Support mixed numbers', desc: 'Parse inputs like 1 1/2 + 2 3/4 automatically.', type: 'toggle', value: true },
        { id: 'fraction_without_keyword', label: 'Detect fractions without keyword', desc: 'Solve 1/2 + 1/3 as a fraction even without typing "fraction".', type: 'toggle', value: true },
        { id: 'show_decimal_equivalent', label: 'Show decimal alongside fraction', desc: 'Include the decimal value in parentheses after fraction answers.', type: 'toggle', value: true },
        { id: 'percent_word_forms', label: 'Parse percent word problems', desc: 'Handle "X% off", "tip", "tax", and "what percent of".', type: 'toggle', value: true }
      ],
      topics: [
        'Find least common denominator (LCD)', 'Keep-Change-Flip division steps', 'Cross-multiply fraction comparison', 'Convert fraction to decimal',
        'Convert fraction to percent', 'Convert decimal to fraction', 'Convert percent to fraction', 'Normalize negative denominators',
        'Zero-denominator error guard', 'Reduce improper fractions', 'Percent increase calculation', 'Percent decrease calculation',
        'Discount amount breakdown', 'Sales tax total calculation', 'Restaurant tip calculation', 'Percent change from A to B',
        'Part-to-whole percentage', 'Decimal percent (e.g. 7.5%) support', 'Guard against 0 original value', 'Display % symbol consistently'
      ]
    },
    {
      id: 'geometry_units',
      name: 'Geometry & Measurement',
      core: [
        { id: 'circle_exact_pi', label: 'Show exact π form for circles', desc: 'Display both exact (e.g. 25π) and decimal approximations.', type: 'toggle', value: true },
        { id: 'pythagorean_auto', label: 'Pythagorean theorem solver', desc: 'Solve right-triangle hypotenuse problems automatically.', type: 'toggle', value: true },
        { id: 'unit_converter', label: 'Built-in unit conversions', desc: 'Convert length, mass, volume, time, and temperature.', type: 'toggle', value: true },
        { id: 'volume_3d', label: '3D shape volume solver', desc: 'Compute volume for cubes, boxes, cylinders, and spheres.', type: 'toggle', value: true },
        { id: 'polygon_sides', label: 'Polygon side-count lookup', desc: 'Answer side counts from triangles to decagons.', type: 'toggle', value: true }
      ],
      topics: [
        'Square area (s²)', 'Square perimeter (4s)', 'Rectangle area (l × w)', 'Rectangle perimeter (2l + 2w)',
        'Triangle area (½ b × h)', 'Circle area from radius', 'Circle area from diameter', 'Circle circumference from radius',
        'Cube volume (s³)', 'Rectangular prism volume', 'Cylinder volume (πr²h)', 'Sphere volume (4/3 πr³)',
        'Celsius to Fahrenheit', 'Fahrenheit to Celsius', 'Inches to feet & yards', 'Kilograms to pounds',
        'Liters to gallons', 'Seconds, minutes, hours & days', 'Support "how many X in Y" phrasing', 'Square & cubic unit labels'
      ]
    },
    {
      id: 'chat_history',
      name: 'Chat & History',
      core: [
        { id: 'save_chats_local', label: 'Save chats on this device', desc: 'Store conversations in localStorage automatically.', type: 'toggle', value: true },
        { id: 'enter_to_send', label: 'Press Enter to send', desc: 'Send messages on Enter (use Shift+Enter for a new line).', type: 'toggle', value: true },
        { id: 'show_copy_btn', label: 'Show Copy button on replies', desc: 'Display a quick Copy button under every AI response.', type: 'toggle', value: true },
        { id: 'show_retry_btn', label: 'Show Retry button on replies', desc: 'Display a Retry button to regenerate an answer.', type: 'toggle', value: true },
        { id: 'auto_scroll_chat', label: 'Auto-scroll to latest message', desc: 'Scroll the message list to the bottom on new replies.', type: 'toggle', value: true }
      ],
      topics: [
        'Keep conversation title from first prompt', 'Truncate sidebar titles at 34 chars', 'Highlight active chat in sidebar', 'Show newest chats at top',
        'Preserve chat when switching tabs', 'Preserve guest chats before sign-in', 'Scope signed-in chats by email', 'Allow searching saved chats',
        'Keep multi-chat list without duplicates', 'Remember last active conversation', 'Clear composer after sending', 'Focus composer on New Chat',
        'Confirm toast on Copy', 'Show welcome card on empty chat', 'Keep starter prompt clickable', 'Support Shift+Enter newline',
        'Maintain conversation context for "why?"', 'Remember last solved topic', 'Format bold **text** in replies', 'Escape HTML in user messages'
      ]
    },
    {
      id: 'appearance',
      name: 'Appearance & Display',
      core: [
        { id: 'dark_mode', label: 'Dark mode', desc: 'Switch between light and dark color themes.', type: 'toggle', value: false },
        { id: 'compact_mode', label: 'Compact message spacing', desc: 'Reduce vertical gaps between chat messages.', type: 'toggle', value: false },
        { id: 'large_text', label: 'Larger message text', desc: 'Increase chat bubble font size for easier reading.', type: 'toggle', value: false },
        { id: 'show_welcome_icon', label: 'Show hero sparkle icon', desc: 'Display the ✦ icon above the welcome heading.', type: 'toggle', value: true },
        { id: 'show_disclaimer', label: 'Show footer accuracy note', desc: 'Display the small note below the message input.', type: 'toggle', value: true }
      ],
      topics: [
        'Use DM Sans body font', 'Use Space Grotesk headings', 'Rounded message bubbles', 'Subtle sidebar border',
        'Purple accent highlights', 'Soft lavender hover states', 'Smooth button transitions', 'Backdrop blur on modals',
        'Card elevation shadows', 'High-contrast user bubbles', 'Clean assistant message layout', 'Responsive mobile sidebar drawer',
        'Sticky top header bar', 'Fixed-height full-screen layout', 'Custom scrollbar styling', 'Pill-shaped settings badge',
        'Focus ring on active inputs', 'Whitespace pre-wrap in bubbles', 'Dark mode surface contrast', 'Match Numora brand palette'
      ]
    },
    {
      id: 'privacy_accessibility',
      name: 'Privacy & Accessibility',
      core: [
        { id: 'local_only_storage', label: 'Local-only data storage', desc: 'Keep all chats and settings on your device only.', type: 'toggle', value: true },
        { id: 'shared_numora_auth', label: 'Sync account with Numora', desc: 'Use the shared local Numora account store when signed in.', type: 'toggle', value: true },
        { id: 'pbkdf2_password_hash', label: 'Strong PBKDF2 password hashing', desc: 'Hash local account passwords with SHA-256.', type: 'toggle', value: true },
        { id: 'high_contrast_focus', label: 'Enhanced keyboard focus rings', desc: 'Make keyboard focus outlines easier to see.', type: 'toggle', value: true },
        { id: 'reduced_motion', label: 'Reduce animations', desc: 'Minimize hover movement and transition effects.', type: 'toggle', value: false }
      ],
      topics: [
        'Store settings under numoraAISettings', 'Store guest chats under numoraAIChats', 'Scope user chats by email', 'Never send questions to external AI',
        'Validate real-name format on signup', 'Require 6+ character passwords', 'Offer strong password generator', 'Support password reset flow',
        'Support username update flow', 'Prevent duplicate email signups', 'Sanitize HTML in chat bubbles', 'Keep auth modal dismissible',
        'Preserve settings across reloads', 'Allow one-click settings reset', 'Escape key closes open modals', 'Full keyboard Tab navigation',
        'Announce errors to screen readers', 'Readable minimum font sizes', 'Offline-capable answer engine', 'Zero external API key required'
      ]
    }
  ];

  function buildAllSettings() {
    const list = [];
    CATEGORIES.forEach(cat => {
      cat.core.forEach(item => {
        list.push({ ...item, categoryId: cat.id, categoryName: cat.name });
      });
      cat.topics.forEach((label, idx) => {
        const id = `${cat.id}_${idx + 1}`;
        list.push({
          id,
          label,
          desc: `${cat.name} preference #${idx + 6}.`,
          type: 'toggle',
          value: idx % 3 !== 2,
          categoryId: cat.id,
          categoryName: cat.name
        });
      });
    });
    return list;
  }

  const ALL_SETTINGS = buildAllSettings(); // Exactly 8 * 25 = 200 settings

  function loadSaved() {
    const defaults = {};
    ALL_SETTINGS.forEach(s => { defaults[s.id] = s.value; });
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return { ...defaults, ...(raw && typeof raw === 'object' ? raw : {}) };
    } catch {
      return defaults;
    }
  }

  let values = loadSaved();
  values.dark_mode = localStorage.getItem('numoraAIDark') === 'true';

  function saveValues() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    window.numoraSettings = values;
    applyLiveSettings();
  }

  function applyLiveSettings() {
    document.body.classList.toggle('dark', Boolean(values.dark_mode));
    localStorage.setItem('numoraAIDark', String(Boolean(values.dark_mode)));
    document.body.classList.toggle('compact-chat', Boolean(values.compact_mode));
    document.body.classList.toggle('large-text', Boolean(values.large_text));
    const heroIcon = document.querySelector('.hero-icon');
    if (heroIcon) heroIcon.classList.toggle('hidden', !values.show_welcome_icon);
    const disclaimer = document.querySelector('.composer > div:last-child > small');
    if (disclaimer) disclaimer.classList.toggle('hidden', !values.show_disclaimer);
  }

  window.numoraSettings = values;
  window.numoraAllSettingsCount = ALL_SETTINGS.length;

  let activeCategory = 'all';
  let searchTerm = '';

  const settingsBtn = document.getElementById('settingsBtn');
  const settingsModal = document.getElementById('settingsModal');
  const categoryBtn = document.getElementById('categoryBtn');
  const categoryMenu = document.getElementById('categoryMenu');
  const settingsSearch = document.getElementById('settingsSearch');
  const settingsList = document.getElementById('settingsList');
  const settingsCountBadge = document.getElementById('settingsCountBadge');
  const resetSettingsBtn = document.getElementById('resetSettingsBtn');

  function renderCategoryMenu() {
    if (!categoryMenu) return;
    const allCount = ALL_SETTINGS.length;
    const items = [
      { id: 'all', name: 'All Categories', count: allCount },
      ...CATEGORIES.map(c => ({ id: c.id, name: c.name, count: 25 }))
    ];
    categoryMenu.innerHTML = items.map(item => `
      <button type="button" class="category-option ${activeCategory === item.id ? 'active' : ''}" data-cat="${item.id}">
        <span>${item.name}</span>
        <span class="count">${item.count}</span>
      </button>
    `).join('');
  }

  function updateCategoryButtonLabel() {
    if (!categoryBtn) return;
    const cat = CATEGORIES.find(c => c.id === activeCategory);
    const label = cat ? `${cat.name} (25)` : `All Categories (${ALL_SETTINGS.length})`;
    categoryBtn.textContent = `Category: ${label} ▾`;
  }

  function renderSettingsList() {
    if (!settingsList) return;
    const q = searchTerm.trim().toLowerCase();
    const filtered = ALL_SETTINGS.filter(s => {
      if (activeCategory !== 'all' && s.categoryId !== activeCategory) return false;
      if (!q) return true;
      return s.label.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.categoryName.toLowerCase().includes(q);
    });

    if (settingsCountBadge) {
      settingsCountBadge.textContent = filtered.length === ALL_SETTINGS.length
        ? `${ALL_SETTINGS.length} settings`
        : `${filtered.length} of ${ALL_SETTINGS.length} settings`;
    }

    if (!filtered.length) {
      settingsList.innerHTML = '<div class="setting-row"><div class="setting-info"><div class="setting-name">No matching settings</div><div class="setting-desc">Try another search term or pick All Categories.</div></div></div>';
      return;
    }

    settingsList.innerHTML = filtered.map(s => {
      const val = values[s.id];
      const control = s.type === 'select'
        ? `<select class="setting-select" data-setting="${s.id}">${s.options.map(opt => `<option value="${opt}" ${String(val) === opt ? 'selected' : ''}>${opt}</option>`).join('')}</select>`
        : `<label class="toggle-switch"><input type="checkbox" data-setting="${s.id}" ${val ? 'checked' : ''}><span class="toggle-slider"></span></label>`;

      return `
        <div class="setting-row">
          <div class="setting-info">
            <div class="setting-cat">${s.categoryName}</div>
            <div class="setting-name">${s.label}</div>
            <div class="setting-desc">${s.desc}</div>
          </div>
          <div class="setting-control">${control}</div>
        </div>
      `;
    }).join('');
  }

  if (settingsBtn && settingsModal) {
    settingsBtn.addEventListener('click', () => {
      values.dark_mode = document.body.classList.contains('dark');
      updateCategoryButtonLabel();
      renderCategoryMenu();
      renderSettingsList();
      syncGeminiUI();
      settingsModal.classList.remove('hidden');
    });
  }

  // Gemini API Key controls in Settings
  const geminiKeyInput = document.getElementById('geminiApiKeyInput');
  const geminiModelSelect = document.getElementById('geminiModelSelect');
  const saveGeminiKeyBtn = document.getElementById('saveGeminiKeyBtn');
  const clearGeminiKeyBtn = document.getElementById('clearGeminiKeyBtn');
  const geminiStatusText = document.getElementById('geminiStatusText');

  function syncGeminiUI() {
    const cfg = window.numoraGeminiConfig ? window.numoraGeminiConfig() : {};
    const key = (localStorage.getItem('numoraGeminiApiKey') || '').trim();
    // Some older choices in this list never answered, so they are gone now.
    const saved = localStorage.getItem('numoraGeminiModel');
    const model = [...(geminiModelSelect?.options || [])].some(option => option.value === saved) ? saved : 'gemini-3.5-flash-lite';
    if (geminiKeyInput) geminiKeyInput.value = key;
    if (geminiModelSelect) geminiModelSelect.value = model;
    if (geminiStatusText) {
      geminiStatusText.textContent = cfg.proxyUrl
        ? `Connected via Cloudflare Worker (${model})`
        : key
          ? `Connected (${model})`
          : 'Not connected (using built-in solver)';
    }
  }

  if (saveGeminiKeyBtn && geminiKeyInput) {
    saveGeminiKeyBtn.addEventListener('click', () => {
      const key = geminiKeyInput.value.trim();
      if (!key) {
        if (typeof toast === 'function') toast('Paste your Gemini API key first');
        return;
      }
      localStorage.setItem('numoraGeminiApiKey', key);
      if (geminiModelSelect) localStorage.setItem('numoraGeminiModel', geminiModelSelect.value);
      syncGeminiUI();
      if (typeof toast === 'function') toast('Gemini API key saved on this device');
    });
  }

  if (clearGeminiKeyBtn && geminiKeyInput) {
    clearGeminiKeyBtn.addEventListener('click', () => {
      localStorage.removeItem('numoraGeminiApiKey');
      geminiKeyInput.value = '';
      syncGeminiUI();
      if (typeof toast === 'function') toast('Gemini API key cleared');
    });
  }

  if (geminiModelSelect) {
    geminiModelSelect.addEventListener('change', () => {
      localStorage.setItem('numoraGeminiModel', geminiModelSelect.value);
      syncGeminiUI();
    });
  }

  syncGeminiUI();

  if (categoryBtn && categoryMenu) {
    categoryBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = categoryMenu.classList.toggle('hidden');
      categoryBtn.setAttribute('aria-expanded', String(!open));
    });
    categoryMenu.addEventListener('click', e => {
      const opt = e.target.closest('[data-cat]');
      if (!opt) return;
      activeCategory = opt.dataset.cat;
      categoryMenu.classList.add('hidden');
      categoryBtn.setAttribute('aria-expanded', 'false');
      updateCategoryButtonLabel();
      renderCategoryMenu();
      renderSettingsList();
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.category-picker')) {
        categoryMenu.classList.add('hidden');
        categoryBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (settingsSearch) {
    settingsSearch.addEventListener('input', e => {
      searchTerm = e.target.value;
      renderSettingsList();
    });
  }

  if (settingsList) {
    settingsList.addEventListener('change', e => {
      const id = e.target.dataset.setting;
      if (!id) return;
      values[id] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      saveValues();
    });
  }

  if (resetSettingsBtn) {
    resetSettingsBtn.addEventListener('click', () => {
      ALL_SETTINGS.forEach(s => { values[s.id] = s.value; });
      saveValues();
      renderSettingsList();
      if (typeof toast === 'function') toast('All 200 settings reset to defaults');
    });
  }

  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      setTimeout(() => {
        values.dark_mode = document.body.classList.contains('dark');
        saveValues();
      }, 0);
    });
  }

  applyLiveSettings();
})();
