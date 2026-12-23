(() => {
  const accentOptions = [
    { id: 'violet', label: 'Violet', labelEs: 'Violeta', color: '#6356eb' },
    { id: 'indigo', label: 'Indigo', labelEs: 'Índigo', color: '#4f46e5' },
    { id: 'teal', label: 'Teal', labelEs: 'Verde azulado', color: '#0e9f7e' },
    { id: 'emerald', label: 'Emerald', labelEs: 'Esmeralda', color: '#10b981' },
    { id: 'mint', label: 'Mint', labelEs: 'Menta', color: '#14b8a6' },
    { id: 'ocean', label: 'Ocean', labelEs: 'Océano', color: '#2563eb' },
    { id: 'sky', label: 'Sky', labelEs: 'Cielo', color: '#0284c7' },
    { id: 'coral', label: 'Coral', labelEs: 'Coral', color: '#e05b48' },
    { id: 'crimson', label: 'Crimson', labelEs: 'Carmesí', color: '#dc2626' },
    { id: 'rose', label: 'Rose', labelEs: 'Rosa', color: '#e11d48' },
    { id: 'magenta', label: 'Magenta', labelEs: 'Magenta', color: '#c026d3' },
    { id: 'plum', label: 'Plum', labelEs: 'Ciruela', color: '#7c3aed' },
    { id: 'amber', label: 'Amber', labelEs: 'Ámbar', color: '#d97706' },
    { id: 'gold', label: 'Gold', labelEs: 'Dorado', color: '#ca8a04' },
    { id: 'slate', label: 'Slate', labelEs: 'Pizarra', color: '#475569' }
  ];

  window.numoraAccentColors = Object.fromEntries(accentOptions.map(a => [a.id, a.color]));

  const isEs = () => localStorage.getItem('numoraLanguage') === 'es';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function applyAccent(id) {
    const found = accentOptions.find(opt => opt.id === id) || accentOptions[0];
    document.documentElement.style.setProperty('--violet', found.color);
    document.documentElement.style.setProperty('--accent', found.color);
    document.body.dataset.accentColor = found.id;
  }

  function applyFontStyle(style) {
    document.body.dataset.fontStyle = style === 'friendly' ? 'friendly' : 'standard';
  }

  function applyCompactSidebar(enabled) {
    document.body.dataset.compactSidebar = enabled ? 'true' : 'false';
  }

  function applyStreakTip(show) {
    const tip = document.querySelector('.tip-card');
    if (tip) tip.classList.toggle('hidden', !show);
  }

  function applyFocusMode(enabled) {
    document.body.dataset.focusMode = enabled ? 'true' : 'false';
  }

  applyAccent(localStorage.getItem('numoraAccentColor') || 'violet');
  applyFontStyle(localStorage.getItem('numoraFontStyle') || 'standard');
  applyCompactSidebar(localStorage.getItem('numoraCompactSidebar') === 'true');
  applyStreakTip(localStorage.getItem('numoraShowStreakTip') !== 'false');
  applyFocusMode(localStorage.getItem('numoraFocusMode') === 'true');

  function applySettingVars() {
    const b = document.body.dataset;
    b.cardRadius = localStorage.getItem('numoraCardRadius') || 'rounded';
    b.cardShadow = localStorage.getItem('numoraCardShadow') || 'soft';
    b.pageWidth = localStorage.getItem('numoraPageWidth') || 'standard';
    b.bgTint = localStorage.getItem('numoraBgTint') || 'default';
    b.lineSpacing = localStorage.getItem('numoraLineSpacing') || 'normal';
    b.bigButtons = localStorage.getItem('numoraBigButtons') === 'true' ? 'true' : 'false';
    b.boldQuestions = localStorage.getItem('numoraBoldQuestions') === 'true' ? 'true' : 'false';
    b.focusRing = localStorage.getItem('numoraFocusRing') === 'true' ? 'true' : 'false';
    b.monoMode = localStorage.getItem('numoraMonoMode') === 'true' ? 'true' : 'false';
    b.hideQuotes = localStorage.getItem('numoraShowQuotes') === 'false' ? 'true' : 'false';
    b.topbarBlur = localStorage.getItem('numoraTopbarBlur') === 'false' ? 'false' : 'true';
    b.showTopAvatar = localStorage.getItem('numoraShowTopAvatar') === 'false' ? 'false' : 'true';
    b.showProfileGrade = localStorage.getItem('numoraShowProfileGrade') === 'false' ? 'false' : 'true';
    b.navHighlight = localStorage.getItem('numoraNavHighlight') || 'fill';
    b.compactModals = localStorage.getItem('numoraCompactModals') === 'true' ? 'true' : 'false';
    b.backdropDim = localStorage.getItem('numoraBackdropDim') || 'medium';
    b.showQCounter = localStorage.getItem('numoraShowQCounter') === 'false' ? 'false' : 'true';
    b.showLessonBar = localStorage.getItem('numoraShowLessonBar') === 'false' ? 'false' : 'true';
    b.showTryAnother = localStorage.getItem('numoraShowTryAnother') === 'false' ? 'false' : 'true';
    b.showCombo = localStorage.getItem('numoraShowCombo') === 'false' ? 'false' : 'true';
    b.showSymBar = localStorage.getItem('numoraShowSymBar') === 'false' ? 'false' : 'true';
    b.solidCards = localStorage.getItem('numoraSolidCards') === 'true' ? 'true' : 'false';
    b.hideHeadingEmoji = localStorage.getItem('numoraHideHeadingEmoji') === 'true' ? 'true' : 'false';
    b.keyHints = localStorage.getItem('numoraKeyHints') === 'false' ? 'false' : 'true';
    b.streakAlerts = localStorage.getItem('numoraStreakAlerts') === 'false' ? 'false' : 'true';
    b.dailyReminder = localStorage.getItem('numoraDailyReminder') === 'false' ? 'false' : 'true';
    b.showJoinDate = localStorage.getItem('numoraShowJoinDate') === 'false' ? 'false' : 'true';
    b.showRecentXp = localStorage.getItem('numoraShowRecentXp') === 'false' ? 'false' : 'true';
    b.sidebarPosition = localStorage.getItem('numoraSidebarPosition') || 'left';
    b.headingScale = localStorage.getItem('numoraHeadingScale') || 'normal';
    b.buttonShape = localStorage.getItem('numoraButtonShape') || 'rounded';
    b.cardDensity = localStorage.getItem('numoraCardDensity') || 'normal';
    b.hoverLift = localStorage.getItem('numoraHoverLift') === 'false' ? 'false' : 'true';
    b.smoothScroll = localStorage.getItem('numoraSmoothScroll') === 'false' ? 'false' : 'true';
    b.pulseStreak = localStorage.getItem('numoraPulseStreak') === 'false' ? 'false' : 'true';
    b.showScratchpadBtn = localStorage.getItem('numoraShowScratchpadBtn') === 'false' ? 'false' : 'true';
    b.showToolsPanel = localStorage.getItem('numoraShowToolsPanel') === 'false' ? 'false' : 'true';
    b.showExampleVideo = localStorage.getItem('numoraShowExampleVideo') === 'false' ? 'false' : 'true';
    b.showLessonNotes = localStorage.getItem('numoraShowLessonNotes') === 'false' ? 'false' : 'true';
    b.toastPosition = localStorage.getItem('numoraToastPosition') || 'bottom-right';
    b.showMessagesBell = localStorage.getItem('numoraShowMessagesBell') === 'false' ? 'false' : 'true';
    b.showExternalGames = localStorage.getItem('numoraShowExternalGames') === 'false' ? 'false' : 'true';
  }
  applySettingVars();

  const extra50Schema = [
    // Appearance (10)
    { k:'numoraCardRadius', cat:'appearance', type:'select', label:'1. Card corner style', opts:[['rounded','Rounded'],['sharp','Sharp'],['pill','Extra soft']] },
    { k:'numoraCardShadow', cat:'appearance', type:'select', label:'2. Card shadow depth', opts:[['soft','Soft'],['flat','Flat'],['elevated','Elevated']] },
    { k:'numoraPageWidth', cat:'appearance', type:'select', label:'3. Page width', opts:[['standard','Standard'],['wide','Wide'],['compact','Compact']] },
    { k:'numoraBgTint', cat:'appearance', type:'select', label:'4. Background tint', opts:[['default','Default'],['warm','Warm'],['cool','Cool'],['mint','Mint']] },
    { k:'numoraTopbarBlur', cat:'appearance', type:'check', label:'5. Topbar glass blur effect', def:'true' },
    { k:'numoraShowTopAvatar', cat:'appearance', type:'check', label:'6. Show avatar in topbar', def:'true' },
    { k:'numoraShowProfileGrade', cat:'appearance', type:'check', label:'7. Show grade label under profile name', def:'true' },
    { k:'numoraNavHighlight', cat:'appearance', type:'select', label:'8. Active sidebar item style', opts:[['fill','Filled pill'],['border','Left accent border']] },
    { k:'numoraCompactModals', cat:'appearance', type:'check', label:'9. Compact dialog spacing', def:'false' },
    { k:'numoraBackdropDim', cat:'appearance', type:'select', label:'10. Modal backdrop darkness', opts:[['medium','Medium'],['light','Light'],['dark','Dark']] },
    { k:'numoraSeasonalTheme', cat:'appearance', type:'select', label:'Seasonal theme & effects', opts:[['auto','Auto (Current season)'],['winter','Winter (Snowflakes)'],['spring','Spring (Blossoms)'],['summer','Summer (Sunshine)'],['fall','Fall (Autumn leaves)'],['off','Off']] },
    { k:'numoraThemePreset', cat:'appearance', type:'select', label:'Theme preset studio', opts:[['default','Classic Numora'],['ocean-breeze','Ocean Breeze'],['sunset-glow','Sunset Glow'],['forest-mint','Forest Mint'],['candy-pop','Candy Pop'],['lavender-dream','Lavender Dream'],['paper-sepia','Warm Paper'],['midnight-neon','Midnight Neon'],['retro-arcade','Retro Arcade'],['galaxy-space','Galaxy Space'],['cyber-gold','Cyber Gold'],['arctic-frost','Arctic Frost'],['popsicle-party','Popsicle Party'],['rainbow-day','Rainbow Day'],['honey-bee','Honey Bee'],['dino-land','Dino Land'],['cherry-blossom','Cherry Blossom'],['under-the-sea','Under the Sea'],['lava-volcano','Lava Volcano'],['northern-lights','Northern Lights'],['chalkboard','Chalkboard'],['blueprint','Blueprint'],['new-year','New Year'],['valentines','Valentine’s Day'],['st-patricks','St. Patrick’s Day'],['easter','Easter'],['fourth-of-july','Fourth of July'],['halloween','Halloween'],['diwali','Diwali'],['thanksgiving','Thanksgiving'],['hanukkah','Hanukkah'],['christmas','Christmas']] },
    { k:'numoraCardGlow', cat:'appearance', type:'check', label:'Neon card border glow', def:'false' },
    { k:'numoraAnimatedBg', cat:'appearance', type:'check', label:'Animated shifting background', def:'false' },
    { k:'numoraBgPattern', cat:'appearance', type:'select', label:'Background pattern overlay', opts:[['none','None'],['dots','Polka dots'],['grid','Math grid']] },
    { k:'numoraCardGlass', cat:'appearance', type:'check', label:'Frosted glass cards', def:'false' },
    { k:'numoraGradientButtons', cat:'appearance', type:'check', label:'Gradient primary buttons', def:'false' },
    { k:'numoraSidebarStyle', cat:'appearance', type:'select', label:'Sidebar surface style', opts:[['default','Default'],['tinted','Accent tinted'],['dark-rail','Dark rail'],['glass','Frosted glass']] },
    { k:'numoraTopbarStyle', cat:'appearance', type:'select', label:'Topbar style', opts:[['default','Default'],['accent','Accent border'],['gradient','Soft gradient'],['minimal','Minimal']] },
    { k:'numoraProgressBarStyle', cat:'appearance', type:'select', label:'Progress bar style', opts:[['solid','Solid'],['striped','Diagonal stripes'],['rainbow','Rainbow'],['glow','Neon glow']] },
    { k:'numoraLessonCardFrame', cat:'appearance', type:'select', label:'Lesson question card frame', opts:[['clean','Clean'],['accent-top','Accent top bar'],['glow-border','Glow border'],['notebook','Ruled notebook']] },
    { k:'numoraBadgeGlow', cat:'appearance', type:'check', label:'Glowing streak & badge pills', def:'false' },
    { k:'numoraFontTheme', cat:'appearance', type:'select', label:'App font theme', opts:[['dm-sans','DM Sans (Default)'],['space','Space Grotesk'],['rounded','Rounded'],['serif','Classic Serif'],['mono','Monospace']] },
    { k:'numoraAmbientOrbs', cat:'appearance', type:'check', label:'Floating ambient color orbs', def:'false' },
    // Practice (12)
    { k:'numoraAutoClearWrong', cat:'practice', type:'check', label:'11. Auto-clear input on wrong answer', def:'false' },
    { k:'numoraShowQCounter', cat:'practice', type:'check', label:'12. Show question counter (e.g. 3 of 10)', def:'true' },
    { k:'numoraShowLessonBar', cat:'practice', type:'check', label:'13. Show progress bar in lessons', def:'true' },
    { k:'numoraShowTryAnother', cat:'practice', type:'check', label:'14. Show "Try another question" button', def:'true' },
    { k:'numoraShowHintCount', cat:'practice', type:'check', label:'15. Show remaining hint count on button', def:'true' },
    { k:'numoraAutoScratchpad', cat:'practice', type:'check', label:'16. Auto-open scratchpad on multi-step lessons', def:'false' },
    { k:'numoraPenColor', cat:'practice', type:'select', label:'17. Default scratchpad pen color', opts:[['#26324a','Black'],['#4263eb','Blue'],['#e05b48','Red']] },
    { k:'numoraPenSize', cat:'practice', type:'select', label:'18. Default scratchpad pen size', opts:[['3','Medium'],['2','Thin'],['5','Thick']] },
    { k:'numoraShowCombo', cat:'practice', type:'check', label:'19. Show combo multiplier badge', def:'true' },
    { k:'numoraShowSymBar', cat:'practice', type:'check', label:'20. Show math symbol bar in lessons', def:'true' },
    { k:'numoraAutoFocusNext', cat:'practice', type:'check', label:'21. Focus Next button after correct answer', def:'false' },
    { k:'numoraConfirmLeaveLesson', cat:'practice', type:'check', label:'22. Confirm before leaving active lesson', def:'false' },
    { k:'numoraNumberPad', cat:'practice', type:'check', label:'Show on-screen math number pad', def:'false' },
    { k:'numoraLargeAnswerBox', cat:'practice', type:'check', label:'Extra-large answer input box', def:'false' },
    { k:'numoraSpeedBonus', cat:'practice', type:'check', label:'Fast-answer Speed XP bonus (+5 XP)', def:'true' },
    // Audio & Voice (8)
    { k:'numoraChimePitch', cat:'audio', type:'select', label:'23. Correct-answer chime pitch', opts:[['medium','Medium'],['low','Low'],['high','High']] },
    { k:'numoraClickSound', cat:'audio', type:'check', label:'24. Subtle click sound on buttons', def:'false' },
    { k:'numoraFinishFanfare', cat:'audio', type:'check', label:'25. Play chime when finishing a lesson', def:'true' },
    { k:'numoraWrongTone', cat:'audio', type:'check', label:'26. Play gentle tone on wrong answer', def:'false' },
    { k:'numoraVoicePitch', cat:'audio', type:'select', label:'27. Read-aloud voice pitch', opts:[['1','Normal (1.0)'],['0.8','Lower (0.8)'],['1.2','Higher (1.2)']] },
    { k:'numoraStopVoiceSubmit', cat:'audio', type:'check', label:'28. Stop speech when submitting answer', def:'true' },
    { k:'numoraVoiceAutoSubmit', cat:'audio', type:'check', label:'29. Auto-check after speaking answer', def:'false' },
    { k:'numoraMasterMute', cat:'audio', type:'check', label:'30. Mute all app sound effects', def:'false' },
    // Accessibility (8)
    { k:'numoraBigButtons', cat:'accessibility', type:'check', label:'31. Extra-large touch buttons', def:'false' },
    { k:'numoraBoldQuestions', cat:'accessibility', type:'check', label:'32. Bold question headings', def:'false' },
    { k:'numoraFocusRing', cat:'accessibility', type:'check', label:'33. High-visibility keyboard focus ring', def:'false' },
    { k:'numoraLineSpacing', cat:'accessibility', type:'select', label:'34. Reading line spacing', opts:[['normal','Normal'],['relaxed','Relaxed'],['wide','Wide']] },
    { k:'numoraSolidCards', cat:'accessibility', type:'check', label:'35. Solid high-clarity card borders', def:'false' },
    { k:'numoraHideHeadingEmoji', cat:'accessibility', type:'check', label:'36. Hide decorative emojis in headings', def:'false' },
    { k:'numoraKeyHints', cat:'accessibility', type:'check', label:'37. Show keyboard shortcut hints', def:'true' },
    { k:'numoraMonoMode', cat:'accessibility', type:'check', label:'38. Monochrome / grayscale display mode', def:'false' },
    // Goals & Alerts (6)
    { k:'numoraStreakAlerts', cat:'goals', type:'check', label:'39. Show streak milestone alerts', def:'true' },
    { k:'numoraXpToasts', cat:'goals', type:'check', label:'40. Show "+10 XP" toast popups', def:'true' },
    { k:'numoraToastDuration', cat:'goals', type:'select', label:'41. Notification toast duration', opts:[['3000','Normal (3s)'],['1800','Short (1.8s)'],['5000','Long (5s)']] },
    { k:'numoraDailyReminder', cat:'goals', type:'check', label:'42. Show daily goal reminder banner', def:'true' },
    { k:'numoraWeekendMult', cat:'goals', type:'select', label:'43. Weekend practice goal boost', opts:[['1','1× (Same)'],['1.5','1.5×'],['2','2×']] },
    { k:'numoraShowQuotes', cat:'goals', type:'check', label:'44. Show daily math quote on Home', def:'true' },
    // Data & Profile (6)
    { k:'numoraGreetingStyle', cat:'data', type:'select', label:'45. Home greeting style', opts:[['time','Time of day'],['welcome','Welcome back'],['learn','Ready to learn']] },
    { k:'numoraShowJoinDate', cat:'data', type:'check', label:'46. Show account join date on Home', def:'true' },
    { k:'numoraShowRecentXp', cat:'data', type:'check', label:'47. Show recent XP feed on Home', def:'true' },
    { k:'numoraAutoSaveNotes', cat:'data', type:'check', label:'48. Auto-save lesson notes while typing', def:'true' },
    { k:'numoraConfirmClear', cat:'data', type:'check', label:'49. Confirm before clearing queue or notes', def:'true' },
    // Typography & Layout (4)
    { k:'numoraSidebarPosition', cat:'typography', type:'select', label:'51. Sidebar position', opts:[['left','Left'],['right','Right']] },
    { k:'numoraHeadingScale', cat:'typography', type:'select', label:'52. Heading size', opts:[['normal','Normal'],['large','Large'],['compact','Compact']] },
    { k:'numoraButtonShape', cat:'typography', type:'select', label:'53. Button corner style', opts:[['rounded','Rounded'],['pill','Pill'],['square','Square']] },
    { k:'numoraCardDensity', cat:'typography', type:'select', label:'54. Card padding density', opts:[['normal','Normal'],['cozy','Cozy'],['compact','Compact']] },
    // Animations & FX (4)
    { k:'numoraSeasonIntensity', cat:'effects', type:'select', label:'55. Seasonal effect intensity', opts:[['normal','Normal (24)'],['gentle','Gentle (10)'],['festive','Festive (40)']] },
    { k:'numoraHoverLift', cat:'effects', type:'check', label:'56. Card hover lift effect', def:'true' },
    { k:'numoraSmoothScroll', cat:'effects', type:'check', label:'57. Smooth page scrolling', def:'true' },
    { k:'numoraPulseStreak', cat:'effects', type:'check', label:'58. Highlight streak pill', def:'true' },
    // Scratchpad & Tools (4)
    { k:'numoraShowScratchpadBtn', cat:'tools', type:'check', label:'59. Show "Open scratchpad" button in lessons', def:'true' },
    { k:'numoraShowToolsPanel', cat:'tools', type:'check', label:'60. Show inline Tools scratchpad card in lessons', def:'true' },
    { k:'numoraShowExampleVideo', cat:'tools', type:'check', label:'61. Show "Example lesson" card in lessons', def:'true' },
    { k:'numoraShowLessonNotes', cat:'tools', type:'check', label:'62. Show "Notes for this lesson" box in lessons', def:'true' },
    // Notifications (2)
    { k:'numoraToastPosition', cat:'notifications', type:'select', label:'63. Toast popup position', opts:[['bottom-right','Bottom right'],['bottom-center','Bottom center'],['top-center','Top center']] },
    { k:'numoraShowMessagesBell', cat:'notifications', type:'check', label:'64. Show Numora messages button in topbar', def:'true' },
    // Privacy & Shortcuts (2)
    { k:'numoraShowExternalGames', cat:'privacy', type:'check', label:'65. Show external Math Games links in sidebar', def:'true' },
    { k:'numoraEnterToSubmit', cat:'privacy', type:'check', label:'66. Press Enter to check answer', def:'true' },
    // Sorted Appearance & Layout Controls
    { k:'numoraBorderWeight', cat:'appearance', type:'select', label:'Card border thickness', opts:[['normal','Normal'],['thick','Thick'],['none','Borderless']] },
    { k:'numoraCardGap', cat:'typography', type:'select', label:'Grid card spacing', opts:[['normal','Normal'],['tight','Tight'],['airy','Airy']] },
    { k:'numoraTitleCase', cat:'typography', type:'select', label:'Heading text style', opts:[['normal','Standard'],['upper','Uppercase']] },
    { k:'numoraInputStyle', cat:'typography', type:'select', label:'Text input shape', opts:[['rounded','Rounded'],['sharp','Sharp'],['pill','Pill']] },
    { k:'numoraItalicQuotes', cat:'typography', type:'check', label:'Italicize quotes & lesson objectives', def:'false' },
    { k:'numoraHideBreadcrumbs', cat:'appearance', type:'check', label:'Hide topbar breadcrumbs', def:'false' },
    { k:'numoraShowLevelPill', cat:'appearance', type:'check', label:'Show Level pill in topbar', def:'true' },
    { k:'numoraShowSeasonBadge', cat:'appearance', type:'check', label:'Show Season switcher in topbar', def:'true' },
    { k:'numoraShowBlitzBtn', cat:'appearance', type:'check', label:'Show Blitz button in topbar', def:'true' },
    { k:'numoraShowThemeBtn', cat:'appearance', type:'check', label:'Show Theme switcher in topbar', def:'true' },
    { k:'numoraDimFinished', cat:'practice', type:'check', label:'Dim finished lessons in Skill library', def:'false' },
    { k:'numoraHighlightUnfinished', cat:'practice', type:'check', label:'Highlight unfinished lessons in Skill library', def:'false' },
    { k:'numoraCenterQuestions', cat:'practice', type:'check', label:'Center-align lesson questions', def:'false' },
    { k:'numoraMaskAnswer', cat:'privacy', type:'check', label:'Mask typed answer characters', def:'false' },
    { k:'numoraConfirmLogout', cat:'privacy', type:'check', label:'Confirm before logging out', def:'false' },
    { k:'numoraAutoLogoutMinutes', cat:'privacy', type:'select', label:'Auto-logout after inactivity', opts:[['0','Off'],['15','15 minutes'],['30','30 minutes'],['60','60 minutes']] }
  ];

  const coreSettingKeys = [
    'numoraTheme', 'numoraAccentColor', 'numoraFontStyle', 'numoraReadingSize',
    'numoraReduceMotion', 'numoraHighContrast', 'numoraSoundEffects', 'numoraAutoRead',
    'numoraAutoFocusAnswer', 'numoraAutoExplain', 'numoraShowTimer', 'numoraAnswerControl',
    'numoraClickToTypeAnswer', 'numoraLessonCelebrations', 'numoraSpeechRate',
    'numoraCompactSidebar', 'numoraShowStreakTip', 'numoraFocusMode',
    'numoraDefaultLessonLength', 'numoraDailyGoal', 'numoraWeeklyGoal', 'numoraLanguage'
  ];
  const allSettingKeys = [...new Set([...coreSettingKeys, ...extra50Schema.map(i => i.k)])];
  const allowedSettingSet = new Set(allSettingKeys);
  window.numoraAllSettingKeys = allSettingKeys;

  function encodeSettingsCode() {
    const payload = {};
    allSettingKeys.forEach(k => {
      const v = localStorage.getItem(k);
      if (v !== null) payload[k] = v;
    });
    const json = JSON.stringify(payload);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return `NUMORA-${b64}`;
  }

  function refreshSettingsCodeDisplay() {
    const field = document.querySelector('#settings-share-code');
    if (field) field.value = encodeSettingsCode();
  }
  window.refreshSettingsCodeDisplay = refreshSettingsCodeDisplay;

  function applyAllVisualSettings() {
    window.applyTheme?.(localStorage.getItem('numoraTheme') === 'dark' ? 'dark' : 'light');
    applyAccent(localStorage.getItem('numoraAccentColor') || 'violet');
    applyFontStyle(localStorage.getItem('numoraFontStyle') || 'standard');
    applyCompactSidebar(localStorage.getItem('numoraCompactSidebar') === 'true');
    applyStreakTip(localStorage.getItem('numoraShowStreakTip') !== 'false');
    applyFocusMode(localStorage.getItem('numoraFocusMode') === 'true');
    document.body.dataset.readingSize = localStorage.getItem('numoraReadingSize') === 'large' ? 'large' : 'normal';
    document.body.dataset.reduceMotion = localStorage.getItem('numoraReduceMotion') === 'true' ? 'true' : 'false';
    document.body.dataset.highContrast = localStorage.getItem('numoraHighContrast') === 'true' ? 'true' : 'false';
    applySettingVars();
    window.applySeasonalTheme?.();
    window.applyNumoraThemeStudio?.();
  }
  window.numoraApplyAllVisualSettings = applyAllVisualSettings;

  function resetAllSettingsToDefault() {
    allSettingKeys.forEach(k => localStorage.removeItem(k));
    localStorage.setItem('numoraTheme', 'light');
    localStorage.setItem('numoraLanguage', 'en');
    localStorage.setItem('numoraAnswerControl', 'both');
    localStorage.setItem('numoraClickToTypeAnswer', 'true');
    applyAllVisualSettings();
    window.applyNumoraLanguage?.();
    window.syncProfile?.();
    window.saveCurrentAccountProgress?.();
    window.openUtilityPanel?.('settings');
  }

  function applySettingsCode(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed.startsWith('NUMORA-')) return false;
    try {
      const b64 = trimmed.slice(7);
      const json = decodeURIComponent(escape(atob(b64)));
      const parsed = JSON.parse(json);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
      allSettingKeys.forEach(k => localStorage.removeItem(k));
      Object.entries(parsed).forEach(([k, v]) => {
        if (allowedSettingSet.has(k) && typeof v === 'string') localStorage.setItem(k, v);
      });
      applyAllVisualSettings();
      window.applyNumoraLanguage?.();
      window.syncProfile?.();
      window.saveCurrentAccountProgress?.();
      window.openUtilityPanel?.('settings');
      return true;
    } catch {
      return false;
    }
  }

  function enhanceSettings(panel) {
    if (!panel || panel.dataset.settingsEnhanced === 'true') return;
    panel.dataset.settingsEnhanced = 'true';
    const es = isEs();
    const currentAccent = localStorage.getItem('numoraAccentColor') || 'violet';
    const currentFont = localStorage.getItem('numoraFontStyle') || 'standard';
    const currentGrade = localStorage.getItem('numoraGrade') || 'Pre-K';
    const showTimer = localStorage.getItem('numoraShowTimer') === 'true';
    const compactSidebar = localStorage.getItem('numoraCompactSidebar') === 'true';
    const showStreakTip = localStorage.getItem('numoraShowStreakTip') !== 'false';
    const focusMode = localStorage.getItem('numoraFocusMode') === 'true';
    const defaultLessonLen = Number(localStorage.getItem('numoraDefaultLessonLength') || 10);
    const weeklyGoal = Number(localStorage.getItem('numoraWeeklyGoal') || 25);
    const speechRate = localStorage.getItem('numoraSpeechRate') || '1';
    let nickname = '';
    try { nickname = JSON.parse(localStorage.getItem('numoraMySpace') || '{}').nick || ''; } catch {}
    const displayName = nickname || localStorage.getItem('numoraUser') || 'Guest';
    const grades = Object.keys(window.gradeSkillNames || { 'Pre-K': [] });

    let savedSkillsCount = 0, mistakesCount = 0, queueCount = 0;
    try { savedSkillsCount = JSON.parse(localStorage.getItem('numoraSavedSkills') || '[]').length || 0; } catch {}
    try { mistakesCount = JSON.parse(localStorage.getItem('numoraMistakes') || '[]').length || 0; } catch {}
    try { queueCount = JSON.parse(localStorage.getItem('numoraPracticeQueue') || '[]').length || 0; } catch {}

    const searchHtml = `<div class="settings-cat-tabs" role="group" aria-label="${es ? 'Categorías de ajustes' : 'Settings categories'}">
      <button type="button" class="secondary-btn active" data-settings-cat="all">${es ? 'Todo' : 'All'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="appearance">${es ? 'Apariencia' : 'Appearance'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="typography">${es ? 'Diseño y texto' : 'Typography & Layout'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="effects">${es ? 'Animaciones y FX' : 'Animations & FX'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="practice">${es ? 'Práctica' : 'Practice'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="tools">${es ? 'Borrador y herramientas' : 'Scratchpad & Tools'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="audio">${es ? 'Voz y sonido' : 'Audio & Voice'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="accessibility">${es ? 'Accesibilidad' : 'Accessibility'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="goals">${es ? 'Metas y avisos' : 'Goals & Alerts'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="notifications">${es ? 'Notificaciones' : 'Notifications'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="privacy">${es ? 'Privacidad y atajos' : 'Privacy & Shortcuts'}</button>
      <button type="button" class="secondary-btn" data-settings-cat="data">${es ? 'Datos y perfil' : 'Data & Profile'}</button>
    </div>
    <div class="settings-search-wrap">
      <input type="search" class="help-search settings-filter-input" placeholder="${es ? 'Filtrar ajustes (ej. voz, tema, respaldo)…' : 'Filter settings (e.g. voice, theme, backup)…'}" aria-label="${es ? 'Filtrar ajustes' : 'Filter settings'}">
    </div>`;
    panel.querySelector('p')?.insertAdjacentHTML('afterend', searchHtml);

    const profileHtml = `<div class="answer-setting">
      <strong>${es ? 'Perfil y barra lateral' : 'Profile & layout'}</strong>
      <label class="setting-row">${es ? 'Nombre visible' : 'Display name'}
        <span class="setting-inline-group">
          <input type="text" maxlength="20" value="${esc(displayName)}" data-display-name-input class="setting-text-input">
          <button type="button" class="secondary-btn" data-save-display-name>${es ? 'Guardar' : 'Save'}</button>
        </span>
      </label>
      <label class="setting-check">
        <input type="checkbox" data-compact-sidebar ${compactSidebar ? 'checked' : ''}>
        <span>${es ? 'Barra lateral compacta' : 'Compact sidebar spacing'}</span>
      </label>
      <label class="setting-check">
        <input type="checkbox" data-show-streak-tip ${showStreakTip ? 'checked' : ''}>
        <span>${es ? 'Mostrar tarjeta de recordatorio de racha' : 'Show streak reminder card in sidebar'}</span>
      </label>
      <label class="setting-check">
        <input type="checkbox" data-focus-mode ${focusMode ? 'checked' : ''}>
        <span>${es ? 'Modo enfoque (ocultar enlaces externos de la barra)' : 'Focus mode (hide external game links in sidebar)'}</span>
      </label>
    </div>`;

    const voiceHtml = `<div class="answer-setting">
      <strong>${es ? 'Velocidad de voz' : 'Voice & speech rate'}</strong>
      <label class="setting-row">${es ? 'Velocidad al leer preguntas' : 'Read-aloud speed'}
        <span class="setting-inline-group">
          <select data-speech-rate>
            <option value="0.8" ${speechRate === '0.8' ? 'selected' : ''}>${es ? 'Lenta (0.8×)' : 'Slow (0.8×)'}</option>
            <option value="1" ${speechRate === '1' ? 'selected' : ''}>${es ? 'Normal (1.0×)' : 'Normal (1.0×)'}</option>
            <option value="1.2" ${speechRate === '1.2' ? 'selected' : ''}>${es ? 'Rápida (1.2×)' : 'Fast (1.2×)'}</option>
          </select>
          <button type="button" class="secondary-btn" data-test-voice>${es ? '🔊 Probar' : '🔊 Test'}</button>
        </span>
      </label>
    </div>`;

    const accentHtml = `<div class="answer-setting">
      <strong>${es ? 'Color de acento' : 'Accent color'}</strong>
      <div class="accent-swatches" role="group" aria-label="${es ? 'Color de acento' : 'Accent color'}">
        ${accentOptions.map(opt => `<button type="button" class="accent-swatch ${currentAccent === opt.id ? 'active' : ''}" data-accent-choice="${opt.id}" title="${es ? opt.labelEs : opt.label}"><i style="background:${opt.color}"></i><span>${es ? opt.labelEs : opt.label}</span></button>`).join('')}
      </div>
    </div>`;

    const extraPrefsHtml = `<div class="answer-setting">
      <strong>${es ? 'Lectura y práctica' : 'Reading & practice extras'}</strong>
      <label class="setting-row">${es ? 'Estilo de letra' : 'Reading font style'}
        <select data-font-style>
          <option value="standard" ${currentFont === 'standard' ? 'selected' : ''}>${es ? 'Estándar' : 'Standard'}</option>
          <option value="friendly" ${currentFont === 'friendly' ? 'selected' : ''}>${es ? 'Lectura fácil (espaciada)' : 'Easy-read (spaced)'}</option>
        </select>
      </label>
      <label class="setting-row">${es ? 'Grado activo' : 'Active grade level'}
        <select data-default-grade>
          ${grades.map(g => `<option value="${esc(g)}" ${g === currentGrade ? 'selected' : ''}>${esc(g)}</option>`).join('')}
        </select>
      </label>
      <label class="setting-check">
        <input type="checkbox" data-show-timer ${showTimer ? 'checked' : ''}>
        <span>${es ? 'Mostrar cronómetro durante las lecciones' : 'Show elapsed timer during lessons'}</span>
      </label>
      <label class="setting-row">${es ? 'Preguntas por lección' : 'Default lesson length'}
        <select data-default-lesson-len>
          ${[5, 10, 15, 20].map(v => `<option value="${v}" ${defaultLessonLen === v ? 'selected' : ''}>${v} ${es ? 'preguntas' : 'questions'}</option>`).join('')}
        </select>
      </label>
      <label class="setting-row">${es ? 'Meta semanal de preguntas' : 'Weekly question goal'}
        <select data-weekly-goal-setting>
          ${[15, 25, 40, 60, 100].map(v => `<option value="${v}" ${weeklyGoal === v ? 'selected' : ''}>${v} ${es ? 'preguntas' : 'questions'}</option>`).join('')}
        </select>
      </label>
      <div class="setting-row">
        <span>${es ? 'Probar sonido de acierto' : 'Preview correct-answer chime'}</span>
        <button type="button" class="secondary-btn" data-test-chime>${es ? '♪ Probar' : '♪ Play chime'}</button>
      </div>
    </div>`;

    const dataSummaryHtml = `<div class="answer-setting">
      <strong>${es ? 'Resumen de datos guardados' : 'Saved account data'}</strong>
      <div class="settings-data-grid">
        <div><strong>${savedSkillsCount}</strong><small>${es ? 'Guardadas' : 'Saved skills'}</small></div>
        <div><strong>${queueCount}</strong><small>${es ? 'En lista' : 'In queue'}</small></div>
        <div><strong>${mistakesCount}</strong><small>${es ? 'Errores' : 'Mistakes'}</small></div>
      </div>
    </div>`;

    const backupAndResetHtml = `<div class="answer-setting settings-backup-tools" data-setting-cat="data">
      <strong>${es ? 'Código de ajustes (rastrear y compartir)' : 'Settings code (track & share)'}</strong>
      <p>${es ? 'Copia tu código actual para guardarlo o compártelo. Pega el código de otra persona para obtener sus ajustes.' : 'Copy your live settings code to keep or share it. Paste another person’s code below to get their exact settings.'}</p>
      <div class="settings-code-row">
        <input type="text" id="settings-share-code" class="setting-code-input" readonly value="${esc(encodeSettingsCode())}" aria-label="Your settings code">
        <button type="button" class="secondary-btn" data-copy-settings-code>${es ? 'Copiar código' : 'Copy code'}</button>
      </div>
      <div class="settings-code-row" style="margin-top:8px">
        <input type="text" id="settings-paste-code" class="setting-code-input" placeholder="${es ? 'Pega aquí un código NUMORA-...' : 'Paste a NUMORA-... settings code here'}" aria-label="Paste settings code">
        <button type="button" class="primary-btn" data-apply-settings-code>${es ? 'Aplicar código' : 'Apply code'}</button>
      </div>
      <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
      <strong>${es ? '🎁 Código secreto del Tesoro (completar grado)' : '🎁 Grade Treasure Secret Code'}</strong>
      <p>${es ? 'Cuando termines 15 lecciones en un grado, guarda tu código secreto en el Cofre del Tesoro y escríbelo aquí para completar todo el grado.' : 'Finish every 15 lessons in a grade to unlock a Treasure Box, save a secret code, and enter it here to finish that whole grade!'}</p>
      <div class="settings-code-row">
        <input type="text" id="settings-treasure-code" class="setting-code-input" placeholder="${es ? 'Escribe tu código secreto del tesoro' : 'Enter your treasure secret code'}" aria-label="Grade treasure secret code">
        <button type="button" class="primary-btn" data-redeem-treasure-code>${es ? 'Completar grado' : 'Finish whole grade'}</button>
      </div>
      <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
      <strong>${es ? 'Restaurar o restablecer' : 'Restore & default settings'}</strong>
      <p>${es ? 'Importa un respaldo JSON o cambia todos los ajustes a los valores predeterminados.' : 'Import a JSON backup file or change all settings back to the app defaults without losing progress.'}</p>
      <div class="settings-tool-buttons">
        <label class="secondary-btn import-backup-btn">
          ${es ? '⬆ Importar respaldo' : '⬆ Import backup'}
          <input type="file" accept="application/json,.json" data-import-progress hidden>
        </label>
        <button type="button" class="secondary-btn" data-reset-settings>${es ? '↺ Cambiar ajustes a predeterminados' : '↺ Change settings to default'}</button>
      </div>
    </div>`;

    const catMap = {
      appearance: 'Appearance', typography: 'Typography & Layout', effects: 'Animations & FX',
      practice: 'Practice', tools: 'Scratchpad & Tools', audio: 'Audio & Voice',
      accessibility: 'Accessibility', goals: 'Goals & Alerts', notifications: 'Notifications',
      privacy: 'Privacy & Shortcuts', data: 'Data & Profile'
    };
    const extra50Html = Object.entries(catMap).map(([catId, catTitle]) => {
      const rows = extra50Schema.filter(item => item.cat === catId).map(item => {
        const cur = localStorage.getItem(item.k);
        if (item.type === 'check') {
          const checked = cur !== null ? cur === 'true' : item.def === 'true';
          return `<label class="setting-check"><input type="checkbox" data-extra-setting="${item.k}" ${checked ? 'checked' : ''}><span>${esc(item.label)}</span></label>`;
        }
        const val = cur ?? item.opts[0][0];
        return `<label class="setting-row">${esc(item.label)}<select data-extra-setting="${item.k}">${item.opts.map(([ov, ol]) => `<option value="${esc(ov)}" ${val === ov ? 'selected' : ''}>${esc(ol)}</option>`).join('')}</select></label>`;
      }).join('');
      const extraBtn = catId === 'data' ? `<div class="settings-tool-buttons" style="margin-top:10px"><button type="button" class="secondary-btn" data-export-settings-only>50. Export settings JSON</button></div>` : catId === 'privacy' ? `<div class="settings-tool-buttons" style="margin-top:10px"><button type="button" class="secondary-btn" data-lock-logout-now>🔒 Log out now</button></div><div class="asec-log-list">${(window.readNumoraSecurityLog?.() || []).slice(0, 5).map(item => `<div class="asec-log-item"><span><b>${esc(item.type)}</b> · ${esc(item.detail)}</span><small>${new Date(item.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small></div>`).join('') || '<small style="color:var(--muted)">No security events yet.</small>'}</div>` : '';
      return `<div class="answer-setting" data-setting-cat="${catId}"><strong>${esc(catTitle)}</strong>${rows}${extraBtn}</div>`;
    }).join('');

    panel.insertAdjacentHTML('beforeend', profileHtml + voiceHtml + accentHtml + extraPrefsHtml + extra50Html + dataSummaryHtml + backupAndResetHtml);

    // Tag existing core setting sections by category for the category filter buttons
    panel.querySelectorAll('.answer-setting:not([data-setting-cat])').forEach(sec => {
      const txt = sec.textContent.toLowerCase();
      if (txt.includes('language') || txt.includes('backup') || txt.includes('saved account') || txt.includes('profile')) sec.dataset.settingCat = 'data';
      else if (txt.includes('accent') || txt.includes('theme')) sec.dataset.settingCat = 'appearance';
      else if (txt.includes('voice') || txt.includes('accessibility') || txt.includes('contrast') || txt.includes('font')) sec.dataset.settingCat = 'accessibility';
      else if (txt.includes('goal')) sec.dataset.settingCat = 'goals';
      else sec.dataset.settingCat = 'practice';
    });
  }

  function enhanceHelp(panel) {
    if (!panel || panel.dataset.helpEnhanced === 'true') return;
    panel.dataset.helpEnhanced = 'true';
    const es = isEs();

    const filterRow = panel.querySelector('.help-category-filters');
    if (filterRow) {
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'help-expand-all';
      toggleBtn.dataset.helpToggleAll = 'expand';
      toggleBtn.textContent = es ? 'Expandir todo' : 'Expand all';
      filterRow.appendChild(toggleBtn);
      const tags = ['XP', 'Calculator', 'Grapher', 'Backup', 'Voice', 'Streak'];
      filterRow.insertAdjacentHTML('afterend', `<div class="help-quick-tags" aria-label="${es ? 'Temas populares' : 'Popular topics'}"><span>${es ? 'Populares:' : 'Popular:'}</span>${tags.map(t => `<button type="button" data-help-tag="${esc(t)}">${esc(t)}</button>`).join('')}</div>`);
    }

    const shortcutsBox = `<div class="help-extra-card">
      <strong>${es ? '⌨ Atajos rápidos' : '⌨ Keyboard & practice shortcuts'}</strong>
      <ul>
        <li><b>Enter / Space</b> — ${es ? 'Comprobar respuesta cuando el cuadro está listo' : 'Check answer when the answer box is ready'}</li>
        <li><b>Tab</b> — ${es ? 'Moverse entre botones, pistas y borrador' : 'Move between answer controls, hints, and scratchpad'}</li>
        <li><b>✎ ${es ? 'Borrador' : 'Scratchpad'}</b> — ${es ? 'Dibuja pasos con ratón o lápiz dentro de la lección' : 'Sketch steps with mouse, touch, or stylus inside any lesson'}</li>
      </ul>
    </div>`;

    const user = numoraShownName(localStorage.getItem('numoraUser') || 'Guest');
    const grade = localStorage.getItem('numoraGrade') || 'Pre-K';
    const xp = localStorage.getItem('numoraXP') || '0';
    const lang = localStorage.getItem('numoraLanguage') === 'es' ? 'Español' : 'English';
    const theme = document.body.dataset.theme === 'dark' ? (es ? 'Oscuro' : 'Dark') : (es ? 'Claro' : 'Light');

    const diagnosticsBox = `<div class="help-extra-card help-diagnostics">
      <div>
        <strong>${es ? 'Estado de la cuenta' : 'Session summary'}</strong>
        <small>${esc(user)} · ${esc(grade)} · ${esc(xp)} XP · ${esc(lang)} · ${esc(theme)}</small>
      </div>
      <button type="button" class="secondary-btn" data-help-copy-info>${es ? 'Copiar datos' : 'Copy info'}</button>
    </div>`;

    const shortcuts = panel.querySelector('.help-shortcuts');
    if (shortcuts) {
      const tourBox = `<div class="help-extra-card help-tour-card">
        <div class="help-tour-head">
          <strong>${es ? '✦ Recorrido rápido de 4 pasos' : '✦ 4-step quick tour'}</strong>
          <button type="button" class="secondary-btn" data-help-tour-next>${es ? 'Siguiente paso →' : 'Next step →'}</button>
        </div>
        <p class="help-tour-body" data-help-tour-step="0">${es ? '1/4 · Elige tu grado en la Biblioteca de habilidades y abre cualquier lección de 10 preguntas.' : '1/4 · Pick your grade in Skill library and open any 10-question lesson.'}</p>
      </div>`;

      const troubleshootBox = `<div class="help-extra-card">
        <strong>${es ? '🛠 Solución rápida de problemas' : '🛠 Quick troubleshooting fixes'}</strong>
        <div class="help-fix-grid">
          <button type="button" class="secondary-btn" data-help-fix="large-text">${es ? 'Activar texto grande' : 'Turn on Large text'}</button>
          <button type="button" class="secondary-btn" data-help-fix="both-controls">${es ? 'Activar Ratón + Espacio' : 'Enable Mouse + Space'}</button>
          <button type="button" class="secondary-btn" data-help-fix="auto-read">${es ? 'Activar lectura en voz alta' : 'Enable Read aloud'}</button>
        </div>
      </div>`;

      const whatsNewBox = `<div class="help-extra-card">
        <strong>${es ? '✨ Novedades en Numora' : '✨ What’s new in Numora'}</strong>
        <ul>
          <li>${es ? '5 nuevos laboratorios: Calculadora científica, Plano cartesiano, Porcentajes, Factores/MCD/MCM y Probabilidad.' : '5 new interactive labs: Scientific calculator, Coordinate grapher, Percent visualizer, Factors/GCF/LCM, and Probability lab.'}</li>
          <li>${es ? 'Nuevos ajustes: Colores de acento, letra de lectura fácil, velocidad de voz, modo enfoque e importar respaldo.' : 'New Settings: Accent colors, easy-read font, voice speed, focus mode, and JSON backup import.'}</li>
        </ul>
      </div>`;

      shortcuts.insertAdjacentHTML('beforebegin', shortcutsBox + tourBox + troubleshootBox + whatsNewBox + diagnosticsBox);
      shortcuts.insertAdjacentHTML('beforeend', `<button class="secondary-btn" data-help-nav="practice-queue">${es ? 'Lista de práctica' : 'Practice queue'}</button><button class="secondary-btn" data-help-nav="calculator-lab">${es ? 'Calculadora' : 'Calculator'}</button><button class="secondary-btn" data-help-nav="daily-puzzle">${es ? 'Reto diario' : 'Daily puzzle'}</button>`);
    }
  }

  const originalOpenUtility = window.openUtilityPanel;
  if (typeof originalOpenUtility === 'function') {
    window.openUtilityPanel = function (type) {
      originalOpenUtility.call(this, type);
      const modal = document.querySelector('#utility-modal');
      if (!modal) return;
      if (type === 'settings') enhanceSettings(modal.querySelector('.settings-panel'));
      if (type === 'help') enhanceHelp(modal.querySelector('.help-panel'));
      window.applyNumoraLanguage?.();
    };
  }

  document.addEventListener('click', async event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const catBtn = target.closest('[data-settings-cat]');
    if (catBtn) {
      const cat = catBtn.dataset.settingsCat;
      document.querySelectorAll('[data-settings-cat]').forEach(b => b.classList.toggle('active', b === catBtn));
      document.querySelectorAll('.settings-panel .answer-setting').forEach(sec => {
        sec.classList.toggle('hidden', cat !== 'all' && sec.dataset.settingCat !== cat);
      });
      const firstVisible = document.querySelector('.settings-panel .answer-setting:not(.hidden)');
      firstVisible?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    if (target.closest('[data-lock-logout-now]')) {
      document.querySelector('#utility-modal')?.classList.add('hidden');
      const logout = document.querySelector('.logout-btn:not(.hidden)');
      if (logout) logout.click();
      else window.showToast?.('You are already logged out.');
      return;
    }

    if (target.closest('[data-export-settings-only]')) {
      const keys = Object.keys(localStorage).filter(k => k.startsWith('numora') && !k.includes('Password') && !k.includes('Accounts'));
      const data = Object.fromEntries(keys.map(k => [k, localStorage.getItem(k)]));
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'numora-settings.json'; a.click();
      URL.revokeObjectURL(a.href);
      window.showToast?.('Settings JSON exported.');
      return;
    }

    const accentBtn = target.closest('[data-accent-choice]');
    if (accentBtn) {
      const id = accentBtn.dataset.accentChoice;
      localStorage.setItem('numoraAccentColor', id);
      applyAccent(id);
      window.saveCurrentAccountProgress?.();
      document.querySelectorAll('[data-accent-choice]').forEach(btn => btn.classList.toggle('active', btn === accentBtn));
      window.showToast?.(isEs() ? 'Color de acento actualizado.' : 'Accent color updated.');
      refreshSettingsCodeDisplay();
      return;
    }

    if (target.closest('[data-copy-settings-code]')) {
      const code = encodeSettingsCode();
      try {
        await navigator.clipboard.writeText(code);
        window.showToast?.(isEs() ? 'Código de ajustes copiado.' : 'Settings code copied!');
      } catch {
        const field = document.querySelector('#settings-share-code');
        field?.select();
        document.execCommand?.('copy');
        window.showToast?.(isEs() ? 'Código de ajustes copiado.' : 'Settings code copied!');
      }
      return;
    }

    if (target.closest('[data-apply-settings-code]')) {
      const input = document.querySelector('#settings-paste-code');
      const raw = input?.value || '';
      if (applySettingsCode(raw)) {
        window.showToast?.(isEs() ? 'Ajustes aplicados desde el código.' : 'Settings applied from code!');
      } else {
        const treasureResult = window.redeemNumoraTreasureCode?.(raw);
        if (treasureResult) {
          if (input) input.value = '';
          if (treasureResult.type === 'xp10k') window.showToast?.(isEs() ? `✨ ¡+${treasureResult.amount.toLocaleString()} XP añadidos!` : `✨ +${treasureResult.amount.toLocaleString()} bonus XP added!`);
          else if (treasureResult.type === 'grade') window.showToast?.(isEs() ? `🏆 ¡Grado ${treasureResult.grade} completado!` : `🏆 Whole grade completed! All ${treasureResult.total} lessons in ${treasureResult.grade} finished!`);
          else if (treasureResult.type === 'already') window.showToast?.(isEs() ? `El código ${treasureResult.code} ya fue canjeado.` : `Secret code ${treasureResult.code} was already redeemed.`);
          else window.showToast?.('🎁 Secret code applied!');
        } else {
          window.showToast?.(isEs() ? 'Código de ajustes no válido.' : 'Invalid settings code. Make sure it starts with NUMORA-.');
        }
      }
      return;
    }

    if (target.closest('[data-redeem-treasure-code]')) {
      const input = document.querySelector('#settings-treasure-code');
      const result = window.redeemNumoraTreasureCode?.(input?.value);
      if (result) {
        if (input) input.value = '';
        if (document.querySelector('.skill-library-grid')) window.skillsView?.();
        if (result.type === 'grade') {
          window.showToast?.(isEs() ? `🏆 ¡Grado ${result.grade} completado (${result.total} lecciones)!` : `🏆 Whole grade completed! All ${result.total} lessons in ${result.grade} finished!`);
        } else if (result.type === 'xp10k') {
          window.showToast?.(isEs() ? `✨ ¡+${result.amount.toLocaleString()} XP añadidos!` : `✨ +${result.amount.toLocaleString()} bonus XP added!`);
        } else if (result.type === 'already') {
          window.showToast?.(isEs() ? `El código ${result.code} ya fue canjeado.` : `Secret code ${result.code} was already redeemed.`);
        } else if (result.type === 'xp') {
          window.showToast?.(isEs() ? `✨ ¡+${result.amount} XP y grado ${result.grade} completado!` : `✨ +${result.amount} XP & all ${result.total} lessons in ${result.grade} finished!`);
        } else if (result.type === 'hints') {
          window.showToast?.(isEs() ? `💡 ¡+${result.amount} pistas y grado ${result.grade} completado!` : `💡 +${result.amount} hints & all ${result.total} lessons in ${result.grade} finished!`);
        } else if (result.type === 'party') {
          window.showToast?.(isEs() ? `🎉 ¡Fiesta! +${result.amount} XP y grado ${result.grade} completado!` : `🎉 Party! +${result.amount} XP & all ${result.total} lessons in ${result.grade} finished!`);
        } else if (result.type === 'modal') {
          window.showToast?.(isEs() ? `🎁 ¡Cofre del Tesoro abierto para ${result.grade}!` : `🎁 Lucky Treasure Box opened for ${result.grade}!`);
        }
      } else {
        window.showToast?.(isEs() ? 'Código secreto no encontrado. Termina 15 lecciones en un grado primero.' : 'Secret code not found. Finish 15 lessons in a grade to unlock your Treasure Box!');
      }
      return;
    }

    if (target.closest('[data-reset-settings]')) {
      resetAllSettingsToDefault();
      window.showToast?.(isEs() ? 'Ajustes cambiados a predeterminados.' : 'Settings changed to default.');
      return;
    }

    const toggleAll = target.closest('[data-help-toggle-all]');
    if (toggleAll) {
      const expand = toggleAll.dataset.helpToggleAll === 'expand';
      document.querySelectorAll('.help-faq-item:not(.hidden)').forEach(item => { item.open = expand; });
      toggleAll.dataset.helpToggleAll = expand ? 'collapse' : 'expand';
      toggleAll.textContent = expand ? (isEs() ? 'Contraer todo' : 'Collapse all') : (isEs() ? 'Expandir todo' : 'Expand all');
      return;
    }

    const helpNav = target.closest('[data-help-nav]');
    if (helpNav) {
      document.querySelector('#utility-modal')?.classList.add('hidden');
      const navBtn = document.querySelector(`.nav-item[data-view="${helpNav.dataset.helpNav}"]`);
      navBtn?.click();
      return;
    }

    if (target.closest('[data-help-copy-info]')) {
      const info = `Numora | User: ${localStorage.getItem('numoraUser') || 'Guest'} | Grade: ${localStorage.getItem('numoraGrade') || 'Pre-K'} | XP: ${localStorage.getItem('numoraXP') || '0'} | Lang: ${localStorage.getItem('numoraLanguage') || 'en'} | Theme: ${document.body.dataset.theme || 'light'}`;
      try {
        await navigator.clipboard.writeText(info);
        window.showToast?.(isEs() ? 'Información copiada.' : 'Session info copied.');
      } catch {
        window.showToast?.(isEs() ? 'No se pudo copiar.' : 'Could not copy right now.');
      }
      return;
    }

    if (target.closest('[data-save-display-name]')) {
      const input = document.querySelector('[data-display-name-input]');
      const next = input?.value.replace(/[<>&"]/g, '').trim().slice(0, 20);
      if (!next || next.length < 2) {
        window.showToast?.(isEs() ? 'Escribe un nombre de al menos 2 letras.' : 'Enter a name with at least 2 characters.');
        return;
      }
      // Same nickname as My space. The account's own name comes back at each log in, so it can't hold this.
      let space = {};
      try { space = JSON.parse(localStorage.getItem('numoraMySpace') || '{}') || {}; } catch {}
      localStorage.setItem('numoraMySpace', JSON.stringify({ ...space, nick: next }));
      window.syncProfile?.();
      window.saveCurrentAccountProgress?.();
      window.showToast?.(isEs() ? 'Nombre actualizado.' : 'Display name updated.');
      return;
    }

    if (target.closest('[data-test-voice]')) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(isEs() ? 'Hola, esta es una prueba de lectura de Numora.' : 'Hello! This is a Numora voice speed test.');
        utter.lang = isEs() ? 'es-ES' : 'en-US';
        utter.rate = Number(localStorage.getItem('numoraSpeechRate') || 1);
        utter.pitch = Number(localStorage.getItem('numoraVoicePitch') || 1);
        window.speechSynthesis.speak(utter);
      } else {
        window.showToast?.(isEs() ? 'Tu navegador no soporta voz.' : 'Speech synthesis is not supported in this browser.');
      }
      return;
    }

    const tourBtn = target.closest('[data-help-tour-next]');
    if (tourBtn) {
      const body = document.querySelector('[data-help-tour-step]');
      if (!body) return;
      const steps = isEs() ? [
        '1/4 · Elige tu grado en la Biblioteca de habilidades y abre cualquier lección de 10 preguntas.',
        '2/4 · Usa Pistas, Mostrar explicación y el Borrador para resolver paso a paso.',
        '3/4 · Gana XP y mantén tu racha diaria; canjea XP en Usa tus XP.',
        '4/4 · Explora los laboratorios: Calculadora, Plano cartesiano, Porcentajes, Factores y Probabilidad.'
      ] : [
        '1/4 · Pick your grade in Skill library and open any 10-question lesson.',
        '2/4 · Use Hints, Show explanation, and the Math scratchpad to work step by step.',
        '3/4 · Earn XP and build your daily streak; spend XP in the reward shop.',
        '4/4 · Explore the interactive labs: Calculator, Grapher, Percent, Factors, and Probability.'
      ];
      const next = (Number(body.dataset.helpTourStep || 0) + 1) % steps.length;
      body.dataset.helpTourStep = String(next);
      body.textContent = steps[next];
      return;
    }

    const helpTag = target.closest('[data-help-tag]');
    if (helpTag) {
      const search = document.querySelector('#help-search');
      if (search) {
        search.value = helpTag.dataset.helpTag;
        search.dispatchEvent(new Event('input', { bubbles: true }));
      }
      return;
    }

    if (target.closest('[data-test-chime]')) {
      if (localStorage.getItem('numoraMasterMute') === 'true') {
        window.showToast?.(isEs() ? 'El sonido está silenciado.' : 'Sound is muted in Settings.');
        return;
      }
      try {
        const pitch = localStorage.getItem('numoraChimePitch') || 'medium';
        const [f1, f2] = pitch === 'low' ? [440, 554.37] : pitch === 'high' ? [783.99, 1046.5] : [587.33, 880];
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f1, ctx.currentTime);
        osc.frequency.setValueAtTime(f2, ctx.currentTime + 0.09);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.29);
      } catch {
        window.showToast?.(isEs() ? 'Audio no disponible.' : 'Audio preview unavailable.');
      }
      return;
    }

    const fixBtn = target.closest('[data-help-fix]');
    if (fixBtn) {
      const fix = fixBtn.dataset.helpFix;
      if (fix === 'large-text') {
        localStorage.setItem('numoraReadingSize', 'large');
        document.body.dataset.readingSize = 'large';
        window.showToast?.(isEs() ? 'Texto grande activado.' : 'Large text turned on.');
      } else if (fix === 'both-controls') {
        localStorage.setItem('numoraAnswerControl', 'both');
        localStorage.setItem('numoraClickToTypeAnswer', 'true');
        window.showToast?.(isEs() ? 'Controles Ratón + Espacio activados.' : 'Mouse + Space controls enabled.');
      } else if (fix === 'auto-read') {
        localStorage.setItem('numoraAutoRead', 'true');
        window.showToast?.(isEs() ? 'Lectura automática activada.' : 'Automatic read-aloud enabled.');
      }
      window.saveCurrentAccountProgress?.();
    }
  });

  document.addEventListener('change', async event => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.matches('[data-extra-setting]')) {
      const key = target.dataset.extraSetting;
      const val = target instanceof HTMLInputElement && target.type === 'checkbox' ? String(target.checked) : target.value;
      localStorage.setItem(key, val);
      applySettingVars();
      if (key === 'numoraShowHintCount') window.refreshVisibleHintButton?.();
      if (key === 'numoraWeekendMult') window.syncProfile?.();
      if (key === 'numoraGreetingStyle' && (document.querySelector('#page-title')?.textContent === 'Today' || document.querySelector('#page-title')?.textContent === 'My learning')) {
        window.homeView?.();
      }
      window.dispatchEvent(new CustomEvent('numora:setting-changed', { detail: { key, val } }));
      window.saveCurrentAccountProgress?.();
      refreshSettingsCodeDisplay();
      window.showToast?.('Setting saved.');
      return;
    }

    if (target.matches('[data-font-style]')) {
      localStorage.setItem('numoraFontStyle', target.value);
      applyFontStyle(target.value);
      window.saveCurrentAccountProgress?.();
      window.showToast?.(isEs() ? 'Estilo de letra actualizado.' : 'Reading font style updated.');
    } else if (target.matches('[data-compact-sidebar]')) {
      localStorage.setItem('numoraCompactSidebar', String(target.checked));
      applyCompactSidebar(target.checked);
      window.saveCurrentAccountProgress?.();
    } else if (target.matches('[data-show-streak-tip]')) {
      localStorage.setItem('numoraShowStreakTip', String(target.checked));
      applyStreakTip(target.checked);
      window.saveCurrentAccountProgress?.();
    } else if (target.matches('[data-focus-mode]')) {
      localStorage.setItem('numoraFocusMode', String(target.checked));
      applyFocusMode(target.checked);
      window.saveCurrentAccountProgress?.();
      window.showToast?.(target.checked ? (isEs() ? 'Modo enfoque activado.' : 'Focus mode enabled.') : (isEs() ? 'Modo enfoque desactivado.' : 'Focus mode turned off.'));
    } else if (target.matches('[data-default-lesson-len]')) {
      localStorage.setItem('numoraDefaultLessonLength', target.value);
      window.saveCurrentAccountProgress?.();
      window.showToast?.(isEs() ? `Longitud predeterminada: ${target.value} preguntas.` : `Default lesson length set to ${target.value} questions.`);
    } else if (target.matches('[data-weekly-goal-setting]')) {
      localStorage.setItem('numoraWeeklyGoal', target.value);
      window.saveCurrentAccountProgress?.();
      window.showToast?.(isEs() ? `Meta semanal: ${target.value} preguntas.` : `Weekly goal set to ${target.value} questions.`);
    } else if (target.matches('[data-speech-rate]')) {
      localStorage.setItem('numoraSpeechRate', target.value);
      window.saveCurrentAccountProgress?.();
      window.showToast?.(isEs() ? `Velocidad de voz: ${target.value}×` : `Voice speed set to ${target.value}×`);
    } else if (target.matches('[data-default-grade]')) {
      const grade = target.value;
      window.selectedGrade = grade;
      localStorage.setItem('numoraGrade', grade);
      window.syncProfile?.();
      window.saveCurrentAccountProgress?.();
      window.showToast?.(isEs() ? `Grado cambiado a ${grade}.` : `Active grade set to ${grade}.`);
    } else if (target.matches('[data-show-timer]')) {
      localStorage.setItem('numoraShowTimer', String(target.checked));
      window.saveCurrentAccountProgress?.();
      window.showToast?.(target.checked ? (isEs() ? 'Cronómetro activado.' : 'Lesson timer enabled.') : (isEs() ? 'Cronómetro desactivado.' : 'Lesson timer hidden.'));
    } else if (target.matches('[data-import-progress]') && target instanceof HTMLInputElement && target.files?.[0]) {
      try {
        const text = await target.files[0].text();
        const data = JSON.parse(text);
        if (!data || data.app !== 'Numora' || !data.progress || typeof data.progress !== 'object') {
          throw new Error('Invalid backup file');
        }
        let restored = 0;
        Object.entries(data.progress).forEach(([k, v]) => {
          if (typeof v === 'string' && typeof window.isNumoraProgressKey === 'function' && window.isNumoraProgressKey(k)) {
            localStorage.setItem(k, v);
            restored++;
          }
        });
        window.saveCurrentAccountProgress?.();
        window.syncProfile?.();
        window.showToast?.(isEs() ? `Se restauraron ${restored} ajustes y datos.` : `Restored ${restored} saved items. Reloading…`);
        setTimeout(() => location.reload(), 900);
      } catch {
        window.showToast?.(isEs() ? 'Archivo de respaldo no válido.' : 'Invalid Numora backup file.');
      }
    }
  });
  document.addEventListener('input', event => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.matches('#settings-treasure-code')) {
      const result = window.redeemNumoraTreasureCode?.(target.value);
      if (result) {
        target.value = '';
        if (document.querySelector('.skill-library-grid')) window.skillsView?.();
        if (result.type === 'grade') {
          window.showToast?.(isEs() ? `🏆 ¡Grado ${result.grade} completado (${result.total} lecciones)!` : `🏆 Whole grade completed! All ${result.total} lessons in ${result.grade} finished!`);
        } else if (result.type === 'xp10k') {
          window.showToast?.(isEs() ? `✨ ¡+${result.amount.toLocaleString()} XP añadidos!` : `✨ +${result.amount.toLocaleString()} bonus XP added!`);
        } else if (result.type === 'already') {
          window.showToast?.(isEs() ? `El código ${result.code} ya fue canjeado.` : `Secret code ${result.code} was already redeemed.`);
        } else if (result.type === 'xp') {
          window.showToast?.(isEs() ? `✨ ¡+${result.amount} XP y grado ${result.grade} completado!` : `✨ +${result.amount} XP & all ${result.total} lessons in ${result.grade} finished!`);
        } else if (result.type === 'hints') {
          window.showToast?.(isEs() ? `💡 ¡+${result.amount} pistas y grado ${result.grade} completado!` : `💡 +${result.amount} hints & all ${result.total} lessons in ${result.grade} finished!`);
        } else if (result.type === 'party') {
          window.showToast?.(isEs() ? `🎉 ¡Fiesta! +${result.amount} XP y grado ${result.grade} completado!` : `🎉 Party! +${result.amount} XP & all ${result.total} lessons in ${result.grade} finished!`);
        } else if (result.type === 'modal') {
          window.showToast?.(isEs() ? `🎁 ¡Cofre del Tesoro abierto para ${result.grade}!` : `🎁 Lucky Treasure Box opened for ${result.grade}!`);
        }
      }
      return;
    }
    if (!target.matches('.settings-filter-input')) return;
    const q = target.value.trim().toLowerCase();
    document.querySelectorAll('.settings-panel .answer-setting').forEach(section => {
      section.classList.toggle('hidden', Boolean(q) && !section.textContent.toLowerCase().includes(q));
    });
  });
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    if (localStorage.getItem('numoraConfirmLeaveLesson') === 'true') {
      const leaveNav = target.closest('.sidebar .nav-item[data-view], [data-home-nav], .brand');
      if (leaveNav && document.querySelector('#app-content .practice-shell') && !document.querySelector('#app-content .lesson-finish-card')) {
        if (!window.confirm(isEs() ? '¿Salir de esta lección activa?' : 'Leave this active lesson?')) {
          event.preventDefault();
          event.stopImmediatePropagation();
          return;
        }
      }
    }
    if (localStorage.getItem('numoraConfirmClear') !== 'false') {
      const clearBtn = target.closest('[data-queue-clear],[data-clear-queue],[data-scratchpad-action="clear"]');
      if (clearBtn && !window.confirm(isEs() ? '¿Seguro que quieres borrar?' : 'Are you sure you want to clear this?')) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
    }
    if (localStorage.getItem('numoraClickSound') === 'true' && localStorage.getItem('numoraMasterMute') !== 'true' && target.closest('button')) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = 920;
        gain.gain.setValueAtTime(0.025, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.025);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.03);
        osc.onended = () => ctx.close();
      } catch {}
    }
  }, true);
  if (window.name === 'numoraReopenSettings') {
    window.name = '';
    setTimeout(() => window.openUtilityPanel?.('settings'), 120);
  }
})();
