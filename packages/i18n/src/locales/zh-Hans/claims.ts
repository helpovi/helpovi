import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "已确认",
  script: "由脚本完成，服务未确认",
  unconfirmed: "未确认",
  title: {
    proven: "记录显示已完成",
    script: "服务没有确认",
    unconfirmed: "记录中看不到",
  },
  explain: {
    proven: "{{name}} 执行了这些调用，并且都成功了。",
    script: "{{name}} 用了脚本或网页。它运行了，但服务本身没有说事情已经办成。",
    unconfirmed: "{{name}} 说事情已办成，但没有任何成功的调用能证明。",
  },
  said: "{{name}} 的说法",
  open: "在 {{site}} 打开",
  number: "编号：{{number}}",
  check: "核实",
  ask: "到服务里亲自看看这件事是否真的办成了，然后告诉我结果。在弄清楚之前不要再做一次：\n\n{{words}}",
  nobodyChecked: "没有人核实过。",
};
