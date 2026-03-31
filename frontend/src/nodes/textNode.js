// textNode.js — Part 3: auto-resize + dynamic {{variable}} handles

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

const VAR_REGEX = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;

function extractVars(text) {
  const vars = [];
  let match;
  const re = new RegExp(VAR_REGEX.source, 'g');
  while ((match = re.exec(text)) !== null) {
    if (!vars.includes(match[1])) vars.push(match[1]);
  }
  return vars;
}

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  const variables = extractVars(text);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  const handleChange = (e) => {
    const val = e.target.value;
    setText(val);
    updateNodeField(id, 'text', val);
  };

  // Dynamic width: base 200px + extra for long lines
  const longestLine = text.split('\n').reduce((max, l) => Math.max(max, l.length), 0);
  const nodeWidth = Math.max(200, Math.min(480, longestLine * 7.5 + 48));

  return (
    <div
      style={{
        width: nodeWidth,
        background: '#1e293b',
        border: '1px solid #334155',
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
        transition: 'width 0.15s ease',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: '#f59e0b',
          padding: '8px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
        }}
      >
        <span style={{ fontSize: '14px' }}>📝</span>
        <span style={{ fontSize: '12px', fontWeight: '700', color: '#fff', letterSpacing: '0.03em' }}>
          Text
        </span>
      </div>

      {/* Textarea */}
      <div style={{ padding: '10px 12px' }}>
        <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8' }}>
          Content
        </label>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleChange}
          rows={1}
          placeholder="Type text or use {{variable}}"
          style={{
            marginTop: '4px',
            width: '100%',
            background: '#0f172a',
            border: '1px solid #334155',
            borderRadius: '5px',
            color: '#e2e8f0',
            fontSize: '12px',
            padding: '6px 8px',
            outline: 'none',
            resize: 'none',
            overflow: 'hidden',
            fontFamily: 'monospace',
            lineHeight: '1.5',
          }}
        />
      </div>

      {/* Variable chip list */}
      {variables.length > 0 && (
        <div style={{
          padding: '0 12px 10px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '4px',
        }}>
          {variables.map((v) => (
            <span
              key={v}
              style={{
                background: 'rgba(245,158,11,0.15)',
                border: '1px solid rgba(245,158,11,0.35)',
                borderRadius: '4px',
                padding: '1px 6px',
                fontSize: '10px',
                color: '#fbbf24',
                fontFamily: 'monospace',
              }}
            >
              {`{{${v}}}`}
            </span>
          ))}
        </div>
      )}

      {/* Dynamic input handles for each {{variable}} */}
      {variables.map((v, i) => (
        <Handle
          key={v}
          type="target"
          position={Position.Left}
          id={`${id}-${v}`}
          style={{
            top: variables.length === 1
              ? '50%'
              : `${((i + 1) / (variables.length + 1)) * 100}%`,
            background: '#f59e0b',
            width: 10,
            height: 10,
            border: '2px solid #1e293b',
          }}
          title={v}
        />
      ))}

      {/* Static output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ background: '#f59e0b', width: 10, height: 10, border: '2px solid #1e293b' }}
      />
    </div>
  );
};
