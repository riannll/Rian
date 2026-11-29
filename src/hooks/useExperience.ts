import { useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@rian:activity_xp_v1';
export const XP = { correctAnswer: 10, completedLesson: 50, correctReview: 5, perLevel: 100 } as const;

export function useExperience(completedCount: number) {
  const [activityXp, setActivityXp] = useState(0);
  const [xpLoaded, setXpLoaded] = useState(false);
  const [xpError, setXpError] = useState<string | null>(null);
  const latest = useRef(0);
  const queue = useRef<Promise<void>>(Promise.resolve());
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        const value: unknown = raw === null ? 0 : JSON.parse(raw);
        if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) {
          throw new Error('Invalid XP');
        }
        if (active) {
          latest.current = value;
          setActivityXp(value);
          setXpLoaded(true);
        }
      } catch {
        if (active) setXpError('Não foi possível carregar o XP. Reinicie o aplicativo.');
      }
    }
    void load();
    return () => { active = false; };
  }, []);

  function persist(value: number) {
    queue.current = queue.current.then(async () => {
      try {
        await AsyncStorage.setItem(KEY, JSON.stringify(value));
        setXpError(null);
      } catch {
        setXpError('Não foi possível salvar o XP. Tente salvar novamente.');
      }
    });
  }
  function addXp(amount: number) {
    if (!xpLoaded || !Number.isSafeInteger(amount) || amount <= 0) return;
    const next = latest.current + amount;
    if (!Number.isSafeInteger(next)) return;
    latest.current = next;
    setActivityXp(next);
    persist(next);
  }
  function retryXpSave() {
    if (xpLoaded) persist(latest.current);
  }
  // O bônus vem das conclusões já persistidas: repetir uma lição não duplica o bônus.
  const totalXp = activityXp + completedCount * XP.completedLesson;
  const level = Math.floor(totalXp / XP.perLevel) + 1;
  const levelXp = totalXp % XP.perLevel;
  return { totalXp, level, levelXp, xpLoaded, xpError, addXp, retryXpSave };
}
