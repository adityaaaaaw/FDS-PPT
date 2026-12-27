import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useSlideEdit } from './SlideEditContext.jsx';

const EDITABLE_SELECTOR = 'h1, h2, h3, h4, p, li';

function isProtectedElement(el) {
  if (!el) return true;
  if (el.closest('svg, canvas, pre, code, .code-card, .code-modal, .d3-tooltip, .slide-edit-toolbar, nav, .deck-nav')) {
    return true;
  }
  if (el.matches('button') || el.closest('.cta-btn, .nav-btn, .code-expand-btn, .tab-pill')) {
    return true;
  }
  return false;
}

export default function SlideLayout({ slideNumber, theme = 'dark', children }) {
  const innerRef = useRef(null);
  const snapshotRef = useRef({});
  const { editingSlide, startEdit, cancelEdit, saveSlideEdits, getSlideEdits } = useSlideEdit();
  const isEditing = editingSlide === slideNumber;

  // Apply persisted edits whenever the slide mounts or updates
  useEffect(() => {
    const root = innerRef.current;
    if (!root || isEditing) return;

    const saved = getSlideEdits(slideNumber);
    const nodes = root.querySelectorAll(EDITABLE_SELECTOR);
    nodes.forEach((node, idx) => {
      if (isProtectedElement(node)) return;
      const key = `el_${idx}`;
      if (Object.prototype.hasOwnProperty.call(saved, key)) {
        node.innerHTML = saved[key];
      }
      node.removeAttribute('contenteditable');
      node.removeAttribute('data-swaralaya-edit-key');
      node.classList.remove('editable-active');
    });
  }, [slideNumber, isEditing, getSlideEdits]);

  // Enable / disable contentEditable cleanly
  useEffect(() => {
    const root = innerRef.current;
    if (!root || !isEditing) return;

    const snapshot = {};
    const nodes = root.querySelectorAll(EDITABLE_SELECTOR);
    nodes.forEach((node, idx) => {
      if (isProtectedElement(node)) return;
      const key = `el_${idx}`;
      snapshot[key] = node.innerHTML;
      node.setAttribute('contenteditable', 'true');
      node.setAttribute('suppressContentEditableWarning', 'true');
      node.setAttribute('data-swaralaya-edit-key', key);
      node.classList.add('editable-active');
    });
    snapshotRef.current = snapshot;
  }, [isEditing]);

  const handleSave = () => {
    const root = innerRef.current;
    if (!root) {
      cancelEdit();
      return;
    }
    const existing = { ...getSlideEdits(slideNumber) };
    const nodes = root.querySelectorAll('[data-swaralaya-edit-key]');
    nodes.forEach((node) => {
      const key = node.getAttribute('data-swaralaya-edit-key');
      existing[key] = node.innerHTML;
      node.removeAttribute('contenteditable');
      node.removeAttribute('data-swaralaya-edit-key');
      node.classList.remove('editable-active');
    });
    saveSlideEdits(slideNumber, existing);
  };

  const handleCancel = () => {
    const root = innerRef.current;
    if (root) {
      const nodes = root.querySelectorAll('[data-swaralaya-edit-key]');
      nodes.forEach((node) => {
        const key = node.getAttribute('data-swaralaya-edit-key');
        if (Object.prototype.hasOwnProperty.call(snapshotRef.current, key)) {
          node.innerHTML = snapshotRef.current[key];
        }
        node.removeAttribute('contenteditable');
        node.removeAttribute('data-swaralaya-edit-key');
        node.classList.remove('editable-active');
      });
    }
    cancelEdit();
  };

  return (
    <motion.section
      key={slideNumber}
      className={`slide-layout slide-num-${slideNumber} ${theme === 'light' ? 'slide-light-theme' : ''}`}
      initial={{ opacity: 0, y: 18, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.99 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`Slide ${slideNumber}`}
    >
      {/* Top-right Edit Toolbar (controls only appear when EDIT is active) */}
      <div className="slide-edit-toolbar" aria-label="Slide text edit controls">
        {!isEditing ? (
          <button
            type="button"
            className="edit-trigger-btn"
            onClick={() => startEdit(slideNumber)}
            title="Edit text on this slide"
          >
            EDIT
          </button>
        ) : (
          <div className="edit-active-group">
            <span className="edit-mode-hint">Editing Slide {String(slideNumber).padStart(2, '0')}</span>
            <button
              type="button"
              className="edit-save-btn"
              onClick={handleSave}
              title="Save edited text"
              aria-label="Save changes"
            >
              ✓ TICK
            </button>
            <button
              type="button"
              className="edit-cancel-btn"
              onClick={handleCancel}
              title="Cancel editing and restore previous text"
              aria-label="Cancel changes"
            >
              ✕ CROSS
            </button>
          </div>
        )}
      </div>

      <div className="slide-inner" ref={innerRef}>
        {children}
      </div>
    </motion.section>
  );
}
