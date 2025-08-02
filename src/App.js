import React, { useState } from 'react';
import CodeEditor from './components/CodeEditor';
import Toolbar from './components/Toolbar';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [code, setCode] = useState(`// Welcome to React Code Editor!
// Start coding here...

function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));

// Try running this code!`);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const languageOptions = [
    { value: 'javascript', label: 'JavaScript', icon: '⚡' },
    { value: 'python', label: 'Python', icon: '🐍' },
    { value: 'java', label: 'Java', icon: '☕' },
    { value: 'cpp', label: 'C++', icon: '⚙️' },
    { value: 'csharp', label: 'C#', icon: '🎯' },
    { value: 'php', label: 'PHP', icon: '🐘' },
    { value: 'ruby', label: 'Ruby', icon: '💎' },
    { value: 'go', label: 'Go', icon: '🚀' },
    { value: 'rust', label: 'Rust', icon: '🦀' },
    { value: 'typescript', label: 'TypeScript', icon: '📘' },
    { value: 'html', label: 'HTML', icon: '🌐' },
    { value: 'css', label: 'CSS', icon: '🎨' },
    { value: 'sql', label: 'SQL', icon: '🗄️' },
    { value: 'json', label: 'JSON', icon: '📄' },
    { value: 'xml', label: 'XML', icon: '📋' },
  ];

  const getDefaultCode = (language) => {
    const codeTemplates = {
      javascript: `// JavaScript Example
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));

// Try running this code!`,
      python: `# Python Example
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))

# Try running this code!`,
      java: `// Java Example
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
      cpp: `// C++ Example
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
      csharp: `// C# Example
using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello, World!");
    }
}`,
      php: `<?php
// PHP Example
function greet($name) {
    return "Hello, " . $name . "!";
}

echo greet("World");
?>`,
      ruby: `# Ruby Example
def greet(name)
  "Hello, #{name}!"
end

puts greet("World")`,
      go: `// Go Example
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}`,
      rust: `// Rust Example
fn main() {
    println!("Hello, World!");
}`,
      typescript: `// TypeScript Example
interface Greeting {
    name: string;
}

function greet(greeting: Greeting): string {
    return \`Hello, \${greeting.name}!\`;
}

console.log(greet({ name: "World" }));`,
      html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hello World</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>Welcome to HTML coding!</p>
</body>
</html>`,
      css: `/* CSS Example */
body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    text-align: center;
    padding: 50px;
}

h1 {
    font-size: 3rem;
    margin-bottom: 20px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}`,
      sql: `-- SQL Example
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL
);

INSERT INTO users (name, email) VALUES ('John Doe', 'john@example.com');
SELECT * FROM users;`,
      json: `{
  "name": "React Code Editor",
  "version": "1.0.0",
  "description": "A modern web-based code editor",
  "features": [
    "Syntax highlighting",
    "Multiple languages",
    "Dark/Light themes",
    "Responsive design"
  ]
}`,
      xml: `<?xml version="1.0" encoding="UTF-8"?>
<project>
    <name>React Code Editor</name>
    <version>1.0.0</version>
    <description>A modern web-based code editor</description>
    <features>
        <feature>Syntax highlighting</feature>
        <feature>Multiple languages</feature>
        <feature>Dark/Light themes</feature>
    </features>
</project>`
    };
    return codeTemplates[language] || codeTemplates.javascript;
  };

  const handleLanguageChange = (newLanguage) => {
    setSelectedLanguage(newLanguage);
    setCode(getDefaultCode(newLanguage));
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      isDarkMode 
        ? 'dark bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-900'
    }`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-6">
        {/* Header */}
        <header className="mb-8 text-center animate-fade-in-up">
          <div className="flex items-center justify-center mb-4">
            <div className="text-4xl mr-3 animate-bounce-slow">💻</div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              React Code Editor
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            A powerful, modern web-based code editor with syntax highlighting for multiple programming languages
          </p>
          
          {/* Social Media Links */}
          <div className="flex justify-center items-center space-x-4 mb-6">
            <a 
              href="https://github.com/obasan12" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon p-3 bg-gray-800 hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 text-white rounded-full transition-all duration-200 shadow-lg"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a 
              href="https://twitter.com/cipherh4ck" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-all duration-200 shadow-lg"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
          </div>
        </header>
        
        {/* Language Selector */}
        <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Select Programming Language
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-2 language-grid">
            {languageOptions.map((lang, index) => (
              <button
                key={lang.value}
                onClick={() => handleLanguageChange(lang.value)}
                className={`language-option p-3 rounded-lg border-2 transition-all duration-200 ${
                  selectedLanguage === lang.value
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 shadow-lg'
                    : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-500'
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">{lang.icon}</div>
                  <div className="text-xs font-medium">{lang.label}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
        
        {/* Editor Container */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700 editor-glow animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <Toolbar 
            isDarkMode={isDarkMode} 
            onThemeToggle={toggleTheme}
            code={code}
            setCode={setCode}
            selectedLanguage={selectedLanguage}
          />
          <CodeEditor 
            code={code} 
            setCode={setCode}
            isDarkMode={isDarkMode}
            language={selectedLanguage}
          />
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-gray-600 dark:text-gray-400 animate-fade-in" style={{ animationDelay: '0.6s' }}>
        
        </footer>
      </div>
    </div>
  );
}

export default App; 