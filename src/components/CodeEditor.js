import React from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ code, setCode, isDarkMode, language }) => {
  const handleEditorChange = (value) => {
    setCode(value);
  };

  // Map language identifiers to Monaco Editor language IDs
  const getMonacoLanguage = (lang) => {
    const languageMap = {
      javascript: 'javascript',
      typescript: 'typescript',
      python: 'python',
      java: 'java',
      cpp: 'cpp',
      csharp: 'csharp',
      php: 'php',
      ruby: 'ruby',
      go: 'go',
      rust: 'rust',
      html: 'html',
      css: 'css',
      sql: 'sql',
      json: 'json',
      xml: 'xml'
    };
    return languageMap[lang] || 'javascript';
  };

  return (
    <div className="h-96 md:h-[600px] lg:h-[700px]">
      <Editor
        height="100%"
        language={getMonacoLanguage(language)}
        value={code}
        onChange={handleEditorChange}
        theme={isDarkMode ? 'vs-dark' : 'light'}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          roundedSelection: false,
          scrollBeyondLastLine: false,
          readOnly: false,
          automaticLayout: true,
          wordWrap: 'on',
          tabSize: 2,
          insertSpaces: true,
          detectIndentation: false,
          folding: true,
          foldingStrategy: 'indentation',
          showFoldingControls: 'always',
          unfoldOnClickAfterEnd: false,
          contextmenu: true,
          mouseWheelZoom: true,
          smoothScrolling: true,
          cursorBlinking: 'blink',
          cursorSmoothCaretAnimation: 'on',
          renderLineHighlight: 'all',
          selectOnLineNumbers: true,
          glyphMargin: true,
          useTabStops: false,
          fontFamily: 'source-code-pro, Menlo, Monaco, Consolas, "Courier New", monospace',
          fontLigatures: true,
          bracketPairColorization: {
            enabled: true
          },
          guides: {
            bracketPairs: true,
            indentation: true
          },
          suggest: {
            showKeywords: true,
            showSnippets: true,
            showClasses: true,
            showFunctions: true,
            showVariables: true
          },
          quickSuggestions: {
            other: true,
            comments: false,
            strings: true
          },
          parameterHints: {
            enabled: true
          },
          hover: {
            enabled: true
          },
          links: true,
          colorDecorators: true,
          lightbulb: {
            enabled: true
          },
          codeActionsOnSave: {
            'source.fixAll': true,
            'source.organizeImports': true
          }
        }}
        beforeMount={(monaco) => {
          // Custom theme enhancements
          monaco.editor.defineTheme('custom-dark', {
            base: 'vs-dark',
            inherit: true,
            rules: [
              { token: 'comment', foreground: '6A9955' },
              { token: 'keyword', foreground: 'C586C0' },
              { token: 'string', foreground: 'CE9178' },
              { token: 'number', foreground: 'B5CEA8' },
              { token: 'type', foreground: '4EC9B0' }
            ],
            colors: {
              'editor.background': '#1e1e1e',
              'editor.foreground': '#d4d4d4',
              'editor.lineHighlightBackground': '#2a2d2e',
              'editor.selectionBackground': '#264f78',
              'editor.inactiveSelectionBackground': '#3a3d41'
            }
          });

          monaco.editor.defineTheme('custom-light', {
            base: 'vs',
            inherit: true,
            rules: [
              { token: 'comment', foreground: '008000' },
              { token: 'keyword', foreground: '0000ff' },
              { token: 'string', foreground: 'a31515' },
              { token: 'number', foreground: '098658' },
              { token: 'type', foreground: '267f99' }
            ],
            colors: {
              'editor.background': '#ffffff',
              'editor.foreground': '#000000',
              'editor.lineHighlightBackground': '#f7f7f7',
              'editor.selectionBackground': '#add6ff',
              'editor.inactiveSelectionBackground': '#e5ebf1'
            }
          });
        }}
        onMount={(editor, monaco) => {
          // Set custom theme
          monaco.editor.setTheme(isDarkMode ? 'custom-dark' : 'custom-light');
          
          // Focus the editor
          editor.focus();
          
          // Add some helpful keybindings
          editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
            // Save functionality could be added here
            console.log('Save triggered');
          });
        }}
      />
    </div>
  );
};

export default CodeEditor; 