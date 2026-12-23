// 启动、开关、网络变化或定时补提醒时发出亲亲通知。
// 只有点「亲一口才谷老师」任务时才显示双按钮窗口。
const TITLE = "美少女 Ayla 小姐";
const SUBTITLE = "使用前请你亲一口才谷老师吧～";
const BODY = "左边：我就不    右边：muamua";
const PREF_KEY = "ayla_kiss_last_notice";
const COOLDOWN_MS = 90 * 1000;

function executeType() {
  try {
    if (typeof $environment === "undefined" || !$environment) return null;
    if ($environment.executeType !== undefined && $environment.executeType !== null) {
      return Number($environment.executeType);
    }
    if ($environment.executor !== undefined && $environment.executor !== null) {
      return Number($environment.executor);
    }
  } catch (e) {}
  return null;
}

function recentlyNotified() {
  const last = Number(($prefs.valueForKey(PREF_KEY) || "0"));
  return Date.now() - last < COOLDOWN_MS;
}

function markNotified() {
  $prefs.setValueForKey(String(Date.now()), PREF_KEY);
}

function showNotice() {
  if (!recentlyNotified()) {
    markNotified();
    $notify(TITLE, SUBTITLE, BODY, {
      "open-url": "quantumult-x://",
      "sound": true
    });
  }
}

const type = executeType();
const isRewrite = typeof $request !== "undefined" && $request;

// 自动场景一律发通知。旧逻辑在拿不到触发类型时会改走弹窗，
// event-network 不支持弹窗，结果就是手机上什么都不出现。
if (isRewrite) {
  showNotice();
  $done({});
} else if (type === 2) {
  $done({
    title: "才谷老师的早安提醒",
    htmlMessage: `
<div style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;padding:8px 4px 2px;text-align:center;">
  <div style="font-size:18px;font-weight:700;margin-bottom:10px;">美少女 Ayla 小姐</div>
  <div style="font-size:15px;line-height:1.5;margin-bottom:16px;">使用前请你亲一口才谷老师吧～</div>
  <div style="display:flex;gap:10px;justify-content:center;">
    <div style="flex:1;background:#8e8e93;color:#fff;border-radius:12px;padding:10px 8px;font-weight:600;">我就不</div>
    <div style="flex:1;background:#34c759;color:#fff;border-radius:12px;padding:10px 8px;font-weight:600;">muamua</div>
  </div>
</div>
`
  });
} else {
  showNotice();
  $done();
}
