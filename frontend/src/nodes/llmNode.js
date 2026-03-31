// llmNode.js
import { BaseNode } from './BaseNode';

const config = {
  title: 'LLM',
  icon: '🤖',
  color: '#8b5cf6',
  description: 'Large Language Model inference',
  inputs: [
    { id: 'system', label: 'System Prompt' },
    { id: 'prompt', label: 'User Prompt' },
  ],
  outputs: [{ id: 'response', label: 'Response' }],
  fields: [
    {
      key: 'model',
      label: 'Model',
      type: 'select',
      default: 'gpt-4o',
      options: ['gpt-4o', 'gpt-4-turbo', 'gpt-3.5-turbo', 'claude-3-5-sonnet', 'claude-3-haiku'],
    },
    { key: 'temperature', label: 'Temperature', type: 'number', default: '0.7', placeholder: '0.0 – 2.0' },
  ],
};

export const LLMNode = (props) => <BaseNode {...props} config={config} />;
