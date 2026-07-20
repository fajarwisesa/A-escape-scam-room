/* =============================================================
   Cyber Escape Main
   Application entry point and global keyboard listeners.
   ============================================================= */

document.addEventListener('DOMContentLoaded', () => {
  window.CyberEscapeGame.init();

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.id === 'vn-dialog') {
      e.preventDefault();
      advanceDialog();
    }
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.id === 'notification') {
      e.preventDefault();
      onNotificationClick();
    }
    if (e.key === 'Escape' && $('confirm-modal').classList.contains('active')) {
      closeConfirmModal();
    }
    if (state.phase === 'decide' && /^[1-4]$/.test(e.key)) {
      const btn = document.querySelectorAll('#decision-options .decision-option')[Number(e.key) - 1];
      if (btn) {
        e.preventDefault();
        btn.click();
      }
    }
    if (e.key === 'Escape' && $('teacher-report-screen')?.classList.contains('active')) {
      e.preventDefault();
      showCaseSelect();
    }
  });

  console.log('🛡️ Cyber Escape: Perangkap Digital');
  console.log('   Game Edukasi Keamanan Digital');
});

window.CyberEscapeMain = {
  init: () => window.CyberEscapeGame.init(),
};
