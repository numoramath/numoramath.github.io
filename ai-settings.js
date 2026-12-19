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
        'Order of operations strict mode', 'Scientific notation threshold', 'Negative exponent expansion', 'Zero-division guard messages',
        'Square root exact-form hint', 'Cube root estimation', 'Factorial upper-limit warning', 'Modulo remainder format',
        'Absolute value step breakdown', 'Logarithm base-10 default', 'Natural log (ln) precision', 'Euler constant (e) precision',
        'Pi constant approximation', 'Mixed number auto-detection', 'Word problem keyword parser', 'Trailing equals sign cleanup',
        'Comma-separated thousand parser', 'Unicode operator normalization', 'Parentheses balance checker', 'Nested bracket evaluation',
        'Percent word-problem solver', 'Ratio colon notation parser', 'Proportion cross-multiply steps', 'Average/mean auto-rounding',
        'Median middle-pair averaging', 'Mode tie-handling', 'Range min-max display', 'Prime check trial-division steps',
        'Prime factorization tree order', 'Factor pair listing', 'GCF Euclidean steps', 'LCM prime-power method',
        'Binary conversion grouping', 'Hexadecimal uppercase output', 'Combination (nCr) formula note', 'Permutation (nPr) formula note',
        'Sequence arithmetic detector', 'Sequence geometric detector', 'Rounding half-up rule', 'Place value digit highlight',
        'Comparison inequality symbol', 'Polynomial derivative power rule', 'Constant derivative zero note', 'Coordinate slope fraction form',
        'Distance formula exact radical'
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
        'Show system determinant value', 'Show slope rise-over-run formula', 'Show midpoint averaging step', 'Explain prime divisor test',
        'Show factor pairs in order', 'Explain why 1 is not prime', 'Show arithmetic difference step', 'Show geometric ratio step',
        'Summarize word-problem quantities', 'Label units in final answer', 'Include quick self-check prompt', 'Offer follow-up variation hint',
        'Keep tone encouraging', 'Use plain-language math terms', 'Avoid unexplained jargon', 'Show one operation per step',
        'Group similar arithmetic steps', 'Show simplified intermediate fractions', 'Display square units for area', 'Display cubic units for volume',
        'Explain zero-exponent rule', 'Explain negative-sign distribution', 'Show parentheses expansion', 'Explain combining like terms',
        'Explain isolating the variable', 'Explain dividing both sides', 'Explain cross-multiplication', 'Explain rounding cutoff digit',
        'Show binary place-value powers'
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
        'Quadratic complex-root output', 'Complete-the-square hint', 'Factoring hint for integer roots', 'Inequality flip warning',
        'System parallel-line detection', 'System identical-line detection', 'Expression evaluation substitution', 'Multi-term polynomial derivative',
        'Power-rule exponent decrement', 'Zero-coefficient term cleanup', 'Implicit variable multiplication', 'Parentheses after variable support',
        'Slope-intercept form recognition', 'Point-slope check', 'Vertical line undefined slope note', 'Horizontal line zero slope note',
        'Midpoint coordinate pairing', 'Distance formula Pythagorean link', 'Evaluate squared negatives safely', 'Strip "solve" command prefix',
        'Strip "find x" command prefix', 'Strip trailing question marks', 'Preserve variable case in output', 'Show standard form ax²+bx+c=0',
        'Show collected ax=b form', 'Format ± roots clearly', 'Order quadratic roots', 'Support x² Unicode superscript',
        'Support x³ Unicode superscript', 'Support caret ^ exponent', 'Handle spaces around equals sign', 'Handle spaces inside parentheses',
        'Allow semicolon system separator', 'Allow comma system separator', 'Allow "and" system separator', 'Check extraneous division by zero',
        'Support bracketed expressions [ ]'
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
        'Zero-denominator error guard', 'Reduce improper fractions', 'Show common denominator step', 'Multiply numerators across',
        'Multiply denominators across', 'Handle whole number + fraction', 'Handle fraction - whole number', 'Percent increase calculation',
        'Percent decrease calculation', 'Discount amount breakdown', 'Sales tax total calculation', 'Restaurant tip calculation',
        'Percent change from A to B', 'Part-to-whole percentage', 'Percent > 100% support', 'Percent < 1% support',
        'Decimal percent (e.g. 7.5%) support', 'Strip commas in large bases', 'Simplify GCF explanation', 'Equivalent fraction check',
        'Repeating decimal rounding note', 'Exact fraction preference', 'Mixed-to-improper step', 'Numerator-denominator labels',
        'Compare using common denominator', 'Order fractions ascending hint', 'Handle "percent of" phrasing', 'Handle "% of" phrasing',
        'Handle "out of" ratio phrasing', 'Show percent-to-decimal division', 'Show decimal-to-percent ×100', 'Handle negative percent change',
        'Guard against 0 original value', 'Display % symbol consistently', 'Support "reduce" synonym', 'Support "simplify" synonym',
        'Support "convert" synonym'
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
        'Circle circumference from diameter', 'Cube volume (s³)', 'Rectangular prism volume', 'Cylinder volume (πr²h)',
        'Sphere volume (4/3 πr³)', 'Celsius to Fahrenheit', 'Fahrenheit to Celsius', 'Millimeters to centimeters',
        'Centimeters to meters', 'Meters to kilometers', 'Inches to feet', 'Feet to yards',
        'Yards to miles', 'Kilograms to pounds', 'Grams to ounces', 'Liters to gallons',
        'Milliliters to liters', 'Seconds to minutes', 'Minutes to hours', 'Hours to days',
        'Square-unit labels for area', 'Cubic-unit labels for volume', 'Linear-unit labels for perimeter', 'Right-triangle leg validation',
        'Exact radical hint for hypotenuse', 'Triangle side-count (3)', 'Quadrilateral side-count (4)', 'Pentagon side-count (5)',
        'Hexagon side-count (6)', 'Heptagon side-count (7)', 'Octagon side-count (8)', 'Nonagon side-count (9)',
        'Decagon side-count (10)', 'Radius = diameter ÷ 2 note', 'Box synonym for rectangular prism', 'Support plural unit names',
        'Support abbreviated unit names'
      ]
    },
    {
      id: 'voice_mic',
      name: 'Voice & Microphone',
      core: [
        { id: 'voice_enabled', label: 'Enable voice input button', desc: 'Show the microphone Voice button in the message composer.', type: 'toggle', value: true },
        { id: 'voice_no_autosend', label: 'Hold before sending', desc: 'Keep spoken text in the box so you can pause, edit, and send manually.', type: 'toggle', value: true },
        { id: 'voice_language', label: 'Speech recognition language', desc: 'Language used when listening to your microphone.', type: 'select', options: ['en-US', 'en-GB', 'es-ES', 'fr-FR'], value: 'en-US' },
        { id: 'voice_interim', label: 'Live transcription preview', desc: 'Show words in the input box as you speak.', type: 'toggle', value: true },
        { id: 'voice_no_mic_fallback', label: 'Friendly no-microphone notice', desc: 'Tell the user they can type instead if no mic is connected.', type: 'toggle', value: true }
      ],
      topics: [
        'Trigger browser top-left mic prompt', 'Allow pause and resume', 'Preserve text when paused', 'Append text on resume',
        'Keep text on stop', 'Focus input box after stopping', 'Auto-grow textarea during speech', 'Trim extra spaces in transcript',
        'Capitalize first spoken word', 'Convert spoken "plus" to +', 'Convert spoken "minus" to -', 'Convert spoken "times" to *',
        'Convert spoken "divided by" to /', 'Convert spoken "percent" to %', 'Show listening pulse indicator', 'Show paused amber indicator',
        'Keyboard shortcut Ctrl+M for voice', 'Release mic stream after permission', 'Handle permission denied gracefully', 'Handle missing hardware gracefully',
        'Handle unsupported browser gracefully', 'Prevent duplicate final transcripts', 'Keep interim buffer separate', 'Auto-scroll composer while speaking',
        'Show live status banner', 'Quick Pause button in banner', 'Quick Stop button in banner', 'Clear voice status on send',
        'Audio-capture error recovery', 'No-speech timeout notice', 'Network speech error notice', 'Aborted session cleanup',
        'Allow editing mid-pause', 'Allow clearing transcript', 'Keep cursor at end of text', 'Sync with dark mode colors',
        'Accessible aria-label on Voice btn', 'Show mic tooltip on hover', 'Remember preferred speech language', 'Support continuous listening',
        'Prevent accidental form submit', 'Ignore empty speech results', 'Toast confirmation on mic ready', 'Toast notice when mic unavailable',
        'Keep voice controls compact on mobile'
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
        'Confirm toast on Copy', 'Fallback copy error handling', 'Show welcome card on empty chat', 'Keep starter prompt clickable',
        'Support Shift+Enter newline', 'Trim whitespace-only messages', 'Keep message timestamps internal', 'Preserve scroll on retry',
        'Maintain conversation context for "why?"', 'Remember last solved topic', 'Show user avatar initials', 'Show AI sparkle avatar',
        'Support long multi-line questions', 'Auto-resize composer up to 120px', 'Save settings alongside chats', 'Keep image-maker modal separate',
        'Allow downloading generated SVG', 'Keep toast duration at 1.8s', 'Show "New conversation" default title', 'Update header title on chat switch',
        'Hide welcome screen once chatting', 'Show messages container on send', 'Keep sidebar scrollable', 'Responsive mobile sidebar drawer',
        'Close mobile sidebar on selection', 'Prevent empty chat creation', 'Store chats as JSON safely', 'Recover from corrupt JSON storage',
        'Sync dark theme preference', 'Keep account status indicator', 'Allow quick retry of last prompt', 'Format bold **text** in replies',
        'Escape HTML in user messages'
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
        'Card elevation shadows', 'High-contrast user bubbles', 'Clean assistant message layout', 'Show mobile menu button on small screens',
        'Adaptive 4-column prompt grid', 'Responsive 2-column tablet grid', 'Sticky top header bar', 'Fixed-height full-screen layout',
        'Custom scrollbar styling', 'Subtle toast slide-up animation', 'Pill-shaped settings badge', 'Crisp 1px input borders',
        'Focus ring on active inputs', 'Consistent 9px button radius', 'Aligned composer action buttons', 'Compact sidebar footer',
        'Avatar rounded-square shape', 'Clear modal close (×) button', 'Balanced modal padding', 'Readable 1.65 line height',
        'Whitespace pre-wrap in bubbles', 'Dark mode surface contrast', 'Dark mode input transparency', 'Dark mode toggle track color',
        'Settings category button accent', 'Category dropdown shadow', 'Listening red pulse indicator', 'Paused amber indicator',
        'Hover highlight on prompt cards', 'Prompt card lift animation', 'Header brand letter accent', 'Sidebar brand badge styling',
        'Account dots menu icon', 'Consistent icon sizing', 'Zero layout shift on toggle', 'Clean print-friendly bubbles',
        'Match Numora brand palette'
      ]
    },
    {
      id: 'accessibility',
      name: 'Accessibility',
      core: [
        { id: 'high_contrast_focus', label: 'Enhanced keyboard focus rings', desc: 'Make keyboard focus outlines easier to see.', type: 'toggle', value: true },
        { id: 'reduced_motion', label: 'Reduce animations', desc: 'Minimize pulse and hover movement effects.', type: 'toggle', value: false },
        { id: 'screen_reader_alerts', label: 'Announce errors to screen readers', desc: 'Use role="alert" for validation and status messages.', type: 'toggle', value: true },
        { id: 'clear_button_labels', label: 'Descriptive button labels', desc: 'Include clear text and titles on action buttons.', type: 'toggle', value: true },
        { id: 'tab_navigation', label: 'Full keyboard Tab navigation', desc: 'Navigate sidebar, composer, and modals with Tab.', type: 'toggle', value: true }
      ],
      topics: [
        'Escape key closes open modals', 'Enter key activates focused buttons', 'Readable minimum font sizes', 'Avoid color-only status cues',
        'Pair icons with text labels', 'Clear placeholder text contrast', 'Logical heading hierarchy (h1/h2)', 'Aria-label on close buttons',
        'Aria-expanded on category picker', 'Aria-pressed on voice pause', 'Aria-live polite on voice status', 'Sufficient touch target sizes',
        '40px+ modal action buttons', 'Visible disabled states', 'No auto-playing audio', 'No auto-sending voice surprises',
        'Pause/Resume control for speech', 'Plain-language error messages', 'High contrast dark-mode text', 'Consistent button placement',
        'Clear form field labels', 'Autocomplete hints on auth inputs', 'Password visibility toggle button', 'Clear password length helper',
        'Simple numbered step lists', 'Avoid wall-of-text paragraphs', 'Readable line lengths (max 800px)', 'Zoom-friendly 200% layout',
        'No horizontal page overflow', 'Mobile-friendly modal scrolling', 'Clear visual active-chat state', 'Consistent link/button styling',
        'Predictable modal focus behavior', 'Return focus after closing modal', 'Clear toast notification contrast', 'Non-blocking toast placement',
        'Descriptive image alt text', 'Semantic <main> landmark', 'Semantic <aside> landmark', 'Semantic <header> landmark',
        'Semantic <section> landmark', 'Semantic <form> controls', 'Clear required field indicators', 'Readable math symbols (×, ÷, −)',
        'Avoid flashing content'
      ]
    },
    {
      id: 'privacy_account',
      name: 'Privacy & Account',
      core: [
        { id: 'local_only_storage', label: 'Local-only data storage', desc: 'Keep all chats and settings on your device only.', type: 'toggle', value: true },
        { id: 'shared_numora_auth', label: 'Sync account with Numora', desc: 'Use the shared local Numora account store when signed in.', type: 'toggle', value: true },
        { id: 'pbkdf2_password_hash', label: 'Strong PBKDF2 password hashing', desc: 'Hash local account passwords with SHA-256.', type: 'toggle', value: true },
        { id: 'auto_clear_on_signout', label: 'Clear active view on sign out', desc: 'Hide personal chat list when signing out.', type: 'toggle', value: true },
        { id: 'guest_mode_allowed', label: 'Allow Guest usage', desc: 'Let visitors ask questions without creating an account.', type: 'toggle', value: true }
      ],
      topics: [
        'Store settings under numoraAISettings', 'Store guest chats under numoraAIChats', 'Scope user chats by email', 'Never send questions to external AI',
        'Never upload microphone audio', 'Stop mic stream immediately after check', 'Validate real-name format on signup', 'Require 6+ character passwords',
        'Offer strong password generator', 'Support password reset flow', 'Support username update flow', 'Prevent duplicate email signups',
        'Sanitize HTML in chat bubbles', 'Prevent script injection in titles', 'Keep auth modal dismissible', 'Remember first-visit flag',
        'Keep guest progress isolated', 'Preserve settings across reloads', 'Allow one-click settings reset', 'Confirm settings reset via toast',
        'Keep account menu accessible', 'Display current account status', 'Show Guest badge when signed out', 'Show user initials when signed in',
        'Mask password field by default', 'Allow toggling password mask', 'Trim email whitespace on login', 'Lowercase email for lookup',
        'Handle missing WebCrypto gracefully', 'Clear auth error on mode switch', 'Keep recovery links visible on login', 'Hide name field on login',
        'Require valid email format', 'Limit display name to 20 chars', 'Store join date locally', 'Legacy password migration check',
        'Keep session state in localStorage', 'Instant sign-out feedback', 'No third-party ad trackers in JS', 'Offline-capable answer engine',
        'Offline-capable settings panel', 'Zero external API key required', 'Safe JSON parse with fallback', 'Protect against storage quota errors',
        'Keep all AI data inside ai.html'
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

  const ALL_SETTINGS = buildAllSettings(); // Exactly 10 * 50 = 500 settings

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
  // Sync dark_mode with existing numoraAIDark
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
    const voiceBtn = document.getElementById('voiceBtn');
    if (voiceBtn) voiceBtn.classList.toggle('hidden', !values.voice_enabled);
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
      ...CATEGORIES.map(c => ({ id: c.id, name: c.name, count: 50 }))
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
    const label = cat ? `${cat.name} (50)` : `All Categories (${ALL_SETTINGS.length})`;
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
      settingsModal.classList.remove('hidden');
    });
  }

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
      if (typeof toast === 'function') toast('All 500 settings reset to defaults');
    });
  }

  // Keep dark_mode in sync if themeBtn in sidebar is clicked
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
