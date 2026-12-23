// 点任务后显示双按钮样式窗口。
// Quantumult X 的 htmlMessage 主要用于展示，按钮点击无法像系统对话框那样回传结果。
const html = `
<div style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;padding:8px 4px 2px;text-align:center;">
  <div style="font-size:18px;font-weight:700;margin-bottom:10px;">美少女 Ayla 小姐</div>
  <div style="font-size:15px;line-height:1.5;margin-bottom:16px;">使用前请你亲一口才谷老师吧～</div>
  <div style="display:flex;gap:10px;justify-content:center;">
    <div style="flex:1;background:#8e8e93;color:#fff;border-radius:12px;padding:10px 8px;font-weight:600;">我就不</div>
    <div style="flex:1;background:#34c759;color:#fff;border-radius:12px;padding:10px 8px;font-weight:600;">muamua</div>
  </div>
</div>
`;

$done({
  title: "才谷老师的早安提醒",
  htmlMessage: html
});
