import { restoreGame } from './game.mjs?v=3';

const CLOUD_KEY = 'rubezh_campaign_v1';
const CLOUD_LIMIT = 4096;

function parseEntry(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed?.save === 'string' && Number.isSafeInteger(parsed.updatedAt)
      && parsed.updatedAt >= 0 && restoreGame(parsed.save)) {
      return { save: parsed.save, updatedAt: parsed.updatedAt };
    }
    if (restoreGame(raw)) return { save: raw, updatedAt: 0 };
  } catch {
    return null;
  }
  return null;
}

function cloudRequest(start, timeout) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('CloudStorage timeout')), timeout);
    const done = (error, result) => {
      clearTimeout(timer);
      if (error) reject(error);
      else resolve(result);
    };
    try {
      start(done);
    } catch (error) {
      done(error);
    }
  });
}

export function createSaveStore({
  local, localKey, cloud, cloudExpected = Boolean(cloud), onStatus = () => {}, clock = Date.now, timeout = 2200,
}) {
  let latest;
  let queued;
  let sending = false;
  let canSync = false;
  let localOk = Boolean(local);

  function report(status) {
    onStatus(status ?? (localOk ? (cloudExpected ? 'local-fallback' : 'local') : 'unavailable'));
  }

  function readLocal() {
    try {
      return parseEntry(local?.getItem(localKey));
    } catch {
      localOk = false;
      return null;
    }
  }

  function cache(entry) {
    try {
      if (local) local.setItem(localKey, JSON.stringify(entry));
    } catch {
      localOk = false;
    }
  }

  async function flush() {
    if (!canSync || sending || !queued) return;
    sending = true;
    try {
      while (queued) {
        const value = JSON.stringify(queued);
        queued = null;
        if (value.length > CLOUD_LIMIT) throw new Error('CloudStorage limit exceeded');
        const saved = await cloudRequest((done) => cloud.setItem(CLOUD_KEY, value, done), timeout);
        if (!saved) throw new Error('CloudStorage rejected save');
      }
      report('cloud');
    } catch {
      canSync = false;
      report();
    } finally {
      sending = false;
    }
  }

  return {
    async load() {
      latest = readLocal();
      if (cloud) {
        report('syncing');
        try {
          const value = await cloudRequest((done) => cloud.getItem(CLOUD_KEY, done), timeout);
          const remote = parseEntry(value);
          if (value && !remote) throw new Error('Unsupported cloud save');
          canSync = true;
          if (remote && (!latest || remote.updatedAt >= latest.updatedAt)) {
            latest = remote;
            cache(remote);
          } else if (latest) {
            queued = latest;
            void flush();
            return latest.save;
          }
          report('cloud');
        } catch {
          report();
        }
      } else {
        report();
      }
      return latest?.save ?? null;
    },

    put(save) {
      if (save === latest?.save) return;
      latest = { save, updatedAt: Math.max(clock(), (latest?.updatedAt ?? 0) + 1) };
      cache(latest);
      if (canSync) {
        queued = latest;
        report('syncing');
        void flush();
      } else {
        report();
      }
    },
  };
}
