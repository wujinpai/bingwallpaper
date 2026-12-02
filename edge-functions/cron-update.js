// EdgeOne 定时触发更新：调 GitHub API 触发 update-archive 工作流（workflow_dispatch）。
// 由 edgeone.json 的 schedules 按北京时间定时触发（GET 方法；POST 调 edge-function 会挂起）。
// GitHub token 存在 EdgeOne 环境变量 GITHUB_TOKEN 里，不进仓库。
// 工作流跑起来后自己抓 Bing、提交归档、EdgeOne 自动重建，和 GitHub cron 那条路完全一样，
// 只是触发器从 GitHub 的 cron 换成了 EdgeOne 的 schedules（实测准时，不拖几小时）。
export const onRequest = async (context) => {
  const token = (context.env && context.env.GITHUB_TOKEN) || '';
  if (!token) {
    return new Response(JSON.stringify({ ok: false, error: 'GITHUB_TOKEN not set' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const res = await fetch('https://api.github.com/repos/wujinpai/bingwallpaper/actions/workflows/update-archive.yml/dispatches', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'User-Agent': 'bingwallpaper-edgeone-cron',
    },
    body: JSON.stringify({ ref: 'main' }),
  });
  const text = await res.text();
  return new Response(JSON.stringify({ ok: res.ok, status: res.status, body: text.slice(0, 200) }), {
    status: res.ok ? 200 : 500,
    headers: { 'Content-Type': 'application/json' },
  });
};
