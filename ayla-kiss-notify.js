// 每次 Quantumult X 隧道启动或网络变化时提醒。
// 系统通知本身没有左右双按钮；点通知后可再打开双按钮窗口。
const title = "美少女 Ayla 小姐";
const body = "使用前请你亲一口才谷老师吧～";

$notify(title, "左边：我就不    右边：muamua", body, {
  "open-url": "quantumult-x://"
});

$done();
