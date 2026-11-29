import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { emptyStreak, localDay, parseStreak, recordDay, visibleStreak, type StreakData } from '../services/streak';

const KEY = '@rian:streak_v1';

export function useStreak() {
  const [data, setData] = useState<StreakData>(emptyStreak);
  const [today, setToday] = useState(() => localDay());
  const [streakLoaded, setStreakLoaded] = useState(false);
  const [streakError, setStreakError] = useState<string | null>(null);
  const latest = useRef<StreakData>(emptyStreak);
  const queue = useRef<Promise<void>>(Promise.resolve());
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const saved = parseStreak(await AsyncStorage.getItem(KEY));
        if (active) { latest.current = saved; setData(saved); setStreakLoaded(true); }
      } catch {
        if (active) setStreakError('Não foi possível carregar sua sequência. Reinicie o aplicativo.');
      }
    }
    void load();
    const refresh = () => setToday(localDay());
    const timer = setInterval(refresh, 30000);
    const subscription = AppState.addEventListener('change', state => { if (state === 'active') refresh(); });
    return () => { active = false; clearInterval(timer); subscription.remove(); };
  }, []);

  function persist(value: StreakData) {
    queue.current = queue.current.then(async () => {
      try { await AsyncStorage.setItem(KEY, JSON.stringify(value)); setStreakError(null); }
      catch { setStreakError('Não foi possível salvar sua sequência. Tente novamente.'); }
    });
  }
  function registerStudy() {
    if (!streakLoaded) return;
    const day = localDay();
    setToday(day);
    const next = recordDay(latest.current, day);
    if (next === latest.current) return;
    latest.current = next;
    setData(next);
    persist(next);
  }
  function retryStreakSave() { if (streakLoaded) persist(latest.current); }
  return { streakLoaded, streakError, registerStudy, retryStreakSave, currentStreak: visibleStreak(data, today), bestStreak: data.best, studiedToday: data.lastDay === today };
}
