/**
 * DOM chrome for the diorama: loader, seals, camera tabs, film HUD and the
 * sound invitation. Keeps all DOM concerns in one place.
 */
export function createHud({ onMusic, onFilm, onPreset }) {
  const app = document.getElementById('app');
  const loader = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');
  const loaderStatus = document.getElementById('loaderStatus');
  const musicBtn = document.getElementById('musicBtn');
  const musicState = document.getElementById('musicState');
  const filmBtn = document.getElementById('filmBtn');
  const filmState = document.getElementById('filmState');
  const filmHud = document.getElementById('filmHud');
  const filmTitle = document.getElementById('filmTitle');
  const filmCount = document.getElementById('filmCount');
  const filmProgress = document.getElementById('filmProgress');
  const filmNote = document.getElementById('filmNote');
  const audioToast = document.getElementById('audioToast');
  const errorPanel = document.getElementById('errorPanel');
  const errorText = document.getElementById('errorText');
  const notice = document.getElementById('notice');
  const shotButtons = [...document.querySelectorAll('.shots button')];

  let musicStarted = false;
  let loadingFinished = false;
  let filmDisabled = false;
  let toastHidden = false;

  const setToastHidden = (hidden) => {
    toastHidden = hidden;
    audioToast.classList.toggle('is-hidden', hidden);
  };

  audioToast.addEventListener('click', () => {
    onMusic?.(true);
  });
  musicBtn.addEventListener('click', () => {
    onMusic?.(false);
  });
  filmBtn.addEventListener('click', () => {
    if (!filmDisabled) onFilm?.();
  });
  shotButtons.forEach((btn) => {
    btn.addEventListener('click', () => onPreset?.(btn.dataset.preset));
  });

  return {
    setProgress(fraction, label) {
      const p = Math.max(0, Math.min(1, fraction));
      if (loaderFill) loaderFill.style.width = `${(p * 100).toFixed(1)}%`;
      if (label && loaderStatus) loaderStatus.textContent = label;
    },

    completeLoading() {
      if (loadingFinished) return;
      loadingFinished = true;
      this.setProgress(1, '梦已就位');
      loader?.classList.add('is-done');
      app.classList.add('app-ready');
    },

    dismissLoader() {
      loader?.classList.add('is-done');
    },

    markInteracted() {
      app.classList.add('has-interacted');
    },

    setMusicState(mode) {
      // mode: 'idle' | 'starting' | 'on' | 'off' | 'error'
      if (mode === 'on') musicStarted = true;
      const on = mode === 'on';
      const busy = mode === 'starting';
      musicBtn.classList.toggle('is-on', on);
      musicBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      musicBtn.disabled = busy;
      if (mode === 'on') {
        musicState.textContent = '奏乐中';
        setToastHidden(true);
      } else if (mode === 'starting') {
        musicState.textContent = '启乐…';
      } else if (mode === 'off') {
        musicState.textContent = musicStarted ? '已歇' : '未启';
      } else if (mode === 'error') {
        musicState.textContent = '乐未起';
        if (loadingFinished) setToastHidden(false);
      } else {
        musicState.textContent = '未启';
      }
      musicBtn.setAttribute('aria-label', `御乐：${musicState.textContent}`);
    },

    setFilmState(state, payload = {}) {
      if (state === 'loading') {
        filmDisabled = true;
        filmBtn.disabled = true;
        filmBtn.classList.add('is-on');
        filmBtn.setAttribute('aria-pressed', 'true');
        filmState.textContent = '装配中';
        document.body.classList.add('film-mode');
        filmHud.hidden = false;
        filmTitle.textContent = payload.title || '装配光线…';
        filmCount.textContent = '';
        filmProgress.style.width = '4%';
        filmNote.textContent = payload.note || '正在把整座宫殿交给光线，请稍候';
      } else if (state === 'active') {
        filmDisabled = false;
        filmBtn.disabled = false;
        filmBtn.classList.add('is-on');
        filmBtn.setAttribute('aria-pressed', 'true');
        filmState.textContent = '出片';
        filmBtn.setAttribute('aria-label', '胶片：出片');
        filmTitle.textContent = '胶片显影中';
        filmProgress.style.width = '10%';
        filmNote.textContent = '光正在慢慢写完这一帧 · Esc 或「出片」返回';
      } else if (state === 'error') {
        filmDisabled = false;
        filmBtn.disabled = false;
        filmBtn.classList.remove('is-on');
        filmBtn.setAttribute('aria-pressed', 'false');
        filmState.textContent = '路径追踪';
        filmBtn.setAttribute('aria-label', '胶片：路径追踪');
        document.body.classList.remove('film-mode');
        filmHud.hidden = true;
        if (payload.message) this.showNotice(payload.message);
      } else {
        filmDisabled = false;
        filmBtn.disabled = false;
        filmBtn.classList.remove('is-on');
        filmBtn.setAttribute('aria-pressed', 'false');
        filmState.textContent = '路径追踪';
        filmBtn.setAttribute('aria-label', '胶片：路径追踪');
        document.body.classList.remove('film-mode');
        filmHud.hidden = true;
      }
    },

    updateFilm(samples, progress) {
      filmCount.textContent = `${Math.floor(samples)} 样本`;
      filmProgress.style.width = `${Math.min(100, Math.max(0, progress * 100)).toFixed(1)}%`;
    },

    setActivePreset(name) {
      shotButtons.forEach((btn) => {
        if (name && btn.dataset.preset === name) btn.setAttribute('aria-current', 'true');
        else btn.removeAttribute('aria-current');
      });
    },

    showNotice(message, timeout = 4200) {
      if (!notice) return;
      notice.textContent = message;
      notice.hidden = false;
      // Force a restyle so repeat notices animate again.
      notice.classList.remove('is-visible');
      void notice.offsetWidth;
      notice.classList.add('is-visible');
      clearTimeout(this._noticeTimer);
      this._noticeTimer = setTimeout(() => {
        notice.classList.remove('is-visible');
        setTimeout(() => {
          notice.hidden = true;
        }, 400);
      }, timeout);
    },

    showMessage(message) {
      this.showNotice(message);
    },

    showError(message) {
      errorText.textContent = message;
      errorPanel.hidden = false;
      loader?.classList.add('is-done');
      document.body.classList.add('has-error');
    },

    get toastHidden() {
      return toastHidden;
    },
    musicBtn,
    filmBtn,
    app,
  };
}
