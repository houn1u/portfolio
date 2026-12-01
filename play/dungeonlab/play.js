(() => {
  const canvas = document.querySelector('#game');
  const launch = document.querySelector('#launch');
  const panel = document.querySelector('#loading-panel');
  const progress = document.querySelector('#progress');
  const status = document.querySelector('#game-status');
  const fullscreen = document.querySelector('#fullscreen');
  const config = window.dungeonLabRuntime;

  if (matchMedia('(pointer: coarse) and (hover: none)').matches) {
    document.querySelector('#keyboard-note').hidden = false;
  }
  if (!config) {
    status.textContent = '游戏配置暂不可用，请稍后刷新页面。';
    return;
  }

  const { loaderUrl, ...gameConfig } = config;
  gameConfig.autoSyncPersistentDataPath = true;
  launch.disabled = false;
  launch.addEventListener('click', async () => {
    launch.hidden = true;
    canvas.hidden = false;
    progress.value = 0;
    progress.hidden = false;
    status.textContent = '正在下载游戏…';

    try {
      if (typeof window.createUnityInstance !== 'function') {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = loaderUrl;
          script.onload = resolve;
          script.onerror = (event) => {
            script.remove();
            reject(event);
          };
          document.head.append(script);
        });
      }

      const game = await window.createUnityInstance(canvas, gameConfig, (fraction) => {
        progress.value = fraction;
        status.textContent = fraction < 1 ? `正在下载游戏… ${Math.round(fraction * 100)}%` : '正在启动游戏…';
      });
      panel.hidden = true;
      fullscreen.hidden = !document.fullscreenEnabled;
      fullscreen.addEventListener('click', () => {
        canvas.focus();
        game.SetFullscreen(1);
      });
      canvas.focus();
    } catch (error) {
      console.error(error);
      canvas.hidden = true;
      progress.hidden = true;
      status.textContent = '游戏加载失败，请重试。';
      launch.textContent = '重新加载';
      launch.hidden = false;
    }
  });
})();
