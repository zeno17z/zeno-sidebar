import type { Messages } from "./en";

export const zh: Messages = {
  animation: "滑动动画",
  shadow: "侧栏阴影",
  sidebar: { left: "左侧栏", right: "右侧栏" },
  toggle: {
    left: { open: "打开左侧栏", close: "收起左侧栏" },
    right: { open: "打开右侧栏", close: "收起右侧栏" },
  },
  pinButton: { left: "固定左侧栏", right: "固定右侧栏" },
  enabled: "自动弹出和收起",
  pinned: "固定打开",
  numeric: {
    triggerWidth: "靠边触发宽度（像素）",
    showDelay: "弹出延迟（毫秒）",
    hideDelay: "收起延迟（毫秒）",
    leaveMargin: "移出后保持打开的范围（像素）",
    animationDuration: "动画时长（毫秒）",
  },
  advanced: "高级",
  debug: "调试日志",
  reset: "恢复默认设置",
  resetQuestion: "把所有设置恢复成默认值？左右两侧的固定状态和记住的宽度也会一起清掉。",
  cancel: "取消",
  paused: "已暂停侧栏自动弹出和收起",
  resumed: "已恢复侧栏自动弹出和收起",
  saveFailed: "Zeno Sidebar 的设置没能保存。",
  issue: {
    structure: "没认出 Obsidian 原生侧栏的结构，这一侧的自动弹出和收起已停用。",
    geometry: "当前布局下侧栏没法浮在正文上面，这一侧的自动弹出和收起已停用。",
  },
  commands: {
    pause: "暂停或恢复自动弹出和收起",
    autoHide: { left: "开关左侧栏的自动弹出和收起", right: "开关右侧栏的自动弹出和收起" },
    pin: { left: "固定或取消固定左侧栏", right: "固定或取消固定右侧栏" },
    pinBoth: "固定两侧侧栏",
    unpinBoth: "取消固定两侧侧栏",
    collapse: "收起没固定的侧栏",
  },
};
