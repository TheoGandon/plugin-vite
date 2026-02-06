import { marked } from 'marked';

export default function myPlugin() {
  return {
    name: 'my-plugin-example',
    transform(src, id) {
      const cleanId = id.split('?')[0];
      
      if (cleanId.endsWith('.md')) {
        return {
          code: `export default ${JSON.stringify(src)}`,
          map: null
        };
      }
    }
  };
}