// inputNode.js
import { BaseNode } from './BaseNode';

const config = {
  title: 'Input',
  icon: '📥',
  color: '#3b82f6',
  inputs: [],
  outputs: [{ id: 'value', label: 'Value' }],
  fields: [
    { key: 'inputName', label: 'Name', type: 'text', default: 'input', placeholder: 'Variable name' },
    {
      key: 'inputType',
      label: 'Type',
      type: 'select',
      default: 'Text',
      options: ['Text', 'File', 'Image', 'Number'],
    },
  ],
};

export const InputNode = (props) => <BaseNode {...props} config={config} />;
