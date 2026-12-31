import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { checkReferenceConfinement } from './reference-safety.mjs';

// A broad image glob emits unselected originals during Vite compilation.
// This asset boundary emits imports only for published records. B03 remains
// responsible for schema, history, commercial and photograph validation.
export function catalogImageImports() {
  const publicId = 'virtual:lionsun-catalog-images';
  const resolvedId = '\0' + publicId;
  let base = '';
  return {
    name: 'lionsun-published-catalog-images',
    configResolved(config) { base = resolve(config.root, 'src/content/productos'); },
    resolveId(id) { if (id === publicId) return resolvedId; },
    async load(id) {
      if (id !== resolvedId) return;
      this.addWatchFile(base);
      let folders;
      try { folders = await readdir(base, {withFileTypes:true}); }
      catch (error) { if (error.code === 'ENOENT') return 'export default {};'; throw error; }
      const imports = [], entries = [];
      for (const folder of folders.sort((a,b) => a.name.localeCompare(b.name))) {
        if (!folder.isDirectory()) continue;
        const file = resolve(base, folder.name, 'datos.json');
        this.addWatchFile(file);
        let data;
        try { data = JSON.parse(await readFile(file, 'utf8')); }
        catch (error) { if (error.code === 'ENOENT') continue; throw error; }
        if (data?.status !== 'published' && data?.status !== 'retired') continue;
        await checkReferenceConfinement(base, file, data.images ?? []);
        for(const image of data.images ?? []) {
          const src=image.src.replace(/^\.\//,'');
          const photo=resolve(base,folder.name,src).replaceAll('\\','/');
          const key=`/src/content/productos/${folder.name}/${src}`;
          const name=`photo${entries.length}`;
          imports.push(`import ${name} from ${JSON.stringify(photo)};`);
          entries.push(`${JSON.stringify(key)}:${name}`);
        }
      }
      return imports.join('\n') + `\nexport default {${entries.join(',')}};`;
    },
  };
}
