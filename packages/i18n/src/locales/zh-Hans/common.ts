import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "重试",
  copyFailed: "复制失败，请选中后自行复制。",
  loadFailed: "页面的部分内容加载失败。",
  refreshFailed: "刷新失败，看到的内容可能不是最新的。",
  ownerOnly: "只有所有者可以打开。如果需要，请找所有者。",
  loading: "加载中…",
  refreshing: "正在重新加载页面…",
  back: "返回",
  previousPicture: "上一张图片",
  nextPicture: "下一张图片",
  pictureOf: "{{at}}/{{count}}",
  close: "关闭",
  fullScreen: "全屏",
  print: "打印或存为 PDF",
  search: "搜索",
  noMatch: "没有找到与“{{query}}”匹配的内容",
  serverDays: "这里的日期以服务器时间为准（{{zone}}）。",
  colour: {
    system: "打开取色器",
    label: "自定义颜色，hex 或 rgb 格式",
    placeholder: "自定义，例如 #0ea5e9",
    invalid: "请按 #0ea5e9 或 rgb(14, 165, 233) 的格式填写颜色。",
  },
  time: {
    hour: "小时",
    minute: "分钟",
    half: "上午或下午",
  },
  date: {
    previousMonth: "上个月",
    nextMonth: "下个月",
  },
};
