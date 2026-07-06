/* =============================================================
   Cyber Escape Case Engine
   Data-driven investigation loop.
   ============================================================= */

const CaseEngine = (() => {
  const labels = {
    investigate: { id: 'Mode Investigasi', en: 'Investigation Mode' },
    inspectHint: { id: 'Pilih bagian yang mencurigakan. Tidak ada timer di tahap ini.', en: 'Choose suspicious parts. There is no timer in this phase.' },
    evidence: { id: 'Bukti', en: 'Evidence' },
    suspicion: { id: 'Kecurigaan', en: 'Suspicion' },
    continue: { id: 'Lanjut ke keputusan', en: 'Continue to decision' },
    needFlag: { id: 'Temukan minimal satu red flag dulu.', en: 'Find at least one red flag first.' },
    alreadyChecked: { id: 'Bagian ini sudah kamu periksa.', en: 'You already inspected this part.' },
    safeElement: { id: 'Ini bukan red flag utama. Penalti kecil dicatat.', en: 'This is not a key red flag. A small penalty was recorded.' },
    decide: { id: 'Pilih tindakan', en: 'Choose an action' },
    decideHint: { id: 'Timer hanya berjalan di tahap keputusan. Jangan biarkan tekanan waktu menguasai kamu.', en: 'The timer only runs during decision. Do not let time pressure control you.' },
    timer: { id: 'Sisa waktu', en: 'Time left' },
    noBonus: { id: 'Bonus waktu habis, tapi kamu masih bisa memilih dengan tenang.', en: 'Speed bonus is gone, but you can still choose calmly.' },
    safeTitle: { id: 'Jalur Aman', en: 'Safe Path' },
    lessonTitle: { id: 'Pelajaran Singkat', en: 'Micro Lesson' },
    trigger: { id: 'Pemicu psikologis', en: 'Psychological trigger' },
    reflection: { id: 'Refleksi', en: 'Reflection' },
    reward: { id: 'Hasil Investigasi', en: 'Investigation Result' },
    accuracy: { id: 'Akurasi red flag', en: 'Red-flag accuracy' },
    wrongTaps: { id: 'Salah inspeksi', en: 'Wrong inspections' },
    speedBonus: { id: 'Bonus waktu', en: 'Speed bonus' },
    next: { id: 'Kasus berikutnya', en: 'Next case' },
    menu: { id: 'Menu kasus', en: 'Case menu' },
    retry: { id: 'Ulangi kasus', en: 'Retry case' },
    report: { id: 'Ringkasan guru', en: 'Teacher summary' },
    print: { id: 'Cetak', en: 'Print' },
    emptyEvidence: { id: 'Belum ada bukti.', en: 'No evidence yet.' },
    completed: { id: 'Kasus selesai', en: 'Cases completed' },
    lessons: { id: 'Materi tercakup', en: 'Lessons covered' },
    avgAccuracy: { id: 'Rata-rata akurasi', en: 'Average accuracy' },
  };

  function tx(obj) {
    return T(obj);
  }

  function getCase(index = state.currentCase) {
    return GAME_DATA.cases[index];
  }

  function playableCases() {
    return GAME_DATA.cases.filter(c => !c.comingSoon);
  }

  function clearDecisionTimer() {
    if (state.decisionTimer) clearInterval(state.decisionTimer);
    state.decisionTimer = null;
  }

  function resetRuntime() {
    clearDecisionTimer();
    state.currentSlideIndex = 0;
    state.currentChoice = null;
    state.currentSlides = null;
    state.resultRecorded = false;
    state.collectedFlags = [];
    state.inspectedHotspots = [];
    state.wrongInspections = 0;
    state.suspicion = 0;
    state.decisionStartedAt = null;
    state.timerRemaining = 0;
    state.selectedDecision = null;
    state.pendingResult = null;
  }

  function hideInvestigationLayers() {
    [
      'phone-layer', 'investigation-layer', 'decision-layer',
      'safe-consequence', 'lesson-screen', 'reward-screen',
      'teacher-report-screen'
    ].forEach(id => {
      const el = $(id);
      if (el) el.classList.remove('active');
    });
  }

  function startCase(caseIndex) {
    resetRuntime();
    state.currentCase = caseIndex;
    state.phase = 'desktop';
    const c = getCase(caseIndex);

    hideAllOverlays();
    hideInvestigationLayers();
    showLayer('desktop');
    $('case-badge-text').textContent = `${currentLang === 'id' ? 'Kasus' : 'Case'} ${caseIndex + 1}`;
    $('case-badge').classList.add('active');
    const missionDockBtn = $('tb-mission');
    if (missionDockBtn) missionDockBtn.classList.add('has-badge');

    const flash = document.createElement('div');
    flash.id = 'monitor-on';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 700);
    setTimeout(() => showNotification(c.entry.notification), 900);
  }

  function showNotification(data) {
    state.phase = 'notification';
    const iconEl = $('notif-icon');
    iconEl.className = 'notif-icon ' + data.icon;
    iconEl.textContent = '';
    $('notif-app').textContent = data.app;
    $('notif-title').textContent = tx(data.title);
    $('notif-body').textContent = tx(data.body);
    $('notif-time').textContent = tx(data.time);
    $('notification').setAttribute('aria-label', tx(data.title));
    $('notification').classList.add('show');
    playNotifSound();
  }

  function onNotificationClick() {
    if (state.phase !== 'notification') return;
    $('notification').classList.remove('show');
    showPhoneSurface();
  }

  function showPhoneSurface() {
    state.phase = 'surface';
    hideLayer('desktop');
    renderPhoneSurface(getCase());
    showLayer('phone-layer');
    const first = $('start-investigation-btn');
    if (first) setTimeout(() => first.focus(), 120);
  }

  function renderPhoneSurface(c) {
    $('phone-app-title').textContent = c.entry.notification.app;
    $('phone-case-title').textContent = tx(c.entry.notification.title);
    $('phone-case-subtitle').textContent = tx(c.entry.notification.body);
    $('start-investigation-btn').textContent = tx(labels.investigate);
    const body = $('phone-surface-body');
    body.className = 'phone-surface-body ' + c.surface.type;
    body.innerHTML = renderSurfaceHTML(c, false);
  }

  function renderSurfaceHTML(c, includeHotspots) {
    switch (c.surface.type) {
      case 'browser':       return renderBrowserHTML(c, includeHotspots);
      case 'email':         return renderEmailHTML(c, includeHotspots);
      case 'sms':           return renderSmsHTML(c, includeHotspots);
      case 'social_media':  return renderSocialMediaHTML(c, includeHotspots);
      case 'device_monitor':return renderDeviceMonitorHTML(c, includeHotspots);
      default:              return renderChatHTML(c, includeHotspots);
    }
  }

  function hotspotButton(hs, text) {
    if (!hs) return text;
    return `<button class="inspect-hotspot" type="button" onclick="inspectHotspot('${hs.id}')" aria-label="${escapeAttr(tx(hs.label))}">${text}</button>`;
  }

  function renderChatHTML(c, includeHotspots) {
    const profileHs = c.surface.profile.inspectHotspots?.[0];
    const profile = includeHotspots
      ? hotspotButton(profileHs, `<span class="phone-avatar"></span><span><strong>${escapeHTML(c.surface.profile.name)}</strong><em>${escapeHTML(c.surface.profile.username)}</em></span>`)
      : `<div class="chat-profile-static"><span class="phone-avatar"></span><span><strong>${escapeHTML(c.surface.profile.name)}</strong><em>${escapeHTML(c.surface.profile.username)}</em></span></div>`;
    const messages = c.surface.messages.map(m => {
      const cls = m.from === 'you' ? 'out' : (m.from === 'sms' || m.from === 'system' ? 'system' : 'in');
      const hs = m.inspectHotspots?.[0];
      let content = escapeHTML(tx(m.text));
      if (m.attachment) content += `<div class="apk-file"><strong>${escapeHTML(m.attachment.name)}</strong><span>${escapeHTML(m.attachment.size)}</span></div>`;
      const inner = includeHotspots ? hotspotButton(hs, content) : content;
      return `<div class="phone-message ${cls}"><div class="phone-bubble">${inner}<small>${escapeHTML(m.time)}</small></div></div>`;
    }).join('');
    return `<div class="phone-chat-head">${profile}</div><div class="phone-chat-list">${messages}</div>`;
  }

  function renderBrowserHTML(c, includeHotspots) {
    const profileHs = c.surface.profile.inspectHotspots?.[0];
    const address = includeHotspots
      ? hotspotButton(profileHs, escapeHTML(c.surface.profile.username))
      : escapeHTML(c.surface.profile.username);
    const rows = c.surface.messages.map(m => {
      const hs = m.inspectHotspots?.[0];
      const text = escapeHTML(tx(m.text));
      return `<div class="browser-card ${m.from}">${includeHotspots ? hotspotButton(hs, text) : text}</div>`;
    }).join('');
    return `<div class="browser-bar"><span class="broken-lock">!</span><div class="browser-address">${address}</div></div><div class="fake-reward-page">${rows}</div>`;
  }

  function renderEmailHTML(c, includeHotspots) {
    const profileHs = c.surface.profile.inspectHotspots?.[0];
    const senderInner = `<span class="email-sender-avatar"></span><span><strong>${escapeHTML(c.surface.profile.name)}</strong><em>${escapeHTML(c.surface.profile.username)}</em></span>`;
    const sender = includeHotspots
      ? hotspotButton(profileHs, senderInner)
      : `<div class="email-sender-static">${senderInner}</div>`;
    const rows = c.surface.messages.map(m => {
      const hs = m.inspectHotspots?.[0];
      const text = escapeHTML(tx(m.text));
      const inner = includeHotspots ? hotspotButton(hs, text) : text;
      return `<div class="email-row ${escapeHTML(m.from)}">${inner}</div>`;
    }).join('');
    return `<div class="email-header">${sender}</div><div class="email-body-rows">${rows}</div>`;
  }

  function renderSmsHTML(c, includeHotspots) {
    const profileHs = c.surface.profile.inspectHotspots?.[0];
    const senderInner = `<span class="sms-avatar">SMS</span><span><strong>${escapeHTML(c.surface.profile.name)}</strong><em>${escapeHTML(c.surface.profile.username)}</em></span>`;
    const sender = includeHotspots
      ? hotspotButton(profileHs, senderInner)
      : `<div class="sms-sender-static">${senderInner}</div>`;
    const messages = c.surface.messages.map(m => {
      const hs = m.inspectHotspots?.[0];
      let content = escapeHTML(tx(m.text));
      const inner = includeHotspots ? hotspotButton(hs, content) : content;
      return `<div class="phone-message in"><div class="phone-bubble sms-bubble">${inner}<small>${escapeHTML(m.time)}</small></div></div>`;
    }).join('');
    return `<div class="phone-chat-head">${sender}</div><div class="phone-chat-list">${messages}</div>`;
  }

  function renderSocialMediaHTML(c, includeHotspots) {
    const profileHs = c.surface.profile.inspectHotspots?.[0];
    const verifiedBadge = c.surface.profile.verified ? '<span class="sm-verified">✓</span>' : '';
    const profileInner = `<span class="sm-avatar"></span><span><strong>${escapeHTML(c.surface.profile.name)}${verifiedBadge}</strong><em>${escapeHTML(c.surface.profile.username)}</em><small class="sm-joined">${escapeHTML(tx(c.surface.profile.joined))}</small></span>`;
    const profileEl = includeHotspots
      ? hotspotButton(profileHs, profileInner)
      : `<div class="sm-profile-static">${profileInner}</div>`;
    const messages = c.surface.messages.map(m => {
      const hs = m.inspectHotspots?.[0];
      const cls = m.from === 'you' ? 'out' : 'in';
      const content = escapeHTML(tx(m.text));
      const inner = includeHotspots ? hotspotButton(hs, content) : content;
      return `<div class="phone-message ${cls}"><div class="phone-bubble sm-bubble">${inner}<small>${escapeHTML(m.time)}</small></div></div>`;
    }).join('');
    return `<div class="sm-profile-head">${profileEl}</div><div class="phone-chat-list">${messages}</div>`;
  }

  function renderDeviceMonitorHTML(c, includeHotspots) {
    const profileHs = c.surface.profile.inspectHotspots?.[0];
    const headerInner = `<span class="dm-icon">📱</span><span><strong>${escapeHTML(c.surface.profile.name)}</strong><em>${escapeHTML(c.surface.profile.username)}</em></span>`;
    const header = includeHotspots
      ? hotspotButton(profileHs, headerInner)
      : `<div class="dm-header-static">${headerInner}</div>`;
    const rows = c.surface.messages.map(m => {
      const hs = m.inspectHotspots?.[0];
      const content = escapeHTML(tx(m.text));
      const inner = includeHotspots ? hotspotButton(hs, content) : content;
      return `<div class="dm-row"><span class="dm-time">${escapeHTML(m.time)}</span><div class="dm-content">${inner}</div></div>`;
    }).join('');
    return `<div class="dm-header">${header}</div><div class="dm-log">${rows}</div>`;
  }


  function startInvestigation() {
    state.phase = 'investigate';
    hideLayer('phone-layer');
    renderInvestigation();
    showLayer('investigation-layer');
    const first = document.querySelector('#investigation-layer .inspect-hotspot');
    if (first) setTimeout(() => first.focus(), 80);
  }

  function renderInvestigation(feedback) {
    const c = getCase();
    $('investigation-title').textContent = tx(labels.investigate);
    $('investigation-hint').textContent = tx(labels.inspectHint);
    $('evidence-title').textContent = tx(labels.evidence);
    $('suspicion-label').textContent = `${tx(labels.suspicion)} ${Math.round(state.suspicion * 100)}%`;
    $('suspicion-fill').style.width = `${Math.round(state.suspicion * 100)}%`;
    $('investigation-surface').className = 'investigation-surface ' + c.surface.type;
    $('investigation-surface').innerHTML = renderSurfaceHTML(c, true);
    renderEvidence();
    const fb = $('inspect-feedback');
    fb.textContent = feedback || '';
    $('to-decision-btn').textContent = tx(labels.continue);
    $('to-decision-btn').disabled = state.collectedFlags.length === 0;
    $('to-decision-btn').setAttribute('aria-disabled', String(state.collectedFlags.length === 0));
  }

  function allHotspots(c) {
    const profile = c.surface.profile.inspectHotspots || [];
    const messages = c.surface.messages.flatMap(m => m.inspectHotspots || []);
    return profile.concat(messages);
  }

  function inspectHotspot(hotspotId) {
    if (state.phase !== 'investigate') return;
    const c = getCase();
    const hs = allHotspots(c).find(item => item.id === hotspotId);
    if (!hs) return;
    if (state.inspectedHotspots.includes(hotspotId)) {
      renderInvestigation(tx(labels.alreadyChecked));
      return;
    }
    state.inspectedHotspots.push(hotspotId);
    let feedback = tx(hs.why);
    if (hs.flagId) {
      if (!state.collectedFlags.includes(hs.flagId)) state.collectedFlags.push(hs.flagId);
    } else {
      state.wrongInspections += 1;
      feedback = `${tx(hs.why)} ${tx(labels.safeElement)}`;
    }
    state.suspicion = c.redFlags.length ? state.collectedFlags.length / c.redFlags.length : 0;
    renderInvestigation(feedback);
  }

  function renderEvidence() {
    const c = getCase();
    const tray = $('evidence-list');
    if (!state.collectedFlags.length) {
      tray.innerHTML = `<p>${tx(labels.emptyEvidence)}</p>`;
      return;
    }
    tray.innerHTML = state.collectedFlags.map(flagId => {
      const rf = c.redFlags.find(r => r.id === flagId);
      return `<div class="evidence-chip"><strong>${escapeHTML(flagId.replace(/_/g, ' '))}</strong><span>${escapeHTML(tx(rf?.why))}</span></div>`;
    }).join('');
  }

  function goToDecision() {
    if (state.collectedFlags.length === 0) {
      renderInvestigation(tx(labels.needFlag));
      return;
    }
    state.phase = 'decide';
    hideLayer('investigation-layer');
    renderDecision();
    showLayer('decision-layer');
    startDecisionTimer();
    const first = document.querySelector('#decision-options .decision-option');
    if (first) setTimeout(() => first.focus(), 80);
  }

  function renderDecision() {
    const c = getCase();
    $('decision-title').textContent = tx(labels.decide);
    $('decision-hint').textContent = tx(labels.decideHint);
    $('decision-timer-label').textContent = tx(labels.timer);
    state.timerRemaining = c.decision.timerSec;
    $('decision-timer').textContent = `${state.timerRemaining}s`;
    $('decision-timer-note').textContent = '';
    $('decision-options').innerHTML = c.decision.options.map((opt, i) => `
      <button class="decision-option" type="button" onclick="chooseDecision('${opt.id}')">
        <span>${String.fromCharCode(65 + i)}</span>
        <strong>${escapeHTML(tx(opt.label))}</strong>
      </button>
    `).join('');
  }

  function startDecisionTimer() {
    const c = getCase();
    clearDecisionTimer();
    state.decisionStartedAt = Date.now();
    state.timerRemaining = c.decision.timerSec;
    state.decisionTimer = setInterval(() => {
      state.timerRemaining = Math.max(0, state.timerRemaining - 1);
      const timer = $('decision-timer');
      if (timer) timer.textContent = `${state.timerRemaining}s`;
      if (state.timerRemaining <= 0) {
        clearDecisionTimer();
        const note = $('decision-timer-note');
        if (note) note.textContent = tx(labels.noBonus);
      }
    }, 1000);
  }

  function chooseDecision(optionId) {
    if (state.phase !== 'decide') return;
    clearDecisionTimer();
    const c = getCase();
    const option = c.decision.options.find(o => o.id === optionId);
    if (!option) return;
    state.selectedDecision = option;
    const result = buildResult(c, option);
    state.pendingResult = result;
    state.currentChoice = result;
    hideLayer('decision-layer');
    if (option.fatal) {
      startGlitchSequence();
    } else {
      showSafeConsequence(c, option);
    }
  }

  function buildResult(c, option) {
    const flagsTotal = c.redFlags.length;
    const flagsFound = state.collectedFlags.length;
    const redFlagAccuracy = flagsTotal ? Math.round((flagsFound / flagsTotal) * 100) : 0;
    const remaining = Math.max(0, state.timerRemaining || 0);
    const speedBonus = Math.round((remaining / c.decision.timerSec) * 20);
    const multiplier = Number(option.multiplier ?? (option.fatal ? -1 : 1));
    const score = Math.round(100 * (redFlagAccuracy / 100) * multiplier + speedBonus - state.wrongInspections * 10);
    return {
      id: option.id,
      label: option.label,
      risk: option.fatal ? 'fatal' : (multiplier >= 1 ? 'safe' : 'cautious'),
      score,
      achievement: option.fatal ? null : c.badge,
      redFlagAccuracy,
      flagsFound,
      flagsTotal,
      wrongInspections: state.wrongInspections,
      speedBonus,
      lessonId: c.id,
      hackedDetails: c.consequences.fatal?.hackedDetails,
    };
  }

  function showSafeConsequence(c) {
    state.phase = 'safeConsequence';
    $('safe-title').textContent = tx(labels.safeTitle);
    $('safe-text').textContent = tx(c.consequences.safe.text);
    $('safe-continue-btn').textContent = tx(UI.eduLearnBtn).replace(/^.*?\s/, '');
    showLayer('safe-consequence');
    playSuccessSound();
    setTimeout(() => $('safe-continue-btn')?.focus(), 80);
  }

  function showLesson() {
    cleanupHackedFx();
    hideLayer('glitch-layer');
    hideLayer('safe-consequence');
    state.phase = 'lesson';
    const c = getCase();
    $('lesson-title').textContent = tx(labels.lessonTitle);
    $('lesson-body').textContent = tx(c.lesson.id);
    $('lesson-trigger-label').textContent = tx(labels.trigger);
    $('lesson-trigger').textContent = tx(c.lesson.trigger);
    $('lesson-reflection-label').textContent = tx(labels.reflection);
    $('lesson-reflection').textContent = tx(c.reflection);
    $('lesson-continue-btn').textContent = tx(labels.reward);
    showLayer('lesson-screen');
    setTimeout(() => $('lesson-continue-btn')?.focus(), 80);
  }

  function showReward() {
    hideLayer('lesson-screen');
    state.phase = 'reward';
    finalizeResult();
    const result = state.pendingResult;
    const rank = getRank(SaveManager.data.score);
    $('reward-title').textContent = tx(labels.reward);
    $('reward-score').textContent = `${result.score >= 0 ? '+' : ''}${result.score}`;
    $('reward-rank').textContent = `${rank.icon} ${tx(rank.title)}`;
    $('reward-accuracy').textContent = `${tx(labels.accuracy)}: ${result.redFlagAccuracy}% (${result.flagsFound}/${result.flagsTotal})`;
    $('reward-details').innerHTML = `
      <div>${tx(labels.wrongTaps)}: ${result.wrongInspections}</div>
      <div>${tx(labels.speedBonus)}: +${result.speedBonus}</div>
    `;
    $('reward-badge').textContent = result.achievement ? tx(ACHIEVEMENTS.find(a => a.id === result.achievement)?.title) : '-';
    $('reward-retry-btn').textContent = tx(labels.retry);
    $('reward-next-btn').textContent = hasNextCase() ? tx(labels.next) : tx(labels.menu);
    $('reward-report-btn').textContent = tx(labels.report);
    showLayer('reward-screen');
    updateAllUIText();
    setTimeout(() => $('reward-next-btn')?.focus(), 80);
  }

  function finalizeResult() {
    if (state.resultRecorded || !state.pendingResult || state.currentCase < 0) return;
    const c = getCase();
    SaveManager.completeCase(c.id, state.pendingResult);
    state.resultRecorded = true;
    if (state.pendingResult.achievement) {
      const isNew = SaveManager.addAchievement(state.pendingResult.achievement);
      if (isNew) setTimeout(() => showAchievementToast(state.pendingResult.achievement), 350);
    }
    checkDigitalDefender();
  }

  function checkDigitalDefender() {
    const allDone = playableCases().every(c => SaveManager.isCaseCompleted(c.id));
    if (allDone) {
      const isNew = SaveManager.addAchievement('digital_defender');
      if (isNew) setTimeout(() => showAchievementToast('digital_defender'), 900);
    }
  }

  function hasNextCase() {
    return GAME_DATA.cases.slice(state.currentCase + 1).some(c => !c.comingSoon && !SaveManager.isCaseCompleted(c.id));
  }

  function nextCaseOrMenu() {
    hideLayer('reward-screen');
    const nextIndex = GAME_DATA.cases.findIndex((c, i) => i > state.currentCase && !c.comingSoon && !SaveManager.isCaseCompleted(c.id));
    if (nextIndex >= 0) startCase(nextIndex);
    else if (playableCases().every(c => SaveManager.isCaseCompleted(c.id))) showEnding();
    else showCaseSelect();
  }

  function retryCase() {
    hideInvestigationLayers();
    hideLayer('glitch-layer');
    cleanupHackedFx();
    startCase(state.currentCase);
  }

  function showTeacherReport() {
    hideAllOverlays();
    hideInvestigationLayers();
    state.phase = 'teacherReport';
    const completed = playableCases().filter(c => SaveManager.isCaseCompleted(c.id));
    const avg = completed.length
      ? Math.round(completed.reduce((sum, c) => sum + (SaveManager.data.completedCases[c.id]?.redFlagAccuracy || 0), 0) / completed.length)
      : 0;
    $('teacher-report-title').textContent = tx(labels.report);
    $('teacher-report-completed').textContent = `${tx(labels.completed)}: ${completed.length}/${playableCases().length}`;
    $('teacher-report-accuracy').textContent = `${tx(labels.avgAccuracy)}: ${completed.length ? avg + '%' : '-'}`;
    $('teacher-report-lessons-label').textContent = tx(labels.lessons);
    $('teacher-print-btn').textContent = tx(labels.print);
    $('teacher-back-btn').textContent = tx(labels.menu);
    $('teacher-report-list').innerHTML = playableCases().map(c => {
      const rec = SaveManager.data.completedCases[c.id];
      const done = !!rec;
      const when = rec?.completedAt ? new Date(rec.completedAt).toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US') : '-';
      return `<div class="teacher-row">
        <strong>${escapeHTML(tx(c.title))}</strong>
        <span>${done ? `${rec.redFlagAccuracy || 0}% - ${rec.score >= 0 ? '+' : ''}${rec.score} pts` : '-'}</span>
        <span>${escapeHTML(tx(c.lesson.trigger))}</span>
        <span>${escapeHTML(when)}</span>
      </div>`;
    }).join('');
    showLayer('teacher-report-screen');
  }

  function escapeHTML(value) {
    return String(value || '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function escapeAttr(value) {
    return escapeHTML(value).replace(/`/g, '&#96;');
  }

  return {
    startCase,
    showNotification,
    onNotificationClick,
    startInvestigation,
    inspectHotspot,
    goToDecision,
    chooseDecision,
    showLesson,
    showReward,
    retryCase,
    nextCaseOrMenu,
    showTeacherReport,
    checkDigitalDefender,
    finalizeResult,
  };
})();

window.CyberEscapeCaseEngine = CaseEngine;
window.startInvestigation = CaseEngine.startInvestigation;
window.inspectHotspot = CaseEngine.inspectHotspot;
window.goToDecision = CaseEngine.goToDecision;
window.chooseDecision = CaseEngine.chooseDecision;
window.showInvestigationLesson = CaseEngine.showLesson;
window.showInvestigationReward = CaseEngine.showReward;
window.nextCaseOrMenu = CaseEngine.nextCaseOrMenu;
window.showTeacherReport = CaseEngine.showTeacherReport;
