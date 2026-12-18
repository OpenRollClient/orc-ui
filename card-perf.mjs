import assert from 'node:assert/strict';

const SAMPLE_COUNT = 5;
const TRAJECTORY_STEPS = 24;
const SETTLE_MS = 850;
const EXIT_GAP = 24;
const METRIC_NAMES = ['ScriptDuration', 'TaskDuration'];

function median(values) {
  assert.ok(values.length > 0, 'Cannot compute a median without samples');
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
}

async function readMetrics(cdp) {
  const response = await cdp.send('Performance.getMetrics');
  assert.ok(
    response && Array.isArray(response.metrics),
    'Performance.getMetrics returned malformed metrics',
  );

  const metrics = new Map();
  for (const metric of response.metrics) {
    if (metric && typeof metric.name === 'string') {
      metrics.set(metric.name, metric.value);
    }
  }

  const result = {};
  for (const name of METRIC_NAMES) {
    assert.ok(metrics.has(name), `Missing CDP performance metric: ${name}`);
    const value = metrics.get(name);
    assert.ok(Number.isFinite(value), `Non-finite CDP performance metric: ${name}`);
    result[name] = value;
  }
  return result;
}

async function buildTrajectory(page) {
  const card = page.locator('#card');
  await card.waitFor({ state: 'visible' });

  const box = await card.boundingBox();
  assert.ok(
    box &&
      [box.x, box.y, box.width, box.height].every(Number.isFinite) &&
      box.width > 0 &&
      box.height > 0,
    '#card must have a non-empty, finite bounding box',
  );

  const y = box.y + box.height / 2
  const exit = { x: box.x - EXIT_GAP, y }
  assert.ok(exit.x > 0, 'Fixture needs space to move off card')
  return {
    start: { x: box.x + box.width * 0.2, y },
    end: { x: box.x + box.width * 0.8, y },
    exit,
  }
}
async function runTrajectory(page, trajectory) {
  const { start, end, exit } = trajectory;
  await page.mouse.move(start.x, start.y);
  await page.mouse.move(end.x, end.y, { steps: TRAJECTORY_STEPS });
  await page.mouse.move(exit.x, exit.y);
  await page.waitForTimeout(SETTLE_MS);
}

export async function profileCard(page) {
  assert.ok(
    page && page.mouse && typeof page.mouse.move === 'function',
    'A Playwright page with a mouse is required',
  );

  const trajectory = await buildTrajectory(page);
  const cdp = await page.context().newCDPSession(page);

  try {
    await cdp.send('Performance.enable');

    // Warm up the card interaction before recording any metric deltas.
    await runTrajectory(page, trajectory);

    const raw = [];
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const before = await readMetrics(cdp);
      await runTrajectory(page, trajectory);
      const after = await readMetrics(cdp);

      const scriptDurationMs =
        (after.ScriptDuration - before.ScriptDuration) * 1000;
      const taskDurationMs =
        (after.TaskDuration - before.TaskDuration) * 1000;

      assert.ok(
        Number.isFinite(scriptDurationMs),
        `Non-finite ScriptDuration delta on sample ${index + 1}`,
      );
      assert.ok(
        Number.isFinite(taskDurationMs),
        `Non-finite TaskDuration delta on sample ${index + 1}`,
      );

      raw.push({ scriptDurationMs, taskDurationMs });
    }

    assert.equal(raw.length, SAMPLE_COUNT, 'Unexpected sample count');

    const scriptSamples = raw.map((sample) => sample.scriptDurationMs);
    const taskSamples = raw.map((sample) => sample.taskDurationMs);
    assert.ok(
      scriptSamples.every(Number.isFinite) && taskSamples.every(Number.isFinite),
      'Raw metrics must be finite',
    );

    const medianScriptDurationMs = median(scriptSamples);
    const medianTaskDurationMs = median(taskSamples);
    assert.ok(
      Number.isFinite(medianScriptDurationMs) &&
        Number.isFinite(medianTaskDurationMs),
      'Median metrics must be finite',
    );

    return {
      raw,
      median: {
        scriptDurationMs: medianScriptDurationMs,
        taskDurationMs: medianTaskDurationMs,
      },
    };
  } finally {
    try {
      await cdp.detach();
    } catch {
      // Preserve the profiling result or the primary error.
    }
  }
}
