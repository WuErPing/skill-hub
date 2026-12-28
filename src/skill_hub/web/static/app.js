const __INITIAL_DATA__ = window.__INITIAL_DATA__ || null;

            const i18n = {
              zh: {
                refresh: '刷新',
                addRepo: '仓库管理',
                updatesAvailable: '检测到更新可用',
                sync: '刷新',
                syncingRepos: '正在同步所有仓库...',
                repoUrlPlaceholder: 'https://github.com/owner/repo 或 ~/local/path',
                branchPlaceholder: 'main',
                add: '添加',
                cancel: '取消',
                noRepos: '暂无仓库',
                addRepoBtn: '添加仓库',
                firstRepoHint: '添加第一个仓库，开始管理你的 skills',
                remoteRepos: '远端仓库',
                localRepos: '本地仓库',
                noSkills: '暂无 skills。请先添加仓库。',
                noSkillsInRepo: '此仓库中暂无 skills。',
                deleteRepo: '删除仓库',
                installed: '已安装',
                notInstalled: '未安装',
                outdated: '不一致',
                partial: '部分已安装（有目录与源不同）',
                claude: 'claude',
                agents: 'agents',
                remoteUpdateAvailable: '有远端更新可用，点击同步',
                localPath: '本地路径',
                syncedWithRemote: '已与远端同步',
                clickToUpdate: '与源不同，点击更新',
                clickToInstall: '点击安装',
                installedLatest: '已安装 (最新)',
                notInstalledTitle: '未安装',
                uninstall: '卸载',
                install: '安装',
                useSymlink: '使用软链接',
                description: '描述',
                license: '协议',
                compatibility: '兼容性',
                noMetadata: '无元数据',
                installFailed: '安装失败',
                uninstallFailed: '卸载失败',
                deleteFailed: '删除失败',
                loadFailed: '加载失败',
                installDirs: '安装目录',
                addDir: '添加',
                dirExists: '目录已存在',
                dirAdded: '目录添加成功',
                dirRemoved: '目录已删除',
                cannotRemoveDefault: '不能删除默认目录',
                dirNotFound: '目录未找到',
                confirmSyncRepo: (name) => `同步 ${name} 到最新版本？`,
                confirmUpdateTo: (name, target) => `从源更新 ${name} 到 ${target}？`,
                confirmInstallTo: (name, target) => `安装 ${name} 到 ${target}？`,
                confirmDeleteRepo: (name) => `确定要删除仓库 ${name} 吗？`,
                syncComplete: '同步完成',
                syncFailed: '同步失败',
                repoSyncComplete: (name) => `${name} 同步完成`,
                repoAdded: '仓库添加成功',
                addFailed: '添加失败',
                version: '版本',
                updateAvailable: '发现新版本',
                updateNow: '立即更新',
                skipUpdate: '跳过此版本',
                updateCommand: '在终端运行：pip install --upgrade skill-hub',
                scanInterval: '仓库扫描间隔',
                settings: '设置',
                minutes: '分钟',
                save: '保存',
                settingsSaved: '设置已保存',
                invalidInterval: '请输入有效的分钟数（至少 1 分钟）',
                saveFailed: '保存失败',
                notCloned: '尚未克隆，点击下载',
                generateSummary: '生成摘要',
                repoIntro: '仓库介绍',
                repoAuthors: '作者信息',
                noSummary: '暂无介绍，点击生成',
                generatedAt: '生成时间',
                purpose: '目的',
                features: '核心功能',
                value: '价值',
                targetUsers: '目标用户',
                techStack: '技术栈',
                viewReadme: '查看 README',
                regenerate: '重新生成',
                copyPrompt: '复制 Prompt',
                promptCopied: '已复制到剪贴板',
                submitInstructions: '在 agent 中执行后，运行：',
                generating: '生成中...',
                diagnose: '诊断',
                diagnosisTitle: '诊断结果',
                runningDiagnosis: '正在运行诊断...',
                checkingRepoStatus: '正在检查仓库状态...',
                diagnosisFailed: '诊断失败',
                skills: '技能:',
                cloningRepo: '正在克隆仓库...',
                retry: '重试',
                taskSuccess: '加载完成',
                taskFailed: '加载失败',
                installAll: '全部安装',
                uninstallAll: '全部卸载',
                confirmInstallAll: (name) => `安装仓库 ${name} 中的全部 skills？`,
                confirmUninstallAll: (name) => `卸载仓库 ${name} 中的全部 skills？`,
                installAllFailed: '全量安装失败',
                uninstallAllFailed: '全量卸载失败',
                allSkills: '全部 Skills',
                filterAll: '全部',
                filterInstalled: '已安装',
                filterNotInstalled: '未安装',
                filterOutdated: '需更新',
                searchPlaceholder: '搜索 skill...',
                skillCount: (n) => `共 ${n} 个`,
              },
              en: {
                refresh: 'Refresh',
                addRepo: 'Manage Repos',
                updatesAvailable: 'Updates available',
                sync: 'Sync',
                syncingRepos: 'Syncing all repositories...',
                repoUrlPlaceholder: 'https://github.com/owner/repo or ~/local/path',
                branchPlaceholder: 'main',
                add: 'Add',
                cancel: 'Cancel',
                noRepos: 'No repos yet',
                addRepoBtn: 'Add Repo',
                firstRepoHint: 'Add your first repo to start managing skills',
                remoteRepos: 'Remote Repos',
                localRepos: 'Local Repos',
                noSkills: 'No skills yet. Add a repo first.',
                noSkillsInRepo: 'No skills in this repo.',
                deleteRepo: 'Delete Repo',
                installed: 'Installed',
                notInstalled: 'Not installed',
                outdated: 'Outdated',
                partial: 'Partially installed (differs from source)',
                installDirs: 'Install Directories',
                addDir: 'Add',
                dirExists: 'Directory already exists',
                dirAdded: 'Directory added',
                dirRemoved: 'Directory removed',
                cannotRemoveDefault: 'Cannot remove default directory',
                dirNotFound: 'Directory not found',
                claude: 'claude',
                agents: 'agents',
                remoteUpdateAvailable: 'Remote update available, click to sync',
                localPath: 'Local path',
                syncedWithRemote: 'Synced with remote',
                clickToUpdate: 'Differs from source, click to update',
                clickToInstall: 'Click to install',
                installedLatest: 'Installed (latest)',
                notInstalledTitle: 'Not installed',
                uninstall: 'Uninstall',
                install: 'Install',
                useSymlink: 'Use symlinks',
                description: 'Description',
                license: 'License',
                compatibility: 'Compatibility',
                noMetadata: 'No metadata',
                installFailed: 'Install failed',
                uninstallFailed: 'Uninstall failed',
                deleteFailed: 'Delete failed',
                loadFailed: 'Load failed',
                confirmSyncRepo: (name) => `Sync ${name} to latest?`,
                confirmUpdateTo: (name, target) => `Update ${name} to ${target}?`,
                confirmInstallTo: (name, target) => `Install ${name} to ${target}?`,
                confirmDeleteRepo: (name) => `Delete repo ${name}?`,
                syncComplete: 'Sync complete',
                syncFailed: 'Sync failed',
                repoSyncComplete: (name) => `${name} synced`,
                repoAdded: 'Repo added',
                addFailed: 'Add failed',
                version: 'Version',
                updateAvailable: 'Update available',
                updateNow: 'Update now',
                skipUpdate: 'Skip this version',
                updateCommand: 'Run in terminal: pip install --upgrade skill-hub',
                scanInterval: 'Repo scan interval',
                settings: 'Settings',
                minutes: 'minutes',
                save: 'Save',
                settingsSaved: 'Settings saved',
                invalidInterval: 'Please enter a valid number (at least 1 minute)',
                saveFailed: 'Save failed',
                notCloned: 'Not cloned, click to download',
                generateSummary: 'Generate Summary',
                repoIntro: 'Repository Introduction',
                repoAuthors: 'Authors',
                noSummary: 'No summary yet. Click to generate.',
                generatedAt: 'Generated at',
                purpose: 'Purpose',
                features: 'Features',
                value: 'Value',
                targetUsers: 'Target Users',
                techStack: 'Tech Stack',
                viewReadme: 'View README',
                regenerate: 'Regenerate',
                copyPrompt: 'Copy Prompt',
                promptCopied: 'Copied to clipboard',
                submitInstructions: 'After running in agent, execute:',
                generating: 'Generating...',
                diagnose: 'Diagnose',
                diagnosisTitle: 'Diagnosis Results',
                runningDiagnosis: 'Running diagnostics...',
                checkingRepoStatus: 'Checking repo status...',
                diagnosisFailed: 'Diagnosis Failed',
                skills: 'Skills:',
                cloningRepo: 'Cloning repository...',
                retry: 'Retry',
                taskSuccess: 'Load complete',
                taskFailed: 'Load failed',
                installAll: 'Install All',
                uninstallAll: 'Uninstall All',
                confirmInstallAll: (name) => `Install all skills from repo ${name}?`,
                confirmUninstallAll: (name) => `Uninstall all skills from repo ${name}?`,
                installAllFailed: 'Bulk install failed',
                uninstallAllFailed: 'Bulk uninstall failed',
                allSkills: 'All Skills',
                filterAll: 'All',
                filterInstalled: 'Installed',
                filterNotInstalled: 'Not Installed',
                filterOutdated: 'Outdated',
                searchPlaceholder: 'Search skills...',
                skillCount: (n) => `${n} total`,
              }
            };

            const lang = navigator.language.startsWith('zh') ? 'zh' : 'en';
            document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

            const t = (key, ...args) => {
              const val = (i18n[lang] && i18n[lang][key]) || key;
              if (typeof val === 'function') return val(...args);
              return val;
            };

            // Custom confirm modal
            let _confirmResolve = null;
            function showConfirm(message, title) {
              return new Promise((resolve) => {
                _confirmResolve = resolve;
                const modal = document.getElementById('confirm-modal');
                const titleEl = document.getElementById('confirm-modal-title');
                const msgEl = document.getElementById('confirm-modal-message');
                const okBtn = document.getElementById('confirm-modal-ok');
                const cancelBtn = document.getElementById('confirm-modal-cancel');
                const okText = document.getElementById('confirm-modal-ok-text');
                const cancelText = document.getElementById('confirm-modal-cancel-text');

                titleEl.textContent = title || (lang === 'zh' ? '确认' : 'Confirm');
                msgEl.textContent = message;
                okText.textContent = lang === 'zh' ? '确定' : 'OK';
                cancelText.textContent = lang === 'zh' ? '取消' : 'Cancel';

                modal.classList.remove('hidden');
                requestAnimationFrame(() => modal.classList.add('show'));

                const prevFocus = document.activeElement;
                okBtn.focus();

                const cleanup = () => {
                  modal.classList.remove('show');
                  setTimeout(() => modal.classList.add('hidden'), 200);
                  if (prevFocus && prevFocus.focus) prevFocus.focus();
                  okBtn.removeEventListener('click', onOk);
                  cancelBtn.removeEventListener('click', onCancel);
                  modal.removeEventListener('click', onOverlay);
                  document.removeEventListener('keydown', onKey);
                };

                const onOk = () => { cleanup(); resolve(true); };
                const onCancel = () => { cleanup(); resolve(false); };
                const onOverlay = (e) => { if (e.target === modal) { cleanup(); resolve(false); } };
                // Escape is handled by the unified keydown listener at the bottom
                // of this file, which respects modal priority.
                const onKey = (e) => {
                  if (e.key === 'Enter') { e.preventDefault(); onOk(); }
                };

                okBtn.addEventListener('click', onOk);
                cancelBtn.addEventListener('click', onCancel);
                modal.addEventListener('click', onOverlay);
                document.addEventListener('keydown', onKey);
              });
            }

            // Custom alert modal
            let _alertResolve = null;
            function showAlert(message, title) {
              return new Promise((resolve) => {
                _alertResolve = resolve;
                const modal = document.getElementById('alert-modal');
                const titleEl = document.getElementById('alert-modal-title');
                const msgEl = document.getElementById('alert-modal-message');
                const okBtn = document.getElementById('alert-modal-ok');
                const okText = document.getElementById('alert-modal-ok-text');

                titleEl.textContent = title || (lang === 'zh' ? '提示' : 'Alert');
                msgEl.textContent = message;
                okText.textContent = lang === 'zh' ? '确定' : 'OK';

                modal.classList.remove('hidden');
                requestAnimationFrame(() => modal.classList.add('show'));

                const prevFocus = document.activeElement;
                okBtn.focus();

                const cleanup = () => {
                  modal.classList.remove('show');
                  setTimeout(() => modal.classList.add('hidden'), 200);
                  if (prevFocus && prevFocus.focus) prevFocus.focus();
                  okBtn.removeEventListener('click', onOk);
                  modal.removeEventListener('click', onOverlay);
                  document.removeEventListener('keydown', onKey);
                };

                const onOk = () => { cleanup(); resolve(); };
                const onOverlay = (e) => { if (e.target === modal) { cleanup(); resolve(); } };
                const onKey = (e) => {
                  if (e.key === 'Enter') { e.preventDefault(); onOk(); }
                };

                okBtn.addEventListener('click', onOk);
                modal.addEventListener('click', onOverlay);
                document.addEventListener('keydown', onKey);
              });
            }

            // Bind static button labels
            document.getElementById('btn-refresh').textContent = t('refresh');
            document.getElementById('btn-add-repo').textContent = t('addRepo');
            document.getElementById('btn-show-add-repo').textContent = t('addRepoBtn');
            document.getElementById('btn-diagnose').textContent = '🔍 ' + t('diagnose');
            document.getElementById('update-banner-text').textContent = t('updatesAvailable');
            document.getElementById('btn-sync').textContent = t('sync');
            document.getElementById('repo-url').placeholder = t('repoUrlPlaceholder');
            document.getElementById('repo-branch').placeholder = t('branchPlaceholder');
            document.getElementById('btn-add').textContent = t('add');
            document.getElementById('btn-cancel').textContent = t('cancel');
            document.getElementById('btn-install-dirs').textContent = t('installDirs');
            document.getElementById('symlink-label').textContent = t('useSymlink');
            document.getElementById('repo-list-header').textContent = lang === 'zh' ? '已添加仓库' : 'Added Repos';

            let selectedRepo = null;
            let allSkills = [];
            let repoMeta = {};
            let installDirs = [];
            let _currentTaskId = null;
            let _taskUrl = '';
            let _taskBranch = 'main';
            let _pollTimer = null;
            let allSkillsFilter = 'all';
            let allSkillsSearch = '';

            function showToast(msg, type = 'success') {
              const container = document.getElementById('toast-container');
              if (!container) return;
              const el = document.createElement('div');
              el.className = 'toast-item ' + (type === 'success' ? 'toast-success' : 'toast-error');
              el.textContent = msg;
              el.setAttribute('role', type === 'success' ? 'status' : 'alert');
              container.appendChild(el);
              // Keep at most 3 toasts visible.
              while (container.children.length > 3) container.firstChild.remove();
              requestAnimationFrame(() => el.classList.add('show'));
              setTimeout(() => {
                el.classList.remove('show');
                setTimeout(() => el.remove(), 250);
              }, 3200);
            }

            async function checkUpdateStatus() {
              try {
                const resp = await fetch('/api/update-status');
                const data = await resp.json();
                if (data.hasUpdates) {
                  document.getElementById('update-banner').classList.remove('hidden');
                }
              } catch (e) { console.warn(e); }
            }

            async function checkAppVersion() {
              try {
                const resp = await fetch('/api/version');
                const data = await resp.json();
                const textEl = document.getElementById('version-text');
                const dotEl = document.getElementById('version-dot');
                const titleEl = document.getElementById('version-menu-title');
                const updateBtn = document.getElementById('btn-version-update');
                const skipBtn = document.getElementById('btn-version-skip');
                textEl.textContent = 'v' + data.current;
                if (data.hasUpdate) {
                  dotEl.classList.remove('hidden');
                  window._latestVersion = data.latest;
                  titleEl.textContent = t('updateAvailable') + ': v' + data.latest;
                  updateBtn.textContent = t('updateNow');
                  skipBtn.textContent = t('skipUpdate');
                } else {
                  titleEl.textContent = t('version') + ' v' + data.current;
                  updateBtn.style.display = 'none';
                  skipBtn.style.display = 'none';
                }
              } catch (e) { console.warn(e); }
            }

            async function loadSettings() {
              try {
                const resp = await fetch('/api/settings');
                const data = await resp.json();
                document.getElementById('scan-interval').value = data.scanIntervalMinutes || 30;
              } catch (e) { console.warn(e); }
            }

            function toggleSettingsPanel() {
              const panel = document.getElementById('settings-panel');
              const isHidden = panel.classList.contains('hidden');

              if (isHidden) {
                // Close other panels if open
                document.getElementById('diagnosis-panel').classList.add('hidden');
                document.getElementById('install-dirs-panel').classList.add('hidden');
                panel.classList.remove('hidden');
              } else {
                panel.classList.add('hidden');
              }
            }

            function toggleInstallDirsPanel() {
              const panel = document.getElementById('install-dirs-panel');
              const isHidden = panel.classList.contains('hidden');

              if (isHidden) {
                // Close other panels if open
                document.getElementById('diagnosis-panel').classList.add('hidden');
                document.getElementById('settings-panel').classList.add('hidden');
                document.getElementById('add-repo-form').classList.add('hidden');
                panel.classList.remove('hidden');
                renderInstallDirsPanel();
              } else {
                panel.classList.add('hidden');
              }
            }

            async function saveSettings() {
              const interval = parseInt(document.getElementById('scan-interval').value, 10);
              if (isNaN(interval) || interval < 1) {
                showToast(t('invalidInterval'), 'error');
                return;
              }
              try {
                const resp = await fetch('/api/settings', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ scanIntervalMinutes: interval }),
                });
                if (resp.ok) {
                  showToast(t('settingsSaved'));
                  toggleSettingsPanel();
                } else {
                  const data = await resp.json();
                  showToast(data.error || t('saveFailed'), 'error');
                }
              } catch (e) {
                showToast(t('saveFailed'), 'error');
              }
            }

            // Install directory management
            async function loadInstallDirs() {
              try {
                const resp = await fetch('/api/install-dirs');
                if (!resp.ok) return;
                installDirs = await resp.json();
                renderInstallDirs();
              } catch (e) { console.warn(e); }
            }

            function renderInstallDirs() {
              const container = document.getElementById('install-dirs-list');
              if (!container) return;

              let html = '';
              for (const dir of installDirs) {
                const isDefault = dir.isDefault;
                const deleteBtn = isDefault
                  ? `<span class="text-gray-300 text-xs">${lang === 'zh' ? '默认' : 'default'}</span>`
                  : `<button onclick="removeInstallDir('${escAttr(dir.label)}')" class="text-red-500 hover:text-red-700 text-xs cursor-pointer bg-transparent border-0">✕</button>`;

                html += `<div class="flex items-center justify-between px-2 py-1.5 bg-gray-50 rounded text-xs">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">${escHtml(dir.abbreviation)}</span>
                    <span class="truncate text-gray-700" title="${escAttr(dir.path)}">${escHtml(dir.path)}</span>
                  </div>
                  ${deleteBtn}
                </div>`;
              }
              container.innerHTML = html;
            }

            function renderInstallDirsPanel() {
              const container = document.getElementById('install-dirs-list-panel');
              if (!container) return;

              let html = '';
              for (const dir of installDirs) {
                const isDefault = dir.isDefault;
                const deleteBtn = isDefault
                  ? `<span class="text-gray-300 text-xs">${lang === 'zh' ? '默认' : 'default'}</span>`
                  : `<button onclick="removeInstallDir('${escAttr(dir.label)}')" class="text-red-500 hover:text-red-700 text-xs cursor-pointer bg-transparent border-0">✕</button>`;

                html += `<div class="flex items-center justify-between px-2 py-1.5 bg-gray-50 rounded text-xs">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">${escHtml(dir.abbreviation)}</span>
                    <span class="truncate text-gray-700" title="${escAttr(dir.path)}">${escHtml(dir.path)}</span>
                  </div>
                  ${deleteBtn}
                </div>`;
              }
              container.innerHTML = html;
            }

            async function addInstallDirFromPanel() {
              const input = document.getElementById('new-install-dir-panel');
              const path = input.value.trim();
              const errorEl = document.getElementById('install-dir-error-panel');

              if (!path) return;

              try {
                const resp = await fetch('/api/install-dirs', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ path }),
                });
                const data = await resp.json();
                if (resp.ok) {
                  input.value = '';
                  errorEl.classList.add('hidden');
                  showToast(t('dirAdded'));
                  await loadInstallDirs();
                  await loadSkills();
                } else {
                  errorEl.textContent = data.error || t('addFailed');
                  errorEl.classList.remove('hidden');
                }
              } catch (e) {
                errorEl.textContent = t('addFailed');
                errorEl.classList.remove('hidden');
              }
            }

            async function addInstallDir() {
              const input = document.getElementById('new-install-dir');
              const path = input.value.trim();
              const errorEl = document.getElementById('install-dir-error');

              if (!path) return;

              try {
                const resp = await fetch('/api/install-dirs', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ path }),
                });
                const data = await resp.json();
                if (resp.ok) {
                  input.value = '';
                  errorEl.classList.add('hidden');
                  showToast(t('dirAdded'));
                  await loadInstallDirs();
                  await loadSkills();
                } else {
                  errorEl.textContent = data.error || t('addFailed');
                  errorEl.classList.remove('hidden');
                }
              } catch (e) {
                errorEl.textContent = t('addFailed');
                errorEl.classList.remove('hidden');
              }
            }

            async function removeInstallDir(label) {
              try {
                const resp = await fetch(`/api/install-dirs/${encodeURIComponent(label)}`, {
                  method: 'DELETE',
                });
                const data = await resp.json();
                if (resp.ok) {
                  showToast(t('dirRemoved'));
                  await loadInstallDirs();
                  await loadSkills();
                } else {
                  showToast(data.error || t('deleteFailed'), 'error');
                }
              } catch (e) {
                showToast(t('deleteFailed'), 'error');
              }
            }

            function toggleVersionMenu() {
              document.getElementById('version-menu').classList.toggle('hidden');
            }

            function doAppUpdate() {
              toggleVersionMenu();
              showToast(t('updateCommand'), 'success');
            }

            async function doSkipVersion() {
              const latest = window._latestVersion;
              if (!latest) {
                toggleVersionMenu();
                return;
              }
              const resp = await fetch('/api/version/skip', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ version: latest }),
              });
              if (resp.ok) {
                document.getElementById('version-dot').classList.add('hidden');
                showToast(t('skipUpdate') + ' v' + latest);
              }
              toggleVersionMenu();
            }

            async function syncAndReload() {
              try {
                const resp = await fetch('/api/repos/sync/async', { method: 'POST' });
                if (!resp.ok) {
                  showToast(t('syncFailed') || 'Sync failed', 'error');
                  return;
                }
                const data = await resp.json();
                _currentTaskId = data.taskId;
                _taskUrl = data.url;
                _taskBranch = data.branch;
                showTaskPanel(data.url, t('syncingRepos'));
                document.getElementById('update-banner').classList.add('hidden');
                pollTask();
              } catch (e) {
                showToast(e.message, 'error');
              }
            }

            async function syncOneRepo(repoName) {
              const info = repoMeta[repoName] || {};
              if (info.isCloned && !info.hasRemoteUpdates) return;
              if (!await showConfirm(t('confirmSyncRepo', repoName))) return;
              await syncAndReload();
            }

            function resetAddRepoPanel() {
                document.getElementById('add-repo-inputs').classList.add('hidden');
                document.getElementById('add-repo-prompt').classList.remove('hidden');
            }

            function showAddRepoForm() {
                document.getElementById('add-repo-prompt').classList.add('hidden');
                document.getElementById('add-repo-inputs').classList.remove('hidden');
                const urlInput = document.getElementById('repo-url');
                urlInput.focus();
                onRepoUrlInput();
            }

            function cancelAddRepo() {
                document.getElementById('repo-url').value = '';
                onRepoUrlInput();
                resetAddRepoPanel();
            }

            function toggleAddRepo() {
              const panel = document.getElementById('add-repo-form');
              const btn = document.getElementById('btn-add-repo');
              const isHidden = panel.classList.contains('hidden');

              if (isHidden) {
                // Close other panels if open
                document.getElementById('install-dirs-panel').classList.add('hidden');
                panel.classList.remove('hidden');
                btn.classList.add('btn-header-active');
                resetAddRepoPanel();
                renderRepoList();
              } else {
                panel.classList.add('hidden');
                btn.classList.remove('btn-header-active');
              }
            }

            function renderRepoList() {
              const container = document.getElementById('repo-list');
              if (!container) return;

              const remote = [];
              const local = [];
              for (const [name, meta] of Object.entries(repoMeta)) {
                (meta.isLocal ? local : remote).push(name);
              }

              if (remote.length === 0 && local.length === 0) {
                container.innerHTML = `<div class="flex flex-col items-center gap-2 py-6 text-center text-gray-500 text-xs">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <line x1="12" y1="11" x2="12" y2="17"/>
                    <line x1="9" y1="14" x2="15" y2="14"/>
                  </svg>
                  <span>${escHtml(t('firstRepoHint'))}</span>
                </div>`;
                return;
              }

              const row = (name, dotCls, dotTitle) => `<div class="repo-row flex items-center justify-between px-3 py-2 bg-gray-50 rounded text-xs">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="w-2 h-2 rounded-full ${dotCls} shrink-0" title="${escAttr(dotTitle)}"></span>
                  <span class="truncate text-gray-700" title="${escAttr(name)}">${escHtml(name)}</span>
                </div>
                <button onclick="removeRepo('${escAttr(name)}', this)" class="repo-del text-red-500 hover:text-red-700 text-xs cursor-pointer bg-transparent border-0" aria-label="${escAttr(t('deleteRepo'))}">${t('deleteRepo')}</button>
              </div>`;

              const sectionHeader = (label, count) =>
                `<div class="flex items-center gap-1.5 text-[11px] font-bold uppercase text-gray-500 px-1 pt-1 pb-1 tracking-wide">${escHtml(label)}<span class="font-semibold normal-case">${count}</span></div>`;

              let html = '';
              if (remote.length > 0) {
                html += sectionHeader(t('remoteRepos'), remote.length);
                for (const name of remote) {
                  const meta = repoMeta[name] || {};
                  const hasUpdate = meta.hasRemoteUpdates;
                  html += row(
                    name,
                    hasUpdate ? 'bg-yellow-400' : 'bg-green-600',
                    hasUpdate ? t('remoteUpdateAvailable') : t('syncedWithRemote'),
                  );
                }
              }
              if (local.length > 0) {
                html += sectionHeader(t('localRepos'), local.length);
                for (const name of local) {
                  html += row(name, 'bg-green-600', t('localPath'));
                }
              }
              container.innerHTML = html;
            }

            function isLocalPath(url) {
              return url.startsWith('~') || url.startsWith('/') || url.startsWith('.');
            }

            function onRepoUrlInput() {
              const url = document.getElementById('repo-url').value.trim();
              const branchInput = document.getElementById('repo-branch');
              const hint = document.getElementById('repo-url-hint');
              const btnAdd = document.getElementById('btn-add');
              const isLocal = url ? isLocalPath(url) : false;

              // Local paths: disable (not hide) the branch input so the
              // layout never jumps.
              branchInput.disabled = isLocal;
              branchInput.title = isLocal
                ? (lang === 'zh' ? '本地路径无需分支' : 'No branch needed for local paths')
                : '';

              if (btnAdd) btnAdd.disabled = !url;

              if (hint) {
                if (!url) {
                  hint.textContent = '';
                } else if (isLocal) {
                  hint.textContent = lang === 'zh' ? '📁 本地路径' : '📁 Local path';
                  hint.style.color = '#6b7280';
                } else if (/^[hH][tT][tT][pP][sS]:\/\/github\.com\/[\w.-]+\/[\w.-]+/.test(url)) {
                  hint.textContent = '\u2713';
                  hint.style.color = '#16a34a';
                } else {
                  hint.textContent = lang === 'zh'
                    ? '⚠ 请输入 GitHub 地址或本地路径'
                    : '⚠ Enter a GitHub URL or local path';
                  hint.style.color = '#d97706';
                }
              }
            }

            async function addRepo() {
              const url = document.getElementById('repo-url').value.trim();
              const branch = document.getElementById('repo-branch').value.trim() || 'main';
              if (!url) return;

              if (isLocalPath(url)) {
                // Local paths: use synchronous endpoint (fast)
                const resp = await fetch('/api/repos', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ url }),
                });
                const data = await resp.json();
                if (resp.ok) {
                  showToast(data.message || t('repoAdded'));
                  resetAddRepoPanel();
                  document.getElementById('repo-url').value = '';
                  onRepoUrlInput();
                  await loadSkills();
                } else {
                  showToast(data.error || t('addFailed'), 'error');
                }
                return;
              }

              // Remote repos: async with progress
              _taskUrl = url;
              _taskBranch = branch;
              showTaskPanel(url);

              try {
                const resp = await fetch('/api/repos/async', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ url, branch }),
                });
                const data = await resp.json();
                if (!resp.ok) {
                  showTaskError(data.error || t('addFailed'));
                  return;
                }
                _currentTaskId = data.taskId;
                resetAddRepoPanel();
                pollTask();
              } catch (e) {
                showTaskError(e.message);
              }
            }

            function showTaskPanel(url, title) {
              const panel = document.getElementById('task-progress-panel');
              document.getElementById('task-title').textContent = title || url;
              document.getElementById('task-bar').style.width = '0%';
              document.getElementById('task-pct').textContent = '0%';
              document.getElementById('task-step').textContent = t('cloningRepo');
              document.getElementById('task-error').classList.add('hidden');
              document.getElementById('task-actions').classList.add('hidden');
              document.getElementById('task-close-btn').classList.add('hidden');
              panel.classList.remove('hidden');
              panel.className = panel.className.replace(/border-\w+-300/g, 'border-blue-300');
            }

            function updateTaskUI(data) {
              document.getElementById('task-bar').style.width = data.progress + '%';
              document.getElementById('task-pct').textContent = data.progress + '%';
              document.getElementById('task-step').textContent = data.step || '';

              if (data.status === 'success') {
                document.getElementById('task-bar').className = document.getElementById('task-bar').className.replace('bg-blue-600', 'bg-green-600');
                const panel = document.getElementById('task-progress-panel');
                panel.className = panel.className.replace(/border-\w+-300/g, 'border-green-300');
                document.getElementById('task-step').textContent = data.step;
                document.getElementById('task-close-btn').classList.remove('hidden');
                _currentTaskId = null;
                loadSkills();
                if (_taskUrl === 'sync-all') {
                  showToast(t('syncComplete'));
                }
              } else if (data.status === 'error') {
                showTaskError(data.error);
              }
            }

            function showTaskError(msg) {
              document.getElementById('task-bar').className = document.getElementById('task-bar').className.replace('bg-blue-600', 'bg-red-500');
              const panel = document.getElementById('task-progress-panel');
              panel.className = panel.className.replace(/border-\w+-300/g, 'border-red-300');
              const errEl = document.getElementById('task-error');
              errEl.textContent = msg;
              errEl.classList.remove('hidden');
              document.getElementById('task-actions').classList.remove('hidden');
              document.getElementById('btn-retry').textContent = t('retry');
              document.getElementById('task-close-btn').classList.remove('hidden');
              _currentTaskId = null;
            }

            async function pollTask() {
              if (!_currentTaskId) return;
              try {
                const resp = await fetch(`/api/repos/task/${_currentTaskId}`);
                if (!resp.ok) return;
                const data = await resp.json();
                updateTaskUI(data);
                if (data.status === 'running') {
                  _pollTimer = setTimeout(pollTask, 800);
                }
              } catch (e) {
                _pollTimer = setTimeout(pollTask, 2000);
              }
            }

            async function retryTask() {
              // Reset panel to running state
              const bar = document.getElementById('task-bar');
              bar.className = bar.className.replace(/bg-\w+-500|bg-\w+-600/g, 'bg-blue-600');
              const panel = document.getElementById('task-progress-panel');
              panel.className = panel.className.replace(/border-\w+-300/g, 'border-blue-300');
              document.getElementById('task-error').classList.add('hidden');
              document.getElementById('task-actions').classList.add('hidden');
              document.getElementById('task-close-btn').classList.add('hidden');
              document.getElementById('task-bar').style.width = '0%';
              document.getElementById('task-pct').textContent = '0%';
              document.getElementById('task-step').textContent = _taskUrl === 'sync-all' ? t('syncingRepos') : t('cloningRepo');

              try {
                const isSyncAll = _taskUrl === 'sync-all';
                const endpoint = isSyncAll ? '/api/repos/sync/async' : '/api/repos/async';
                const body = isSyncAll ? {} : { url: _taskUrl, branch: _taskBranch };
                const resp = await fetch(endpoint, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(body),
                });
                const data = await resp.json();
                if (!resp.ok) {
                  showTaskError(data.error || t('addFailed'));
                  return;
                }
                _currentTaskId = data.taskId;
                pollTask();
              } catch (e) {
                showTaskError(e.message);
              }
            }

            function dismissTask() {
              if (_pollTimer) clearTimeout(_pollTimer);
              _currentTaskId = null;
              document.getElementById('task-progress-panel').classList.add('hidden');
            }

            async function loadSkills() {
              const [skillsResp, reposResp] = await Promise.all([
                fetch('/api/skills'),
                fetch('/api/repos'),
              ]);
              allSkills = await skillsResp.json();
              const repos = await reposResp.json();
              repoMeta = {};
              for (const r of repos) {
                repoMeta[r.name] = { hasRemoteUpdates: r.hasRemoteUpdates, isLocal: r.isLocal, isCloned: r.isCloned };
              }

              const repoNames = [...new Set(allSkills.map(s => s.repoName))];
              const allRepoNames = [...new Set([...repoNames, ...Object.keys(repoMeta)])];
              if (selectedRepo && selectedRepo !== '__all__' && !allRepoNames.includes(selectedRepo)) {
                selectedRepo = null;
              }
              if (!selectedRepo && allRepoNames.length > 0) {
                selectedRepo = allRepoNames[0];
              }

              renderSidebar();
              if (selectedRepo === '__all__') {
                renderAllSkills();
              } else {
                renderSkills();
              }
            }

            function renderSidebar() {
              const sidebar = document.getElementById('sidebar');
              const remoteRepos = [];
              const localRepos = [];
              const allRepoNames = new Set([
                ...allSkills.map(s => s.repoName),
                ...Object.keys(repoMeta),
              ]);

              for (const name of allRepoNames) {
                const meta = repoMeta[name] || {};
                if (meta.isLocal) {
                  localRepos.push({ name });
                } else {
                  remoteRepos.push({ name });
                }
              }

              if (remoteRepos.length === 0 && localRepos.length === 0) {
                sidebar.innerHTML = `<div class="px-4 py-6 text-gray-500 text-sm text-center">${t('noRepos')}</div>`;
                return;
              }

              let html = '';

              // All Skills entry
              const allActive = selectedRepo === '__all__';
              const allItemCls = allActive
                ? 'bg-blue-50 border-l-[3px] border-blue-500 font-semibold'
                : 'border-l-[3px] border-transparent hover:bg-gray-100';
              html += `<div class="flex items-center gap-2 px-4 py-[7px] cursor-pointer text-sm ${allItemCls}" onclick="selectAllSkills()">
                <svg class="w-3.5 h-3.5 shrink-0 text-gray-500" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/><rect x="1" y="9" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>
                <span>${t('allSkills')}</span>
                <span class="ml-auto text-[10px] text-gray-400">${allSkills.length}</span>
              </div>`;
              html += '<div class="border-b border-gray-200 mx-3 my-1"></div>';

              if (remoteRepos.length > 0) {
                html += `<div class="text-[11px] font-bold uppercase text-gray-500 px-4 pt-2 pb-1 tracking-wide">${t('remoteRepos')}</div>`;
                for (const r of remoteRepos) {
                  const meta = repoMeta[r.name] || {};
                  const isCloned = meta.isCloned;
                  const hasUpdate = meta.hasRemoteUpdates;
                  let dotCls, dotTitle, dotClick;
                  if (!isCloned) {
                    dotCls = 'bg-red-500';
                    dotTitle = t('notCloned');
                    dotClick = `onclick="event.stopPropagation(); syncOneRepo('${escAttr(r.name)}', this)" class="cursor-pointer"`;
                  } else if (hasUpdate) {
                    dotCls = 'bg-yellow-400';
                    dotTitle = t('remoteUpdateAvailable');
                    dotClick = `onclick="event.stopPropagation(); syncOneRepo('${escAttr(r.name)}', this)" class="cursor-pointer"`;
                  } else {
                    dotCls = 'bg-green-600';
                    dotTitle = t('syncedWithRemote');
                    dotClick = '';
                  }
                  const active = r.name === selectedRepo;
                  const itemCls = active
                    ? 'bg-blue-50 border-l-[3px] border-blue-500 font-semibold'
                    : 'border-l-[3px] border-transparent hover:bg-gray-100';
                  html += `<div class="flex items-center gap-2 px-4 py-[7px] cursor-pointer text-sm ${itemCls}" onclick="selectRepo('${escAttr(r.name)}')">
                    <span class="w-2 h-2 rounded-full ${dotCls} shrink-0" title="${dotTitle}" ${dotClick}></span>
                    <span class="truncate">${escHtml(r.name)}</span>
                  </div>`;
                }
              }

              if (localRepos.length > 0) {
                html += `<div class="text-[11px] font-bold uppercase text-gray-500 px-4 pt-3 pb-1 tracking-wide">${t('localRepos')}</div>`;
                for (const r of localRepos) {
                  const active = r.name === selectedRepo;
                  const itemCls = active
                    ? 'bg-blue-50 border-l-[3px] border-blue-500 font-semibold'
                    : 'border-l-[3px] border-transparent hover:bg-gray-100';
                  const meta = repoMeta[r.name] || {};
                  const isAvailable = meta.isCloned;
                  const dotCls = isAvailable ? 'bg-green-600' : 'bg-red-500';
                  const dotTitle = isAvailable ? t('localPath') : t('notCloned');
                  html += `<div class="flex items-center gap-2 px-4 py-[7px] cursor-pointer text-sm ${itemCls}" onclick="selectRepo('${escAttr(r.name)}')">
                    <span class="w-2 h-2 rounded-full ${dotCls} shrink-0" title="${dotTitle}"></span>
                    <span class="truncate">${escHtml(r.name)}</span>
                  </div>`;
                }
              }

              sidebar.innerHTML = html;
              renderRepoSelect();
            }

            function renderRepoSelect() {
              const sel = document.getElementById('repo-select');
              if (!sel) return;
              let html = `<option value="__all__">${t('allSkills')} (${allSkills.length})</option>`;
              for (const name of Object.keys(repoMeta)) {
                html += `<option value="${escAttr(name)}">${escHtml(name)}</option>`;
              }
              sel.innerHTML = html;
              sel.value = selectedRepo === '__all__' ? '__all__' : (selectedRepo || '');
              if (!sel.value) sel.selectedIndex = 0;
            }

            function onMobileRepoChange(sel) {
              if (sel.value === '__all__') selectAllSkills();
              else selectRepo(sel.value);
            }

            function selectRepo(name) {
              selectedRepo = name;
              renderSidebar();
              renderSkills();
            }

            function selectAllSkills() {
              selectedRepo = '__all__';
              renderSidebar();
              renderAllSkills();
            }

            function statusBorderColor(status) {
              const map = {
                'installed': 'border-l-4 border-l-green-500',
                'not_installed': 'border-l-4 border-l-gray-300',
                'outdated': 'border-l-4 border-l-yellow-500',
              };
              return map[status] || 'border-l-4 border-l-gray-300';
            }

            function statusBadge(status) {
              const map = {
                'installed': 'bg-green-100 text-green-800',
                'not_installed': 'bg-gray-200 text-gray-500',
                'outdated': 'bg-yellow-100 text-yellow-800 border border-yellow-400',
              };
              return map[status] || 'bg-gray-200 text-gray-500';
            }

            function renderSkills() {
              const container = document.getElementById('skills-container');

              if (!selectedRepo) {
                container.innerHTML = `<div class="text-gray-500 text-center py-10 text-sm">${t('noSkills')}</div>`;
                return;
              }

              const items = allSkills.filter(s => s.repoName === selectedRepo);
              const repoInfo = repoMeta[selectedRepo] || {};
              const isLocal = repoInfo.isLocal;
              const hasUpdate = repoInfo.hasRemoteUpdates;

              const dotCls = hasUpdate ? 'bg-yellow-400' : 'bg-green-600';
              const dotTitle = hasUpdate ? t('remoteUpdateAvailable') : (isLocal ? t('localPath') : t('syncedWithRemote'));
              const escapedRepo = selectedRepo.replace(/'/g, "\\'");
              const dotClick = hasUpdate ? `onclick="event.stopPropagation(); syncOneRepo('${escapedRepo}', this)" class="cursor-pointer"` : '';

              let html = '';

              html += `<div>
                <div class="flex items-center gap-2 px-3 py-2 bg-gray-200 rounded-md text-sm font-semibold mb-2">
                  <span class="w-2.5 h-2.5 rounded-full ${dotCls}" title="${dotTitle}" ${dotClick}></span>
                  <span class="truncate cursor-pointer hover:text-blue-600" onclick="toggleRepoIntro()">${escHtml(selectedRepo)}</span>
                  <span class="ml-auto flex gap-2">
                    <button onclick="installAllSkills('${escapedRepo}', this)" class="text-xs text-green-700 hover:underline cursor-pointer bg-transparent border border-green-600 rounded px-2 py-0.5">${t('installAll')}</button>
                    <button onclick="uninstallAllSkills('${escapedRepo}', this)" class="text-xs text-red-600 hover:underline cursor-pointer bg-transparent border border-red-500 rounded px-2 py-0.5">${t('uninstallAll')}</button>
                    <button onclick="generateIntro('${escapedRepo}', this)" class="text-xs text-blue-600 hover:underline cursor-pointer bg-transparent border border-blue-500 rounded px-2 py-0.5">${t('generateSummary')}</button>
                    <button onclick="removeRepo('${escapedRepo}', this)" class="text-xs text-red-600 hover:underline cursor-pointer bg-transparent border-0 p-0.5">${t('deleteRepo')}</button>
                  </span>
                </div>
                <div id="repo-intro-panel" class="hidden bg-white border border-gray-200 rounded-lg p-4 mb-3">
                  <div id="intro-authors-content" class="hidden mb-4"></div>
                  <div id="intro-content" class="text-sm text-gray-600"></div>
                </div>`;

              if (items.length === 0) {
                html += `<p class="text-gray-500 text-sm px-3 py-2">${t('noSkillsInRepo')}</p>`;
              } else {
                html += '<ul class="list-none pl-0">';
                for (const s of items) {
                  const isInstalled = s.status === 'installed' || s.status === 'outdated';
                  const escapedName = s.name.replace(/'/g, "\\'");

                  // Build directory status badges [●C]
                  let dirDots = '';
                  const dirStatus = s.dirStatus || {};
                  for (const dir of installDirs) {
                    const ds = dirStatus[dir.label] || { installed: false, matchesSource: false, isSymlink: false };
                    let dotColor, dotTitle, dotAction;

                    let textColor;
                    if (ds.installed) {
                      if (ds.matchesSource) {
                        dotColor = 'bg-green-600';
                        textColor = 'text-green-700';
                        dotTitle = `${dir.path}: ${t('installedLatest')}${ds.isSymlink ? ' (symlink)' : ''}`;
                        dotAction = `onclick="uninstallFromDir('${escapedName}', '${escAttr(dir.label)}', this)"`;
                      } else {
                        dotColor = 'bg-yellow-500';
                        textColor = 'text-yellow-600';
                        dotTitle = `${dir.path}: ${t('clickToUpdate')}`;
                        dotAction = `onclick="installToDir('${escapedName}', '${escAttr(dir.label)}', this)"`;
                      }
                    } else {
                      dotColor = 'bg-gray-400';
                      textColor = 'text-gray-500';
                      dotTitle = `${dir.path}: ${t('notInstalledTitle')} — ${t('clickToInstall')}`;
                      dotAction = `onclick="installToDir('${escapedName}', '${escAttr(dir.label)}', this)"`;
                    }

                    const installIcon = ds.isSymlink
                      ? '<span class="absolute -bottom-0.5 -right-0.5 text-[6px]" style="font-size:6px; line-height:1;">🔗</span>'
                      : (ds.installed ? '<span class="absolute -bottom-0.5 -right-0.5 text-[6px]" style="font-size:6px; line-height:1;">📄</span>' : '');

                    dirDots += `<span class="relative inline-flex items-center gap-1 h-5 px-1.5 rounded border border-gray-300 bg-white ${textColor} text-[10px] font-bold shrink-0 mr-1 cursor-pointer" title="${escAttr(dotTitle)}" ${dotAction || ''}><span class="w-2 h-2 rounded-full ${dotColor}"></span>${escHtml(dir.abbreviation)}${installIcon}</span>`;
                  }

                  const statusLabel = s.status === 'outdated' ? t('partial') : t(s.status);

                  html += `<li class="flex items-center gap-3 px-3 py-2 rounded-r-md hover:bg-gray-100 mb-1 ${statusBorderColor(s.status)}" title="${escAttr(statusLabel)}">
                    <span class="flex-1 font-medium cursor-pointer hover:underline hover:text-blue-600" onclick="toggleMeta('${escapedName}', this)">${escHtml(s.name)}</span>
                    <span class="flex items-center">${dirDots}</span>
                    ${isInstalled
                      ? `<button onclick="uninstallSkill('${escapedName}', this)" class="btn-action px-3 py-1 rounded border border-red-500 text-red-600 text-xs hover:bg-red-50 cursor-pointer">${t('uninstall')}</button>`
                      : `<button onclick="installSkill('${escapedName}', this)" class="btn-action px-3 py-1 rounded border border-green-600 text-green-700 text-xs hover:bg-green-50 cursor-pointer">${t('install')}</button>`
                    }
                  </li>
                  <div id="meta-${escapedName}" class="hidden bg-white border border-gray-300 rounded-lg p-4 mx-3 mb-2 text-sm leading-relaxed"></div>`;
                }
                html += '</ul>';
              }

              html += '</div>';
              container.innerHTML = html;

              // Load intro and authors asynchronously
              loadRepoIntro(selectedRepo);
              loadRepoAuthors(selectedRepo);
            }

            function renderAllSkills() {
              const container = document.getElementById('skills-container');
              const useSymlink = document.getElementById('use-symlink').checked;

              // Filter skills
              let filtered = allSkills;
              if (allSkillsFilter === 'installed') {
                filtered = filtered.filter(s => s.status === 'installed');
              } else if (allSkillsFilter === 'not_installed') {
                filtered = filtered.filter(s => s.status === 'not_installed');
              } else if (allSkillsFilter === 'outdated') {
                filtered = filtered.filter(s => s.status === 'outdated');
              }
              if (allSkillsSearch) {
                const q = allSkillsSearch.toLowerCase();
                filtered = filtered.filter(s => s.name.toLowerCase().includes(q) || s.repoName.toLowerCase().includes(q));
              }

              // Count by status
              const countAll = allSkills.length;
              const countInstalled = allSkills.filter(s => s.status === 'installed').length;
              const countNotInstalled = allSkills.filter(s => s.status === 'not_installed').length;
              const countOutdated = allSkills.filter(s => s.status === 'outdated').length;

              const filters = [
                { key: 'all', label: t('filterAll'), count: countAll },
                { key: 'installed', label: t('filterInstalled'), count: countInstalled },
                { key: 'not_installed', label: t('filterNotInstalled'), count: countNotInstalled },
                { key: 'outdated', label: t('filterOutdated'), count: countOutdated },
              ];

              let html = '<div>';

              // Filter buttons + search
              html += '<div class="flex items-center gap-1 px-3 mb-2">';
              for (const f of filters) {
                const active = allSkillsFilter === f.key;
                const cls = active
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50';
                html += `<button data-filter="${f.key}" class="px-1.5 py-0.5 rounded border text-[11px] cursor-pointer ${cls}">${f.label} ${f.count}</button>`;
              }
              html += `<input type="text" id="all-skills-search" value="${escAttr(allSkillsSearch)}" placeholder="${t('searchPlaceholder')}" oninput="setAllSkillsSearch(this.value)" class="ml-auto px-1.5 py-0.5 border border-gray-300 rounded text-[11px] w-32 focus:outline-none focus:ring-1 focus:ring-blue-400" />`;
              html += '</div>';

              // Group by repo
              const grouped = {};
              for (const s of filtered) {
                if (!grouped[s.repoName]) grouped[s.repoName] = [];
                grouped[s.repoName].push(s);
              }

              if (filtered.length === 0) {
                html += `<p class="text-gray-500 text-sm px-3 py-4 text-center">${t('noSkills')}</p>`;
              } else {
                for (const repoName of Object.keys(grouped)) {
                  const items = grouped[repoName];
                  const meta = repoMeta[repoName] || {};
                  const hasUpdate = meta.hasRemoteUpdates;
                  const isLocal = meta.isLocal;
                  const dotCls = repoName === '(local)' ? 'bg-gray-400' : (hasUpdate ? 'bg-yellow-400' : 'bg-green-600');
                  const escapedRepo = repoName.replace(/'/g, "\\'");

                  html += `<div class="mb-3">
                    <div class="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-md text-xs font-semibold text-gray-600">
                      <span class="w-2 h-2 rounded-full ${dotCls} shrink-0"></span>
                      <span class="truncate">${escHtml(repoName)}</span>
                      <span class="ml-auto text-gray-400 font-normal">${items.length}</span>
                    </div>
                    <ul class="list-none pl-0 mt-1">`;

                  for (const s of items) {
                    const isInstalled = s.status === 'installed' || s.status === 'outdated';
                    const escapedName = s.name.replace(/'/g, "\\'");

                    let dirDots = '';
                    const dirStatus = s.dirStatus || {};
                    for (const dir of installDirs) {
                      const ds = dirStatus[dir.label] || { installed: false, matchesSource: false, isSymlink: false };
                      let dotColor, dotTitle, dotAction;
                      let textColor;
                      if (ds.installed) {
                        if (ds.matchesSource) {
                          dotColor = 'bg-green-600';
                          textColor = 'text-green-700';
                          dotTitle = `${dir.path}: ${t('installedLatest')}${ds.isSymlink ? ' (symlink)' : ''}`;
                          dotAction = `onclick="uninstallFromDir('${escapedName}', '${escAttr(dir.label)}', this)"`;
                        } else {
                          dotColor = 'bg-yellow-500';
                          textColor = 'text-yellow-600';
                          dotTitle = `${dir.path}: ${t('clickToUpdate')}`;
                          dotAction = `onclick="installToDir('${escapedName}', '${escAttr(dir.label)}', this)"`;
                        }
                      } else {
                        dotColor = 'bg-gray-400';
                        textColor = 'text-gray-500';
                        dotTitle = `${dir.path}: ${t('notInstalledTitle')} — ${t('clickToInstall')}`;
                        dotAction = `onclick="installToDir('${escapedName}', '${escAttr(dir.label)}', this)"`;
                      }
                      const installIcon = ds.isSymlink
                        ? '<span class="absolute -bottom-0.5 -right-0.5 text-[6px]" style="font-size:6px; line-height:1;">🔗</span>'
                        : (ds.installed ? '<span class="absolute -bottom-0.5 -right-0.5 text-[6px]" style="font-size:6px; line-height:1;">📄</span>' : '');
                      dirDots += `<span class="relative inline-flex items-center gap-1 h-5 px-1.5 rounded border border-gray-300 bg-white ${textColor} text-[10px] font-bold shrink-0 mr-1 cursor-pointer" title="${escAttr(dotTitle)}" ${dotAction || ''}><span class="w-2 h-2 rounded-full ${dotColor}"></span>${escHtml(dir.abbreviation)}${installIcon}</span>`;
                    }

                    const statusLabel = s.status === 'outdated' ? t('partial') : t(s.status);

                    html += `<li class="flex items-center gap-3 px-3 py-2 rounded-r-md hover:bg-gray-100 mb-1 ${statusBorderColor(s.status)}" title="${escAttr(statusLabel)}">
                      <span class="flex-1 min-w-0 font-medium cursor-pointer hover:underline hover:text-blue-600" onclick="toggleMeta('${escapedName}', this)">${escHtml(s.name)}</span>
                      <span class="flex items-center shrink-0">${dirDots}</span>
                      ${isInstalled
                        ? `<button onclick="uninstallSkill('${escapedName}', this)" class="btn-action px-3 py-1 rounded border border-red-500 text-red-600 text-xs hover:bg-red-50 cursor-pointer">${t('uninstall')}</button>`
                        : `<button onclick="installSkill('${escapedName}', this)" class="btn-action px-3 py-1 rounded border border-green-600 text-green-700 text-xs hover:bg-green-50 cursor-pointer">${t('install')}</button>`
                      }
                    </li>
                    <div id="meta-${escapedName}" class="hidden bg-white border border-gray-300 rounded-lg p-4 mx-3 mb-2 text-sm leading-relaxed"></div>`;
                  }
                  html += '</ul></div>';
                }
              }

              html += '</div>';
              container.innerHTML = html;
            }

            let _searchTimer = null;
            function setAllSkillsSearch(value) {
              allSkillsSearch = value;
              clearTimeout(_searchTimer);
              _searchTimer = setTimeout(() => {
                renderAllSkills();
                // Re-render replaces the input; restore focus and caret.
                const input = document.getElementById('all-skills-search');
                if (input && document.activeElement !== input) {
                  input.focus();
                  const pos = input.value.length;
                  input.setSelectionRange(pos, pos);
                }
              }, 200);
            }

            async function installSkill(name) {
              const useSymlink = document.getElementById('use-symlink').checked;
              const resp = await fetch(`/api/skills/${encodeURIComponent(name)}/install`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ method: useSymlink ? 'symlink' : 'copy' }),
              });
              const data = await resp.json();
              if (resp.ok) { showToast(data.message); await loadSkills(); }
              else { showToast(data.error || t('installFailed'), 'error'); }
            }

            async function installToDir(name, targetLabel) {
              const dir = installDirs.find(d => d.label === targetLabel);
              const dirPath = dir ? dir.path : targetLabel;
              if (!await showConfirm(t('confirmInstallTo', name, dirPath))) return;
              const useSymlink = document.getElementById('use-symlink').checked;
              const resp = await fetch(`/api/skills/${encodeURIComponent(name)}/install-to`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ target: targetLabel, method: useSymlink ? 'symlink' : 'copy' }),
              });
              const data = await resp.json();
              if (resp.ok) { showToast(data.message); await loadSkills(); }
              else { showToast(data.error || t('installFailed'), 'error'); }
            }

            async function uninstallFromDir(name, targetLabel) {
              const dir = installDirs.find(d => d.label === targetLabel);
              const dirPath = dir ? dir.path : targetLabel;
              if (!await showConfirm(`${t('uninstall')} ${name} from ${dirPath}?`)) return;
              const resp = await fetch(`/api/skills/${encodeURIComponent(name)}/uninstall-from`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ target: targetLabel }),
              });
              const data = await resp.json();
              if (resp.ok) { showToast(data.message); await loadSkills(); }
              else { showToast(data.error || t('uninstallFailed'), 'error'); }
            }

            async function uninstallSkill(name) {
              const resp = await fetch(`/api/skills/${encodeURIComponent(name)}/uninstall`, { method: 'POST' });
              const data = await resp.json();
              if (resp.ok) { showToast(data.message); await loadSkills(); }
              else { showToast(data.error || t('uninstallFailed'), 'error'); }
            }

            async function installAllSkills(repoName) {
              if (!await showConfirm(t('confirmInstallAll', repoName))) return;
              const useSymlink = document.getElementById('use-symlink').checked;
              const resp = await fetch(`/api/repos/${encodeURIComponent(repoName)}/install-all`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ method: useSymlink ? 'symlink' : 'copy' }),
              });
              const data = await resp.json();
              if (resp.ok) { showToast(data.message); await loadSkills(); }
              else { showToast(data.error || t('installAllFailed'), 'error'); }
            }

            async function uninstallAllSkills(repoName) {
              if (!await showConfirm(t('confirmUninstallAll', repoName))) return;
              const resp = await fetch(`/api/repos/${encodeURIComponent(repoName)}/uninstall-all`, { method: 'POST' });
              const data = await resp.json();
              if (resp.ok) { showToast(data.message); await loadSkills(); }
              else { showToast(data.error || t('uninstallAllFailed'), 'error'); }
            }

            async function toggleMeta(name, el) {
              const panel = document.getElementById(`meta-${name}`);
              if (!panel) return;
              if (!panel.classList.contains('hidden') && panel.innerHTML) {
                panel.classList.add('hidden');
                return;
              }
              const resp = await fetch(`/api/skills/${encodeURIComponent(name)}/meta`);
              const data = await resp.json();
              if (!resp.ok) {
                panel.innerHTML = `<div class="text-red-700">${data.error || t('loadFailed')}</div>`;
                panel.classList.remove('hidden');
                return;
              }
              const meta = data.meta;
              let html = '';
              const fields = [['description', t('description')], ['license', t('license')], ['compatibility', t('compatibility')]];
              for (const [key, label] of fields) {
                if (meta[key]) {
                  html += `<div><span class="font-semibold text-gray-600">${label}:</span> ${escHtml(meta[key])}</div>`;
                }
              }
              const knownKeys = new Set(['name', 'description', 'license', 'compatibility']);
              for (const [key, val] of Object.entries(meta)) {
                if (!knownKeys.has(key) && val) {
                  html += `<div><span class="font-semibold text-gray-600">${key}:</span> ${escHtml(String(val))}</div>`;
                }
              }
              if (data.body) {
                const renderedBody = (typeof marked !== 'undefined') ? marked.parse(data.body) : escHtml(data.body);
                html += `<div class="mt-2 pt-2 border-t border-gray-200 markdown-body text-gray-700 text-xs max-h-48 overflow-y-auto">${renderedBody}</div>`;
              }
              if (!html) html = `<div class="text-red-700">${t('noMetadata')}</div>`;
              panel.innerHTML = html;
              panel.classList.remove('hidden');
            }

            function escHtml(str) {
              const d = document.createElement('div');
              d.textContent = str;
              return d.innerHTML;
            }

            function escAttr(str) {
              return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
            }

            async function removeRepo(name) {
              if (!await showConfirm(t('confirmDeleteRepo', name))) return;
              const resp = await fetch(`/api/repos/${encodeURIComponent(name)}`, { method: 'DELETE' });
              const data = await resp.json();
              if (resp.ok) {
                showToast(data.message);
                selectedRepo = null;
                await loadSkills();
              } else {
                showToast(data.error || t('deleteFailed'), 'error');
              }
            }

            function toggleDiagnosis() {
              const panel = document.getElementById('diagnosis-panel');
              const isHidden = panel.classList.contains('hidden');

              if (isHidden) {
                // Close other panels if open
                document.getElementById('settings-panel').classList.add('hidden');
                document.getElementById('install-dirs-panel').classList.add('hidden');
                panel.classList.remove('hidden');
              } else {
                panel.classList.add('hidden');
              }
            }

            async function runDiagnosis() {
              const panel = document.getElementById('diagnosis-panel');
              const content = document.getElementById('diagnosis-content');
              const title = document.getElementById('diagnosis-title');

              document.getElementById('settings-panel').classList.add('hidden');
              document.getElementById('install-dirs-panel').classList.add('hidden');
              panel.classList.remove('hidden');
              title.textContent = lang === 'zh' ? '正在运行诊断...' : 'Running diagnostics...';
              content.innerHTML = '<div class="text-gray-500">' + (lang === 'zh' ? '正在检查仓库状态...' : 'Checking repo status...') + '</div>';

              try {
                const resp = await fetch('/api/diagnose');
                const data = await resp.json();

                if (!data.ok) {
                  title.textContent = lang === 'zh' ? '诊断失败' : 'Diagnosis Failed';
                  content.innerHTML = `<div class="text-red-600">${data.error}</div>`;
                  return;
                }

                title.textContent = lang === 'zh' ? '诊断结果' : 'Diagnosis Results';
                let html = '';

                for (const report of data.reports) {
                  const statusIcon = report.overall_ok ? '✅' : '❌';
                  const statusClass = report.overall_ok ? 'text-green-700' : 'text-red-700';

                  html += `<div class="mb-4 p-3 rounded-lg border ${report.overall_ok ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}">
                    <div class="flex items-center gap-2 mb-2">
                      <span class="text-lg">${statusIcon}</span>
                      <span class="font-semibold ${statusClass}">${escHtml(report.repo_name || report.repo_url)}</span>
                    </div>
                    <div class="text-sm ${statusClass} mb-2">${escHtml(report.summary)}</div>
                    <div class="space-y-1">`;

                  for (const check of report.checks) {
                    const checkIcon = check.ok ? '✓' : '✗';
                    const checkClass = check.ok ? 'text-green-600' : 'text-red-600';
                    html += `<div class="flex items-start gap-2 text-xs">
                      <span class="${checkClass} font-bold">${checkIcon}</span>
                      <span class="font-medium text-gray-700">${escHtml(check.name)}:</span>
                      <span class="${checkClass}">${escHtml(check.message)}</span>
                    </div>`;

                    if (check.sample_paths && check.sample_paths.length > 0) {
                      html += `<div class="ml-5 text-xs text-gray-500">`;
                      for (const p of check.sample_paths) {
                        html += `<div>• ${escHtml(p)}</div>`;
                      }
                      html += `</div>`;
                    }

                    if (check.skills && check.skills.length > 0) {
                      html += `<div class="ml-5 text-xs text-gray-500">`;
                      html += `<div>${lang === 'zh' ? '技能:' : 'Skills:'} ${escHtml(check.skills.join(', '))}</div>`;
                      html += `</div>`;
                    }

                    if (check.conflicts && check.conflicts.length > 0) {
                      html += `<div class="ml-5 text-xs text-orange-600">`;
                      for (const c of check.conflicts) {
                        html += `<div>⚠ ${escHtml(c)}</div>`;
                      }
                      html += `</div>`;
                    }
                  }

                  html += `</div></div>`;
                }

                content.innerHTML = html;
              } catch (e) {
                title.textContent = lang === 'zh' ? '诊断失败' : 'Diagnosis Failed';
                content.innerHTML = `<div class="text-red-600">${e.message}</div>`;
              }
            }

            // Instant first paint from server-injected data
            if (__INITIAL_DATA__) {
              allSkills = __INITIAL_DATA__.skills || [];
              installDirs = __INITIAL_DATA__.installDirs || [];
              for (const r of __INITIAL_DATA__.repos || []) {
                repoMeta[r.name] = { hasRemoteUpdates: r.hasRemoteUpdates, isLocal: r.isLocal, isCloned: r.isCloned };
              }
              const repoNames = [...new Set(allSkills.map(s => s.repoName))];
              const allRepoNames = [...new Set([...repoNames, ...Object.keys(repoMeta)])];
              if (selectedRepo && !allRepoNames.includes(selectedRepo)) selectedRepo = null;
              if (!selectedRepo && allRepoNames.length > 0) selectedRepo = allRepoNames[0];
              renderSidebar();
              renderSkills();
              renderInstallDirs();
            }

            // Set panel titles
            document.getElementById('settings-title').textContent = t('settings');
            document.getElementById('install-dirs-title').textContent = t('installDirs');
            document.getElementById('scan-interval-label').textContent = t('scanInterval');
            document.getElementById('scan-interval-unit').textContent = t('minutes');
            document.getElementById('btn-save-settings').textContent = t('save');

            // Close panels when clicking outside
            document.addEventListener('click', (e) => {
              const settingsPanel = document.getElementById('settings-panel');
              const settingsBtn = document.getElementById('settings-wrap');
              if (!settingsPanel.classList.contains('hidden') &&
                  !settingsPanel.contains(e.target) &&
                  !settingsBtn.contains(e.target)) {
                settingsPanel.classList.add('hidden');
              }

              const installDirsPanel = document.getElementById('install-dirs-panel');
              const installDirsBtn = document.getElementById('btn-install-dirs');
              if (!installDirsPanel.classList.contains('hidden') &&
                  !installDirsPanel.contains(e.target) &&
                  !installDirsBtn.contains(e.target)) {
                installDirsPanel.classList.add('hidden');
              }

              const versionWrap = document.getElementById('version-wrap');
              if (versionWrap && !versionWrap.contains(e.target)) {
                document.getElementById('version-menu').classList.add('hidden');
              }
            });

            // --- Repo Intro & Authors Functions ---

            async function loadRepoIntro(repoName) {
              try {
                const resp = await fetch(`/api/repos/${encodeURIComponent(repoName)}/intro`);
                const data = await resp.json();
                const contentEl = document.getElementById('intro-content');

                if (!resp.ok || !data.cached) {
                  contentEl.innerHTML = `<div class="flex items-center justify-center py-6">
                    <span class="text-gray-400">${t('noSummary')}</span>
                  </div>`;
                  return;
                }

                const s = data.summary;
                // Build markdown text from structured summary
                let md = '';
                if (s.purpose) md += `## ${t('purpose') || 'Purpose'}\n\n${s.purpose}\n\n`;
                if (s.features && s.features.length) {
                  md += `## ${t('features') || 'Features'}\n\n${s.features.map(f => `- ${f}`).join('\n')}\n\n`;
                }
                if (s.value) md += `## ${t('value') || 'Value'}\n\n${s.value}\n\n`;
                if (s.target_users) md += `## ${t('targetUsers') || 'Target Users'}\n\n${s.target_users}\n\n`;
                if (data.generatedAt) {
                  md += `---\n*${t('generatedAt') || 'Generated at'}: ${new Date(data.generatedAt).toLocaleString()}*`;
                }

                // Render markdown using marked.js (already loaded in page)
                contentEl.innerHTML = `<div class="markdown-body">${marked.parse(md)}</div>`;
              } catch (e) {
                console.error('Failed to load intro:', e);
              }
            }

            async function loadRepoAuthors(repoName) {
              try {
                const resp = await fetch(`/api/repos/${encodeURIComponent(repoName)}/authors`);
                const data = await resp.json();
                const containerEl = document.getElementById('intro-authors-content');

                if (!resp.ok || !data.authors || !data.authors.length) {
                  if (containerEl) containerEl.classList.add('hidden');
                  return;
                }

                if (containerEl) containerEl.classList.remove('hidden');

                const html = data.authors.map(a => `
                  <div class="bg-gray-50 rounded-lg p-3 min-w-[200px]">
                    <div>
                      <div class="text-sm font-medium text-gray-800">${escHtml(a.name)}</div>
                      <div class="text-xs text-gray-500">@${escHtml(a.username)} · ${escHtml(a.role)}${a.contributions ? ' · ' + a.contributions + ' commits' : ''}</div>
                      ${a.bio ? `<div class="text-xs text-gray-400 mt-0.5">${escHtml(a.bio)}</div>` : ''}
                    </div>
                  </div>
                `).join('');

                containerEl.innerHTML = `<h3 class="text-base font-semibold text-gray-800 mb-3">${t('repoAuthors')}</h3><div class="flex gap-4 flex-wrap">${html}</div>`;
              } catch (e) {
                console.error('Failed to load authors:', e);
                const containerEl = document.getElementById('intro-authors-content');
                if (containerEl) containerEl.classList.add('hidden');
              }
            }

            function toggleRepoIntro() {
              const panel = document.getElementById('repo-intro-panel');
              if (!panel) return;

              if (panel.classList.contains('hidden')) {
                panel.classList.remove('hidden');
              } else {
                panel.classList.add('hidden');
              }
            }

            async function generateIntro(repoName) {
              // Confirm with user before executing agent
              const agentName = 'local agent';
              const confirmed = await showConfirm(
                `This will call the ${agentName} to analyze the README and generate a summary. Continue?`,
                'Confirm Generate Summary'
              );
              if (!confirmed) return;

              const contentEl = document.getElementById('intro-content');

              // Show loading state
              contentEl.innerHTML = '<div class="flex items-center justify-center py-6"><span class="text-gray-400">Generating summary via local agent...</span></div>';

              try {
                const resp = await fetch(`/api/repos/${encodeURIComponent(repoName)}/intro/generate`, { method: 'POST' });
                const data = await resp.json();

                if (!resp.ok) {
                  showToast(data.error || 'Failed to generate summary', 'error');
                  contentEl.innerHTML = `<div class="flex items-center justify-center py-6"><span class="text-red-400">${escHtml(data.error || 'Failed')}</span></div>`;
                  return;
                }

                // Refresh the intro display
                loadRepoIntro(repoName);
                showToast('Summary generated successfully');
              } catch (e) {
                showToast('Failed to generate summary: ' + e.message, 'error');
                contentEl.innerHTML = `<div class="flex items-center justify-center py-6"><span class="text-red-400">Error: ${escHtml(e.message)}</span></div>`;
              }
            }

            function closePromptModal() {
              const modal = document.getElementById('prompt-modal');
              modal.classList.remove('show');
              setTimeout(() => modal.classList.add('hidden'), 200);
            }

            async function copyPromptToClipboard() {
              const text = document.getElementById('prompt-content').textContent;
              try {
                await navigator.clipboard.writeText(text);
                showToast(t('promptCopied'));
              } catch (e) {
                // Fallback
                const textarea = document.createElement('textarea');
                textarea.value = text;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showToast(t('promptCopied'));
              }
            }

            // Close prompt modal when clicking outside
            document.addEventListener('click', (e) => {
              const promptModal = document.getElementById('prompt-modal');
              if (!promptModal.classList.contains('hidden') && e.target === promptModal) {
                closePromptModal();
              }
            });

            // Event delegation for All Skills filter buttons
            document.getElementById('skills-container').addEventListener('click', (e) => {
              const btn = e.target.closest('[data-filter]');
              if (btn) {
                allSkillsFilter = btn.dataset.filter;
                renderAllSkills();
              }
            });

            // Initialize repo URL input state (hint + button enable/disable).
            onRepoUrlInput();

            // Background refresh to get latest state (hasRemoteUpdates etc.)
            loadSkills();
            loadInstallDirs();
            checkUpdateStatus();
            checkAppVersion();
            loadSettings();
        
            // ---- UX enhancements (appended) ----

            // Prevent double-submits on async action buttons: while an action
            // is in flight the button is marked busy and ignores new clicks.
            function withBusyGuard(fn) {
              return function (...args) {
                const last = args[args.length - 1];
                const el = last && last.nodeType === 1 ? last : null;
                if (!el) return fn.apply(this, args);
                if (el.dataset.busy === '1') return;
                el.dataset.busy = '1';
                el.classList.add('btn-busy');
                return Promise.resolve(fn.apply(this, args)).finally(() => {
                  delete el.dataset.busy;
                  el.classList.remove('btn-busy');
                });
              };
            }
            for (const name of [
              'installSkill', 'uninstallSkill', 'installToDir', 'uninstallFromDir',
              'installAllSkills', 'uninstallAllSkills', 'syncAndReload',
              'syncOneRepo', 'addRepo', 'removeRepo', 'saveSettings',
              'addInstallDir', 'addInstallDirFromPanel', 'removeInstallDir',
              'runDiagnosis', 'generateIntro',
            ]) {
              if (typeof window[name] === 'function') {
                window[name] = withBusyGuard(window[name]);
              }
            }

            // Unified Escape handling with priority: prompt modal first,
            // then confirm/alert modals, finally the collapsible panels.
            document.addEventListener('keydown', (e) => {
              if (e.key !== 'Escape') return;
              const visible = (id) => {
                const el = document.getElementById(id);
                return el &&
                  !el.classList.contains('hidden') &&
                  el.classList.contains('show');
              };
              if (visible('prompt-modal')) { closePromptModal(); return; }
              if (visible('confirm-modal')) {
                document.getElementById('confirm-modal-cancel').click();
                return;
              }
              if (visible('alert-modal')) {
                document.getElementById('alert-modal-ok').click();
                return;
              }
              for (const id of ['settings-panel', 'install-dirs-panel']) {
                const el = document.getElementById(id);
                if (el) el.classList.add('hidden');
              }
              const versionMenu = document.getElementById('version-menu');
              if (versionMenu) versionMenu.classList.add('hidden');
            });

            // Accessible labels for icon-only buttons.
            document.getElementById('settings-wrap')
              .setAttribute('aria-label', t('settings'));
            document.querySelectorAll('button').forEach((btn) => {
              if (btn.textContent.trim() === '\u2715') {
                btn.setAttribute('aria-label', lang === 'zh' ? '关闭' : 'Close');
              }
            });
