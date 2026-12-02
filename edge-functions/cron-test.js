// 测试：EdgeOne 定时任务（edgeone.json schedules）是否在 Pages 项目里生效。
// 被定时触发时向 webhook.site 发一个 POST，收到即证明定时触发有效。
// 测试完即删，不要留在线上。
export const onRequest = async (context) => {
  const hook = 'https://webhook.site/64180431-3b34-4a56-ab27-a598f5000298';
  try {
    await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source: 'edgeone-schedule-test', at: new Date().toISOString() }),
    });
    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: String(e) }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};
