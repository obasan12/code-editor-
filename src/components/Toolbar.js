import React, { useState } from 'react';

const Toolbar = ({ isDarkMode, onThemeToggle, code, setCode, selectedLanguage }) => {
  const [showOutput, setShowOutput] = useState(false);
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRun = async () => {
    setIsLoading(true);
    setShowOutput(true);
    
    try {
      let result = '';
      
      // Language-specific execution
      switch (selectedLanguage) {
        case 'javascript':
        case 'typescript':
          // Capture console.log output
          const originalLog = console.log;
          const logs = [];
          console.log = (...args) => {
            logs.push(args.join(' '));
            originalLog(...args);
          };
          
          try {
            result = eval(code);
            if (logs.length > 0) {
              result = `Console Output:\n${logs.join('\n')}\n\nReturn Value: ${result}`;
            } else {
              result = `Return Value: ${result}`;
            }
          } finally {
            console.log = originalLog;
          }
          break;
          
        case 'python':
          result = `🐍 Python Code:\n\n${code}\n\n💡 To run this Python code:\n\n1. 🌐 Online: Use repl.it, Python.org, or CodePen\n2. 💻 Local: Install Python from python.org\n3. 🔧 IDE: Use PyCharm, VS Code, or Jupyter\n4. 📱 Mobile: Use Pythonista or Pyto\n\n🔗 Quick Links:\n• repl.it/python3\n• python.org/downloads\n• jupyter.org/try`;
          break;
          
        case 'html':
          // Open HTML in new window
          const newWindow = window.open('', '_blank');
          newWindow.document.write(code);
          newWindow.document.close();
          result = '✅ HTML opened in new window for preview!\n\n💡 Tip: You can see your HTML rendered live in the new tab.';
          break;
          
        case 'css':
          // Apply CSS to a demo element
          const style = document.createElement('style');
          style.textContent = code;
          document.head.appendChild(style);
          result = '✅ CSS applied to page!\n\n💡 Check the styling effects on this page. You can see your CSS in action!';
          break;
          
        case 'json':
          try {
            const parsed = JSON.parse(code);
            result = `✅ Valid JSON!\n\n📋 Parsed Object:\n${JSON.stringify(parsed, null, 2)}`;
          } catch (error) {
            result = `❌ Invalid JSON:\n${error.message}\n\n💡 Check your JSON syntax and try again.`;
          }
          break;
          
        case 'sql':
          result = `🗄️ SQL Query Preview:\n\n${code}\n\n💡 To execute this SQL:\n\n1. 🗃️ Database: Connect to your database\n2. 🌐 Online: Use SQLite Online or DB Fiddle\n3. 💻 Local: Use MySQL, PostgreSQL, or SQLite\n4. 🔧 Tools: Use DBeaver, pgAdmin, or phpMyAdmin\n\n🔗 Quick Links:\n• sqliteonline.com\n• dbfiddle.uk\n• dbdiagram.io`;
          break;
          
        case 'java':
          result = `☕ Java Code:\n\n${code}\n\n💡 To run this Java code:\n\n1. 📦 Install: Java Development Kit (JDK)\n2. 🔧 Compile: javac YourFile.java\n3. 🚀 Run: java YourFile\n4. 🌐 Online: Use repl.it/java or CodePen\n\n🔗 Quick Links:\n• oracle.com/java/technologies/downloads\n• repl.it/java\n• openjdk.org`;
          break;
          
        case 'cpp':
          result = `⚙️ C++ Code:\n\n${code}\n\n💡 To run this C++ code:\n\n1. 🔧 Compiler: Install g++, clang, or Visual Studio\n2. 📝 Compile: g++ -o program program.cpp\n3. 🚀 Run: ./program\n4. 🌐 Online: Use repl.it/cpp or CodePen\n\n🔗 Quick Links:\n• repl.it/cpp\n• gcc.gnu.org\n• clang.llvm.org`;
          break;
          
        case 'csharp':
          result = `🎯 C# Code:\n\n${code}\n\n💡 To run this C# code:\n\n1. 📦 Install: .NET SDK from Microsoft\n2. 🔧 Build: dotnet build\n3. 🚀 Run: dotnet run\n4. 🌐 Online: Use repl.it/csharp or .NET Fiddle\n\n🔗 Quick Links:\n• dotnet.microsoft.com/download\n• repl.it/csharp\n• dotnetfiddle.net`;
          break;
          
        case 'php':
          result = `🐘 PHP Code:\n\n${code}\n\n💡 To run this PHP code:\n\n1. 📦 Install: PHP from php.net\n2. 🌐 Server: Use XAMPP, WAMP, or built-in server\n3. 🚀 Run: php -S localhost:8000\n4. 🌐 Online: Use repl.it/php or CodePen\n\n🔗 Quick Links:\n• php.net/downloads\n• repl.it/php\n• xampp.org`;
          break;
          
        case 'ruby':
          result = `💎 Ruby Code:\n\n${code}\n\n💡 To run this Ruby code:\n\n1. 📦 Install: Ruby from ruby-lang.org\n2. 🚀 Run: ruby your_file.rb\n3. 🌐 Online: Use repl.it/ruby or CodePen\n4. 📱 Mobile: Use RubyMine or VS Code\n\n🔗 Quick Links:\n• ruby-lang.org/en/downloads\n• repl.it/ruby\n• rubyinstaller.org`;
          break;
          
        case 'go':
          result = `🚀 Go Code:\n\n${code}\n\n💡 To run this Go code:\n\n1. 📦 Install: Go from golang.org\n2. 🔧 Build: go build your_file.go\n3. 🚀 Run: ./your_file or go run your_file.go\n4. 🌐 Online: Use repl.it/go or Go Playground\n\n🔗 Quick Links:\n• golang.org/dl\n• repl.it/go\n• play.golang.org`;
          break;
          
        case 'rust':
          result = `🦀 Rust Code:\n\n${code}\n\n💡 To run this Rust code:\n\n1. 📦 Install: Rust from rust-lang.org\n2. 🔧 Build: cargo build\n3. 🚀 Run: cargo run\n4. 🌐 Online: Use repl.it/rust or Rust Playground\n\n🔗 Quick Links:\n• rust-lang.org/tools/install\n• repl.it/rust\n• play.rust-lang.org`;
          break;
          
        case 'typescript':
          result = `📘 TypeScript Code:\n\n${code}\n\n💡 To run this TypeScript code:\n\n1. 📦 Install: npm install -g typescript\n2. 🔧 Compile: tsc your_file.ts\n3. 🚀 Run: node your_file.js\n4. 🌐 Online: Use repl.it/typescript or TypeScript Playground\n\n🔗 Quick Links:\n• typescriptlang.org/download\n• repl.it/typescript\n• typescriptlang.org/play`;
          break;
          
        case 'xml':
          try {
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(code, 'text/xml');
            const error = xmlDoc.getElementsByTagName('parsererror');
            if (error.length > 0) {
              result = `❌ Invalid XML:\n${error[0].textContent}\n\n💡 Check your XML syntax and try again.`;
            } else {
              result = `✅ Valid XML!\n\n📋 Parsed XML structure is valid.\n\n💡 Your XML is well-formed and ready to use.`;
            }
          } catch (error) {
            result = `❌ XML Error:\n${error.message}\n\n💡 Check your XML syntax and try again.`;
          }
          break;
          
        default:
          result = `📝 Code for ${selectedLanguage}:\n\n${code}\n\n💡 This language is not yet supported for execution.\n\n🔗 Try using an online compiler or IDE for this language.`;
      }
      
      setOutput(`✅ Execution completed!\n\n${result}`);
    } catch (error) {
      console.error('Error executing code:', error);
      setOutput(`❌ Error: ${error.message}\n\n💡 Please check your code and try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the editor?')) {
      setCode('');
      setOutput('');
      setShowOutput(false);
    }
  };

  const handleFormat = () => {
    try {
      let formatted = code;
      
      // Language-specific formatting
      switch (selectedLanguage) {
        case 'json':
          formatted = JSON.stringify(JSON.parse(code), null, 2);
          break;
        case 'javascript':
        case 'typescript':
        case 'java':
        case 'cpp':
        case 'csharp':
        case 'php':
        case 'ruby':
        case 'go':
        case 'rust':
          // Basic formatting for code languages
          formatted = code
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0)
            .join('\n');
          break;
        case 'html':
        case 'xml':
          // Basic XML/HTML formatting
          formatted = code.replace(/>/g, '>\n').replace(/</g, '\n<');
          break;
        case 'python':
          // Basic Python formatting
          formatted = code
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0)
            .join('\n');
          break;
        default:
          formatted = code;
      }
      
      setCode(formatted);
      setOutput('✅ Code formatted successfully!\n\n💡 Your code has been cleaned up and formatted.');
    } catch (error) {
      console.error('Error formatting code:', error);
      setOutput('❌ Error formatting code. Please check your syntax.\n\n💡 Make sure your code is valid before formatting.');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setOutput('✅ Code copied to clipboard!\n\n💡 You can now paste it anywhere you need.');
    }).catch(() => {
      setOutput('❌ Failed to copy code\n\n💡 Try selecting the code manually and copying it.');
    });
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([code], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `code.${getFileExtension(selectedLanguage)}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setOutput(`✅ Code downloaded successfully!\n\n💡 File saved as: code.${getFileExtension(selectedLanguage)}`);
  };

  const getFileExtension = (language) => {
    const extensions = {
      javascript: 'js',
      typescript: 'ts',
      python: 'py',
      java: 'java',
      cpp: 'cpp',
      csharp: 'cs',
      php: 'php',
      ruby: 'rb',
      go: 'go',
      rust: 'rs',
      html: 'html',
      css: 'css',
      sql: 'sql',
      json: 'json',
      xml: 'xml'
    };
    return extensions[language] || 'txt';
  };

  return (
    <div className={`p-4 border-b ${
      isDarkMode 
        ? 'bg-gradient-to-r from-gray-800 to-gray-700 border-gray-600' 
        : 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200'
    }`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRun}
            disabled={isLoading}
            className={`px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-lg transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 ${
              isLoading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isLoading ? (
              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            {isLoading ? 'Running...' : 'Run'}
          </button>
          
          <button
            onClick={handleFormat}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
            </svg>
            Format
          </button>

          <button
            onClick={handleCopy}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-lg transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copy
          </button>

          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white rounded-lg transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download
          </button>
          
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-lg transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear
          </button>
        </div>
        
        <button
          onClick={onThemeToggle}
          className="px-4 py-2 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white rounded-lg transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          {isDarkMode ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Light Mode
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
              Dark Mode
            </>
          )}
        </button>
      </div>

      {/* Output Panel */}
      {showOutput && (
        <div className={`mt-4 p-4 rounded-lg border ${
          isDarkMode 
            ? 'bg-gray-900 border-gray-600 text-gray-200' 
            : 'bg-gray-50 border-gray-300 text-gray-800'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Output</h3>
            <button
              onClick={() => setShowOutput(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-mono text-sm max-h-64 overflow-y-auto">{output}</pre>
        </div>
      )}
    </div>
  );
};

export default Toolbar; 