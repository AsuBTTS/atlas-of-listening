# 声之纪 · Atlas of Listening

交互式西方古典音乐史网站。平面排版为主，Three.js 的浮雕、音符和建筑织体融入版面。此快照基于已部署的 v14。

## 本地运行

无需安装依赖。在仓库根目录运行 `python -m http.server 8000 --directory dist`，然后打开 http://localhost:8000/ 。不要直接用 file:// 打开。远程机构录音需要网络，浏览器通常要求先点一次播放。

## 从哪里接手

- dist/index.html、poster.css、poster.mjs：当前入口、版式与交互。
- dist/plates.mjs、movements.mjs：时代视觉、章节、作曲家与曲目。
- dist/recordings.mjs、dist/music/：音频与录音来源。
- dist/poster-space.mjs、layout.mjs：Three.js 浮层与避让区域。
- dist/portraits.json、dist/portraits/、dist/art/：肖像来源、图像及贝九合唱剪影。
- dist/archive.html 是旧版，不是当前入口。modeling/renaissance.py 是 Blender 模型脚本。

## 给 GPT-6.3 Astra 的优化方向

先用桌面和手机尺寸跑一遍。保留以 2D 编辑式排版为主、半 3D 融入版面、按拍推进并自然过渡的结构。每个时代有自己的视觉语言，不做成一个共用的世界场景；肖像保持可见，3D 不遮挡肖像、标题或播放控制。不要变成资料卡堆叠。

优先检查切换作曲家时是否切到对应录音、站内连播和暂停是否可靠，以及移动端是否能实际起播。保留贝九众生纯黑 SVG、李斯特《b 小调奏鸣曲》Grandioso 与匈牙利第二尾声、马勒第二尾声、斯克里亚宾《狂喜之诗》约 18:52 起的高潮。没核实到可用音源的曲目留在延伸资料，不冒充可播放录音。保留第三方资产来源、许可与署名。

GitHub 仓库用于接手开发，不会自动修改现有私人站点或对外发布。

## v15 视觉更新

- 新增 `dist/chrome.mjs`：开场页（按钮同时解锁移动端音频）、幕号计数、标题逐字入场、拍数指示、光标光斑。它只做装饰，播放、滚动与避让仍在 poster.mjs。
- `dist/poster.css` 重写了界面外壳（顶栏 pill 控件与均衡器图标、底栏进度条、提示区、肖像标签、深色目录与侧栏曲目）；各幕版面变量沿用 v14。
- `dist/fonts/`：自托管的 Noto Serif SC（700/900）与 Inter 子集，按站内用字裁剪，解决 Windows 宋体没有粗体的问题。**改动文案后若出现缺字，运行 `python tools/subset-fonts.py` 重新子集化**（字体为 SIL OFL 1.1，见 fonts/LICENSE.txt）。
- 开场页每个浏览器会话只出现一次（sessionStorage `atlas-intro`）。

## 可选存档录音

《第二匈牙利狂想曲》的全曲旧档不在当前站内播放队列；当前页面使用的尾声文件仍在 dist/music/ 中，可以直接播放。全曲录音按原字节分卷保存在 archive/liszt-rhapsody2/。若要恢复旧档文件，运行 `python restore-archive.py`；脚本会先校验 SHA-256 再写入原位置。
