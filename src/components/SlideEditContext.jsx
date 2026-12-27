import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'swaralaya_slide_edits_v1';

const SlideEditContext = createContext({
  editingSlide: null,
  startEdit: () => {},
  cancelEdit: () => {},
  saveEdit: () => {},
  getSlideEdits: () => ({}),
  saveSlideEdits: () => {},
});

export function SlideEditProvider({ children }) {
  const [editingSlide, setEditingSlide] = useState(null);
  const [editsBySlide, setEditsBySlide] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(editsBySlide));
    } catch {
      // ignore storage quota errors
    }
  }, [editsBySlide]);

  const startEdit = useCallback((slideNumber) => {
    setEditingSlide(slideNumber);
  }, []);

  const cancelEdit = useCallback(() => {
    setEditingSlide(null);
  }, []);

  const saveSlideEdits = useCallback((slideNumber, fieldMap) => {
    setEditsBySlide((prev) => ({
      ...prev,
      [String(slideNumber)]: fieldMap,
    }));
    setEditingSlide(null);
  }, []);

  const getSlideEdits = useCallback(
    (slideNumber) => editsBySlide[String(slideNumber)] || {},
    [editsBySlide]
  );

  return (
    <SlideEditContext.Provider
      value={{
        editingSlide,
        startEdit,
        cancelEdit,
        saveSlideEdits,
        getSlideEdits,
      }}
    >
      {children}
    </SlideEditContext.Provider>
  );
}

export function useSlideEdit() {
  return useContext(SlideEditContext);
}
