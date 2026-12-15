import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DOCS_PATH = (() => {
  const candidates = [
    path.join(process.cwd(), '..', 'Documentation'),
    path.join(process.cwd(), '..', 'chatr', 'Documentation'),
    path.join(process.cwd(), 'Documentation'),
  ];
  return candidates.find(p => fs.existsSync(p)) || candidates[0];
})();

// A case-only rename can leave both versions on a Linux host. Use the
// same file for the sidebar, search and direct links, preferring SCHEMA.md
// over Schema.md when both exist.
function docEntries(dirPath: string) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files = new Map<string, string>();
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
    const key = entry.name.toLowerCase();
    const current = files.get(key);
    if (!current || entry.name < current) files.set(key, entry.name);
  }
  return entries.filter(entry => entry.isDirectory() || files.get(entry.name.toLowerCase()) === entry.name);
}

function resolveDocPath(filePath: string) {
  const segments = filePath.split('/');
  let relative = '';
  for (const [i, segment] of segments.entries()) {
    const entries = docEntries(path.join(DOCS_PATH, relative));
    const match = entries.find(entry => entry.name === segment)
      ?? entries.find(entry => entry.name.toLowerCase() === segment.toLowerCase());
    if (!match || match.isFile() !== (i === segments.length - 1)) return null;
    relative = path.join(relative, match.name);
  }
  return relative;
}

// Helper to read directory structure recursively
function readDirStructure(dirPath: string, basePath: string = ''): any {
  const items = docEntries(dirPath);
  const structure: any = {
    files: [],
    folders: []
  };

  items.forEach(item => {
    const itemPath = path.join(basePath, item.name);

    if (item.isDirectory()) {
      structure.folders.push({
        name: item.name,
        path: itemPath,
        children: readDirStructure(path.join(dirPath, item.name), itemPath)
      });
    } else if (item.name.endsWith('.md')) {
      structure.files.push({
        name: item.name,
        path: itemPath
      });
    }
  });

  // Sort files and folders alphabetically
  structure.files.sort((a: any, b: any) => a.name.localeCompare(b.name));
  structure.folders.sort((a: any, b: any) => a.name.localeCompare(b.name));

  return structure;
}

// GET /api/docs - Get documentation structure
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filePath = searchParams.get('file');

    // Get product name from backend env or use default
    const productName = process.env.NEXT_PUBLIC_PRODUCT_NAME || 'Chatr';

    // If file parameter is provided, return file content
    if (filePath) {
      const resolved = resolveDocPath(filePath);
      if (!resolved) {
        return NextResponse.json({ error: 'File not found' }, { status: 404 });
      }

      let content = fs.readFileSync(path.join(DOCS_PATH, resolved), 'utf-8');

      // Replace product name placeholders with actual product name
      // Replace both "Chatr" and "Chatrr" with the product name
      content = content.replace(/Chatrr/g, productName);
      content = content.replace(/Chatr/g, productName);

      return NextResponse.json({ content, path: resolved });
    }

    // Otherwise, return directory structure
    const structure = readDirStructure(DOCS_PATH);
    return NextResponse.json(structure);
  } catch (error) {
    console.error('Error reading documentation:', error);
    return NextResponse.json({ error: 'Failed to read documentation' }, { status: 500 });
  }
}

