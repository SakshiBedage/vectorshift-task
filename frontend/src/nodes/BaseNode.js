// BaseNode.js — Core abstraction for all pipeline nodes
// Usage: pass a `config` prop with title, icon, color, fields, inputs, outputs

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

const FIELD_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
};

const LABEL_STYLE = {
  fontSize: '10px',
  fontWeight: '600',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  color: '#94a3b8',
};

const INPUT_STYLE = {
  background: '#0f172a',
  border: '1px solid #334155',
  borderRadius: '5px',
  color: '#e2e8f0',
  fontSize: '12px',
  padding: '5px 8px',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.15s',
};

const SELECT_STYLE = {
  ...INPUT_STYLE,
  cursor: 'pointer',
};

/**
 * config shape:
 * {
 *   title: string,
 *   icon: string,           // emoji
 *   color: string,          // header accent (hex)
 *   description?: string,
 *   minWidth?: number,      // default 220
 *   inputs: Array<{ id: string, label: string, style?: object }>,
 *   outputs: Array<{ id: string, label: string, style?: object }>,
 *   fields: Array<{
 *     key: string,
 *     label: string,
 *     type: 'text' | 'select' | 'textarea' | 'number',
 *     default?: string,
 *     options?: string[],    // for select
 *     placeholder?: string,
 *   }>
 * }
 */
export const BaseNode = ({ id, data, config }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  // Initialise field state from data or config defaults
  const initState = {};
  (config.fields || []).forEach((f) => {
    initState[f.key] = data?.[f.key] ?? f.default ?? '';
  });
  const [fields, setFields] = useState(initState);

  const handleChange = (key, value) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    updateNodeField(id, key, value);
  };

  const minWidth = config.minWidth || 220;

  return (
    <div
      style={{
        minWidth,
        background: '#1e293b',
        border: '1px solid #334155',
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
        fontFamily: 'inherit',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: config.color,
          padding: '8px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
        }}
      >
        <span style={{ fontSize: '14px' }}>{config.icon}</span>
        <span style={{ fontSize: '12px', fontWeight: '700', color: '#fff', letterSpacing: '0.03em' }}>
          {config.title}
        </span>
      </div>

      {/* Description */}
      {config.description && (
        <div style={{ padding: '6px 12px 0', fontSize: '11px', color: '#64748b', fontStyle: 'italic' }}>
          {config.description}
        </div>
      )}

      {/* Fields */}
      <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {(config.fields || []).map((f) => (
          <div key={f.key} style={FIELD_STYLE}>
            <label style={LABEL_STYLE}>{f.label}</label>

            {f.type === 'select' ? (
              <select
                value={fields[f.key]}
                onChange={(e) => handleChange(f.key, e.target.value)}
                style={SELECT_STYLE}
              >
                {(f.options || []).map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea
                value={fields[f.key]}
                placeholder={f.placeholder || ''}
                onChange={(e) => handleChange(f.key, e.target.value)}
                rows={3}
                style={{ ...INPUT_STYLE, resize: 'vertical' }}
              />
            ) : (
              <input
                type={f.type === 'number' ? 'number' : 'text'}
                value={fields[f.key]}
                placeholder={f.placeholder || ''}
                onChange={(e) => handleChange(f.key, e.target.value)}
                style={INPUT_STYLE}
              />
            )}
          </div>
        ))}
      </div>

      {/* Input Handles (left) */}
      {(config.inputs || []).map((inp, i) => {
        const top = inp.style?.top ?? `${((i + 1) / (config.inputs.length + 1)) * 100}%`;
        return (
          <Handle
            key={inp.id}
            type="target"
            position={Position.Left}
            id={`${id}-${inp.id}`}
            style={{ top, background: config.color, ...inp.style }}
            title={inp.label}
          />
        );
      })}

      {/* Output Handles (right) */}
      {(config.outputs || []).map((out, i) => {
        const top = out.style?.top ?? `${((i + 1) / (config.outputs.length + 1)) * 100}%`;
        return (
          <Handle
            key={out.id}
            type="source"
            position={Position.Right}
            id={`${id}-${out.id}`}
            style={{ top, background: config.color, ...out.style }}
            title={out.label}
          />
        );
      })}
    </div>
  );
};
