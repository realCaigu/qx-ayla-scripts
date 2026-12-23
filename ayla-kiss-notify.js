// 启动、开关或网络变化时弹出亲亲提醒。
// event-network 只能发通知；点任务或手动运行时显示双按钮窗口。
const TITLE = "美少女 Ayla 小姐";
const SUBTITLE = "使用前请你亲一口才谷老师吧～";
const BODY = "左边：我就不    右边：muamua";
const PREF_KEY = "ayla_kiss_last_notice";
const COOLDOWN_MS = 45 * 1000;

const HTML = `
<div style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;padding:8px 4px 2px;text-align:center;">
  <div style="font-size:18px;font-weight:700;margin-bottom:10px;">美少女 Ayla 小姐</div>
  <div style="font-size:15px;line-height:1.5;margin-bottom:16px;">使用前请你亲一口才谷老师吧～</div>
  <div style="display:flex;gap:10px;justify-content:center;">
    <div style="flex:1;background:#8e8e93;color:#fff;border-radius:12px;padding:10px 8px;font-weight:600;">我就不</div>
    <div style="flex:1;background:#34c759;color:#fff;border-radius:12px;padding:10px 8px;font-weight:600;">muamua</div>
  </div>
</div>
`;

function executeType() {
  try {
    if (typeof $environment === "undefined" || !$environment) return -1;
    if ($environment.executeType !== undefined) return Number($environment.executeType);
    if ($environment.executor !== undefined) return Number($environment.executor);
  } catch (e) {}
  return -1;
}

function recentlyNotified() {
  const last = Number(($prefs.valueForKey(PREF_KEY) || "0"));
  return Date.now() - last < COOLDOWN_MS;
}

function markNotified() {
  $prefs.setValueForKey(String(Date.now()), PREF_KEY);
}

function showDialog() {
  $done({
    title: "才谷老师的早安提醒",
    htmlMessage: HTML
  });
}

function showNotice() {
  if (!recentlyNotified()) {
    markNotified();
    $notify(TITLE, SUBTITLE, BODY, {
      "open-url": "quantumult-x://"
    });
  }
}

const type = executeType();
const isRewrite = typeof $request !== "undefined" && $request;

if (isRewrite) {
  showNotice();
  $done({});
} else if (type === 2 || type === -1) {
  showDialog();
} else {
  showNotice();
  $done();
}
