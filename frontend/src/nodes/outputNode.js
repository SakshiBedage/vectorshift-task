// outputNode.js
import { BaseNode } from './BaseNode';

const config = {
  title: 'Output',
  icon: '📤',
  color: '#10b981',
  inputs: [{ id: 'value', label: 'Value' }],
  outputs: [],
  fields: [
    { key: 'outputName', label: 'Name', type: 'text', default: 'output', placeholder: 'Variable name' },
    {
      key: 'outputType',
      label: 'Type',
      type: 'select',
      default: 'Text',
      options: ['Text', 'File', 'Image'],
    },
  ],
};

export const OutputNode = (props) => <BaseNode {...props} config={config} />;
