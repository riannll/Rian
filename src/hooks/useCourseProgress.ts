import { useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isLessonId, type LessonId } from '../data/lessonContent';
import { curriculum } from '../data/curriculum';

const KEY = '@rian:completed_lessons_v1';
export const PASS_THRESHOLD = 0.8;

export function useCourseProgress() {
  const [completed, setCompleted] = useState<LessonId[]>([]);
  const [courseLoaded, setCourseLoaded] = useState(false);
  const [courseError, setCourseError] = useState<string | null>(null);
  const saving = useRef(false);
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        const data: unknown = raw === null ? [] : JSON.parse(raw);
        if (!Array.isArray(data) || !data.every(id => typeof id === 'string' && isLessonId(id))) {
          throw new Error('Invalid course progress');
        }
        if (active) {
          setCompleted([...new Set<LessonId>(data)]);
          setCourseLoaded(true);
        }
      } catch {
        if (active) setCourseError('Não foi possível carregar as lições concluídas. Reinicie o aplicativo.');
      }
    }
    void load();
    return () => { active = false; };
  }, []);

  function isUnlocked(id: LessonId): boolean {
    const index = curriculum.findIndex(item => item.id === id);
    if (index < 0 || !curriculum[index].available) return false;
    return completed.includes(id) || curriculum.slice(0, index).every(item =>
      isLessonId(item.id) && completed.includes(item.id));
  }

  async function completeLesson(id: LessonId): Promise<boolean> {
    if (!courseLoaded || !isUnlocked(id) || saving.current) return false;
    if (completed.includes(id)) return true;
    saving.current = true;
    try {
      const next = [...completed, id];
      await AsyncStorage.setItem(KEY, JSON.stringify(next));
      setCompleted(next);
      setCourseError(null);
      return true;
    } catch {
      setCourseError('Não foi possível salvar a conclusão. Tente novamente.');
      return false;
    } finally {
      saving.current = false;
    }
  }
  return { completed, courseLoaded, courseError, isUnlocked, completeLesson };
}
