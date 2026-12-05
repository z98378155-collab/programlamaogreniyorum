import React from 'react';
import type { LanguageId } from '../data/languages';

const KEYWORDS: Record<LanguageId, Set<string>> = {
  c: new Set([
    'int', 'double', 'float', 'char', 'void', 'long', 'short', 'unsigned', 'signed',
    'const', 'static', 'struct', 'typedef', 'enum', 'return', 'if', 'else', 'for',
    'while', 'do', 'switch', 'case', 'break', 'continue', 'default', 'sizeof', 'NULL',
  ]),
  cpp: new Set([
    'int', 'double', 'float', 'char', 'void', 'bool', 'auto', 'const', 'static', 'class',
    'struct', 'public', 'private', 'protected', 'virtual', 'override', 'explicit', 'new',
    'delete', 'nullptr', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case',
    'break', 'continue', 'default', 'namespace', 'using', 'template', 'typename',
    'static_cast', 'dynamic_cast', 'const_cast', 'reinterpret_cast', 'std',
  ]),
  csharp: new Set([
    'using', 'namespace', 'class', 'struct', 'record', 'interface', 'public', 'private',
    'protected', 'static', 'readonly', 'virtual', 'override', 'void', 'int', 'double',
    'float', 'decimal', 'string', 'bool', 'object', 'var', 'new', 'return', 'if', 'else',
    'for', 'foreach', 'while', 'do', 'switch', 'case', 'break', 'continue', 'try', 'catch',
    'finally', 'checked', 'unchecked', 'out', 'ref', 'is', 'as', 'null', 'true', 'false',
  ]),
  java: new Set([
    'public', 'private', 'protected', 'class', 'interface', 'record', 'extends', 'implements',
    'static', 'final', 'void', 'int', 'double', 'float', 'long', 'short', 'byte', 'char',
    'boolean', 'var', 'new', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case',
    'break', 'continue', 'default', 'try', 'catch', 'finally', 'instanceof', 'null', 'true',
    'false', 'this', 'super', 'import', 'package',
  ]),
  python: new Set([
    'def', 'class', 'return', 'yield', 'if', 'elif', 'else', 'for', 'while', 'in', 'not',
    'and', 'or', 'is', 'import', 'from', 'as', 'with', 'try', 'except', 'finally', 'pass',
    'break', 'continue', 'lambda', 'match', 'case', 'True', 'False', 'None', 'self',
  ]),
  javascript: new Set([
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do',
    'switch', 'case', 'break', 'continue', 'default', 'class', 'extends', 'new', 'this',
    'async', 'await', 'try', 'catch', 'finally', 'import', 'export', 'from', 'typeof',
    'instanceof', 'true', 'false', 'null', 'undefined', 'NaN',
  ]),
  php: new Set([
    'declare', 'strict_types', 'const', 'function', 'class', 'readonly', 'extends',
    'implements', 'public', 'private', 'protected', 'static', 'new', 'return', 'if',
    'elseif', 'else', 'for', 'foreach', 'as', 'while', 'do', 'switch', 'match', 'case',
    'break', 'continue', 'default', 'echo', 'print', 'isset', 'empty', 'unset', 'namespace',
    'use', 'true', 'false', 'null', 'int', 'float', 'string', 'bool', 'array', 'object', 'void',
  ]),
  sql: new Set([
    'SELECT', 'DISTINCT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'IN', 'BETWEEN', 'LIKE',
    'IS', 'NULL', 'TRUE', 'FALSE', 'ORDER', 'BY', 'ASC', 'DESC', 'LIMIT', 'OFFSET',
    'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'ON', 'GROUP', 'HAVING', 'AS',
    'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'UNION', 'ALL', 'INTERSECT', 'EXCEPT', 'WITH',
    'CREATE', 'TABLE', 'VIEW', 'INDEX', 'ALTER', 'DROP', 'TRUNCATE', 'INSERT', 'INTO',
    'VALUES', 'UPDATE', 'SET', 'DELETE', 'BEGIN', 'COMMIT', 'ROLLBACK', 'GRANT', 'REVOKE',
    'TO', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'UNIQUE', 'CHECK', 'DEFAULT',
    'CONFLICT', 'DO', 'CAST', 'ENABLE', 'ROW', 'LEVEL', 'SECURITY', 'TRIGGER', 'AFTER',
    'PROCEDURE', 'EXEC',
  ]),
};

const BUILTIN_TYPES = new Set([
  'String', 'Integer', 'Double', 'Object', 'Console', 'System', 'List', 'Map', 'Set',
  'Promise', 'Number', 'Boolean', 'Array', 'Math', 'Date', 'FILE', 'size_t', 'uintptr_t',
  'VARCHAR', 'INTEGER', 'NUMERIC', 'DECIMAL', 'DATE', 'TIMESTAMP', 'TIMESTAMPTZ', 'TEXT',
  'BIGSERIAL', 'SERIAL', 'COALESCE', 'NVL', 'SUBSTR', 'UPPER', 'LOWER', 'ROUND', 'TRUNC',
  'TO_CHAR', 'TO_DATE', 'TO_TIMESTAMP', 'TO_NUMBER', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX',
  'int', 'float', 'str', 'bool', 'list', 'tuple', 'dict', 'set', 'range', 'len', 'print',
  'printf', 'scanf', 'snprintf', 'strtol', 'strtod', 'malloc', 'free', 'stoi', 'stod',
  'to_string', 'parseInt', 'parseDouble', 'valueOf', 'TryParse', 'ToInt32', 'isNaN',
  'htmlspecialchars', 'trim', 'number_format', 'filter_var', 'session_start', 'date',
]);

const TOKEN_REGEX =
  /(\/\/.*$|\/\*.*?\*\/|--.*$|#[^!{].*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\$[A-Za-z_][A-Za-z0-9_]*|\b\d+(?:\.\d+)?n?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

export function highlightCodeLine(line: string, languageId: LanguageId): React.ReactNode {
  if (!line) return ' ';

  const kwSet = KEYWORDS[languageId];
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let keyCounter = 0;

  // Handle #include / preprocessor cleanly for C/C++
  if ((languageId === 'c' || languageId === 'cpp') && /^\s*#\w+/.test(line)) {
    return <span className="text-[#F472B6]">{line}</span>;
  }

  // Handle PHP tags
  if (languageId === 'php' && (line.trim() === '<?php' || line.trim() === '?>')) {
    return <span className="text-[#F472B6] font-semibold">{line}</span>;
  }

  for (const match of line.matchAll(TOKEN_REGEX)) {
    const idx = match.index ?? 0;
    const token = match[0];

    if (idx > lastIndex) {
      parts.push(
        <span key={`p-${keyCounter++}`} className="text-[#E7DCE4]">
          {line.slice(lastIndex, idx)}
        </span>
      );
    }

    let tokenClass = 'text-[#F4EDF2]';

    if (
      token.startsWith('//') ||
      token.startsWith('/*') ||
      (languageId === 'sql' && token.startsWith('--')) ||
      ((languageId === 'python' || languageId === 'php') && token.startsWith('#'))
    ) {
      tokenClass = 'text-[#9683A0] italic';
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      tokenClass = 'text-[#6EE7B7]';
    } else if (token.startsWith('$')) {
      tokenClass = 'text-[#FDE68A]';
    } else if (/^\d/.test(token)) {
      tokenClass = 'text-[#C4B5FD]';
    } else if (
      kwSet.has(token) ||
      (languageId === 'sql' && kwSet.has(token.toUpperCase()))
    ) {
      tokenClass = 'text-[#F472B6] font-medium';
    } else if (BUILTIN_TYPES.has(token) || (languageId === 'sql' && BUILTIN_TYPES.has(token.toUpperCase()))) {
      tokenClass = 'text-[#FBBF24]';
    } else if (line[idx + token.length] === '(') {
      tokenClass = 'text-[#93C5FD]';
    }

    parts.push(
      <span key={`t-${keyCounter++}`} className={tokenClass}>
        {token}
      </span>
    );

    lastIndex = idx + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(
      <span key={`e-${keyCounter++}`} className="text-[#E7DCE4]">
        {line.slice(lastIndex)}
      </span>
    );
  }

  return parts;
}
