import { useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { emptyAchievements, evaluate, parseAchievements, type AchievementData, type Metrics } from '../services/achievements';
const KEY = '@rian:achievements_v1';
export function useAchievements(metrics: Metrics, metricsLoaded: boolean) {
  const [data, setData] = useState(emptyAchievements);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const latest = useRef(emptyAchievements);
  const queue = useRef<Promise<void>>(Promise.resolve());
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(KEY).then(raw => {
      const saved = parseAchievements(raw);
      if (active) { latest.current = saved; setData(saved); setLoaded(true); }
    }).catch(() => { if (active) setError('Não foi possível carregar conquistas. Reinicie o aplicativo.'); });
    return () => { active = false; };
  }, []);
  function persist(next: AchievementData) {
    queue.current = queue.current.then(async () => {
      try { await AsyncStorage.setItem(KEY, JSON.stringify(next)); setError(null); }
      catch { setError('Não foi possível salvar conquistas. Tente novamente.'); }
    });
  }
  function commit(next: AchievementData) {
    latest.current = next; setData(next); persist(next);
  }
  useEffect(() => {
    if (!loaded || !metricsLoaded) return;
    const next = evaluate(latest.current, metrics);
    if (next !== latest.current) commit(next);
  }, [loaded, metricsLoaded, metrics.completed, metrics.xp, metrics.bestStreak]);
  function recordPerfect() {
    if (loaded && !latest.current.perfect) commit(evaluate({ ...latest.current, perfect: true }, metrics));
  }
  function recordCorrectReview() {
    if (loaded) commit(evaluate({ ...latest.current, correctReviews: latest.current.correctReviews + 1 }, metrics));
  }
  return { data, loaded, error, recordPerfect, recordCorrectReview, retrySave: () => { if (loaded) persist(latest.current); } };
}
