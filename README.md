# Zeno Sidebar

鼠标靠近窗口左右边缘时，Obsidian 原生的侧栏会浮在正文上面弹出来，移开就收回去，正文不会被挤动。左右两侧可以分别设置、分别固定。只支持桌面版。

这是 [nonkuri/obsidian-auto-hide-sidebars](https://github.com/nonkuri/obsidian-auto-hide-sidebars)（Auto Hide Sidebars，MIT 许可）的改版，弹出、收起、拖宽这些核心功能都来自原插件，感谢原作者。

## 和原插件的区别

- 能和 [Quick Explorer](https://github.com/pjeby/quick-explorer) 一起用。窗口没有标题栏时，Quick Explorer 会把文件路径放进底部状态栏，原插件（0.1.1）会把它当成窗口顶边，侧栏高度变成 0，靠边也不弹出。
- 设置、命令和提示有中文，跟随 Obsidian 的界面语言；英文和日文保留。
- 插件标识是 `zeno-sidebar`，和原插件互不覆盖。两个不要同时启用。

## 安装

需要 Obsidian 桌面版 1.15.1 或更高。

1. 按下面的「开发」构建出 `main.js`。
2. 把 `main.js`、`manifest.json`、`styles.css` 放进库里的 `.obsidian/plugins/zeno-sidebar/`。
3. 在「设置 → 第三方插件」里刷新列表，启用 Zeno Sidebar。

从原插件换过来，可以把原来的 `data.json` 一起复制过去，设置格式相同。

## 使用

- **左侧**：鼠标移到窗口左边缘，默认离边 20 像素以内，宽度可以在设置里改。停在图标栏的按钮上不会弹出。
- **右侧**：鼠标移到窗口右边缘，默认同样是 20 像素以内。正文滚动条所在的那几像素留给滚动条，触发范围从滚动条旁边算起。
- **固定**：点侧栏顶部的图钉，它就一直开着；再点一次取消。
- **宽度**：拖侧栏边缘，松手后会记住。
- **让侧栏占位、不浮在正文上**：关掉那一侧的「自动弹出和收起」，再用 Obsidian 自带的按钮打开。

命令面板里可以暂停或恢复自动弹出、固定或取消固定某一侧、收起没固定的侧栏。

## 开发

需要 Node.js 24。

```sh
npm ci
npm run check
```

`npm run check` 依次跑代码检查、单元测试和构建。[规格说明](docs/specification.md)和[实机测试步骤](docs/verification.md)是原作者写的日文文档；实机测试用独立的测试库，不要在日常使用的库里跑。

## 许可

[MIT](LICENSE)
