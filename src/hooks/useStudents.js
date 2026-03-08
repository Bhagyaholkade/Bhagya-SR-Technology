import { useState, useCallback, useEffect } from "react";
import { initialStudents } from "../data/initialStudents";

const LS_KEY = "srt_students";
const LS_ID_KEY = "srt_next_id";

function loadStudents() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return initialStudents;
}

function loadNextId(students) {
  try {
    const raw = localStorage.getItem(LS_ID_KEY);
    if (raw) return parseInt(raw, 10);
  } catch (_) {}
  return Math.max(...students.map((s) => s.id), 0) + 1;
}

export function useStudents() {
  const [students, setStudents] = useState(loadStudents);
  const [loading, setLoading] = useState(false);
  const [nextId, setNextId] = useState(() => loadNextId(loadStudents()));

  // Persist to localStorage whenever students change
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(students));
    } catch (_) {}
  }, [students]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_ID_KEY, String(nextId));
    } catch (_) {}
  }, [nextId]);

  const simulateLoad = (fn) => {
    setLoading(true);
    setTimeout(() => {
      fn();
      setLoading(false);
    }, 600);
  };

  const addStudent = useCallback((data) => {
    simulateLoad(() => {
      setStudents((prev) => {
        const id = loadNextId(prev);
        setNextId(id + 1);
        return [...prev, { ...data, id }];
      });
    });
  }, []);

  const updateStudent = useCallback((id, data) => {
    simulateLoad(() => {
      setStudents((prev) =>
        prev.map((s) => (s.id === id ? { ...s, ...data } : s))
      );
    });
  }, []);

  const deleteStudent = useCallback((id) => {
    simulateLoad(() => {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    });
  }, []);

  const resetStudents = useCallback(() => {
    simulateLoad(() => {
      setStudents(initialStudents);
      setNextId(initialStudents.length + 1);
      localStorage.removeItem(LS_KEY);
      localStorage.removeItem(LS_ID_KEY);
    });
  }, []);

  return { students, loading, addStudent, updateStudent, deleteStudent, resetStudents };
}
