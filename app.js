(() => {
  const REPO = 'fy-xiaofeng/jiexing-official';
  const FALLBACK_URL = `https://github.com/${REPO}/releases/latest`;

  // 1. 自动从 GitHub Releases 读取最新安装包（上传 .exe/.zip 后官网自动更新版本号与直链）
  async function loadLatestRelease() {
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) return;
      const release = await res.json();
      const tag = release.tag_name || release.name;
      if (!tag) return;

      const assets = Array.isArray(release.assets) ? release.assets : [];
      const installer =
        assets.find((a) => /\.exe$/i.test(a.name)) ||
        assets.find((a) => /\.msi$/i.test(a.name)) ||
        assets.find((a) => /\.zip$/i.test(a.name));

      const downloadUrl = installer?.browser_download_url || release.html_url || FALLBACK_URL;
      document.querySelectorAll('.js-download-link').forEach((el) => {
        el.setAttribute('href', downloadUrl);
      });

      const badge = document.getElementById('release-badge');
      if (badge) badge.textContent = `最新版本 ${tag} · Windows 10 / 11`;

      const heroBtn = document.getElementById('hero-download-label');
      if (heroBtn) heroBtn.textContent = `下载界行 ${tag} (Windows)`;

      const ctaBtn = document.getElementById('cta-download-label');
      if (ctaBtn) ctaBtn.textContent = `下载界行 ${tag}`;

      if (installer) {
        const sizeMb = (installer.size / (1024 * 1024)).toFixed(1);
        const date = release.published_at ? release.published_at.slice(0, 10) : '';
        const meta = document.getElementById('release-meta');
        if (meta) {
          meta.textContent = `${installer.name} · ${sizeMb} MB${date ? ` · 发布于 ${date}` : ''} · Windows 10 / 11 (x64)`;
        }
        const ctaInfo = document.getElementById('cta-release-info');
        if (ctaInfo) {
          ctaInfo.textContent = `当前最新正式版 ${tag}（${sizeMb} MB），下载安装后搭配 Chrome 扩展即可立即体验。`;
        }
      }
    } catch {
      // 网络受限或尚未发布首个 Release 时静默保持默认下载页链接
    }
  }

  // 2. 画中画双模式交互切换
  const PIP_MODES = {
    desktop: {
      badge: '推荐 · 零配置即开即用',
      title: '免登录 Win32 隐藏桌面',
      desc: '无需重新登录 Windows 账户，也无需开启远程桌面服务。界行在后台开辟一块独立虚拟桌面并隔离运行目标软件与浏览器，通过零 GC 帧捕获在悬浮小窗中流畅预览，主桌面鼠标完全自由。',
      points: [
        '支持 Windows 10 / 11 家庭版、专业版全系系统',
        '秒级启动，支持一键暂停与快速中止',
        '自动隔离 Chrome 独立环境并加载界行·web 扩展',
      ],
    },
    session: {
      badge: '进阶 · 物理级硬件隔离',
      title: 'Windows 原生独立子会话（Child Session）',
      desc: '基于 Windows 专业版/企业版原生子会话机制，拥有完全独立的硬件级键鼠输入队列与窗口焦点，适合对前台焦点极其敏感或需要真实硬件输入的大型桌面软件。',
      points: [
        '与主桌面完全独立的硬件输入与剪贴板上下文',
        '支持无边框小窗实时监看，随时点击接管人工干预',
        '可按单次运行在工作台下拉菜单或 MCP 参数中自由切换',
      ],
    },
  };

  function setupPipTabs() {
    const tabs = document.querySelectorAll('.mode-tab');
    const badge = document.getElementById('pip-mode-badge');
    const title = document.getElementById('pip-mode-title');
    const desc = document.getElementById('pip-mode-desc');
    const points = document.getElementById('pip-mode-points');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const mode = tab.getAttribute('data-mode');
        const info = PIP_MODES[mode];
        if (!info) return;

        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });

        if (badge) badge.textContent = info.badge;
        if (title) title.textContent = info.title;
        if (desc) desc.textContent = info.desc;
        if (points) {
          points.innerHTML = info.points.map((item) => `<li>${item}</li>`).join('');
        }
      });
    });
  }

  // 3. 代码块一键复制
  function setupCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        let text = btn.getAttribute('data-copy') || '';
        const targetId = btn.getAttribute('data-copy-target');
        if (!text && targetId) {
          text = document.getElementById(targetId)?.textContent || '';
        }
        if (!text) return;

        try {
          await navigator.clipboard.writeText(text.trim());
          const old = btn.textContent;
          btn.textContent = '已复制 ✓';
          setTimeout(() => {
            btn.textContent = old;
          }, 1800);
        } catch {
          btn.textContent = '请手动复制';
        }
      });
    });
  }

  loadLatestRelease();
  setupPipTabs();
  setupCopyButtons();
})();
