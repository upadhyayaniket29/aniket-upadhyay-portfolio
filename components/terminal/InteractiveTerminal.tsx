"use client";

import { answer } from "../tekinaAnswers";
import { careerAnswer } from "../experience/career";
import { MY_BOOKS } from "../books/collection";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Terminal as TermIcon, ShieldAlert, Sparkles } from "lucide-react";

interface LogEntry {
  input?: string;
  output: string;
  isError?: boolean;
  isAI?: boolean;
}

export function InteractiveTerminal() {
  const [history, setHistory] = useState<LogEntry[]>([
    {
      output: `Welcome to Aniket Upadhyay's Personal Platform Terminal [v1.0.0]
Type 'help' to see all available commands.
Recruiters: Type 'ask <your question>' to query Aniket's AI Knowledge Base! (e.g. 'ask what projects did he build?')`,
    },
  ]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isPending, setIsPending] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const command = input.trim();
      if (!command) return;

      processCommand(command);
      setCommandHistory((prev) => [...prev, command]);
      setHistoryIndex(-1);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(commandHistory[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (commandHistory.length === 0 || historyIndex === -1) return;
      const nextIndex = historyIndex === commandHistory.length - 1 ? -1 : historyIndex + 1;
      setHistoryIndex(nextIndex);
      setInput(nextIndex === -1 ? "" : commandHistory[nextIndex]);
    }
  };

  const processCommand = async (fullCommand: string) => {
    const parts = fullCommand.split(" ");
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(" ");

    let output = "";
    let isError = false;
    let isAI = false;

    switch (cmd) {
      case "help":
        output = `Available commands:
  help        - Show list of terminal commands.
  about       - Brief background about Aniket Upadhyay.
  skills      - Key technical skills and expertise levels.
  experience  - View timeline of professional work experience.
  projects    - Listing of prominent software projects.
  spotify     - View favorite tracks.
  leetcode    - Last solved problem.
  github      - Latest commit.
  quote       - Render an inspiring technical quote.
  books       - List of recommended books read.
  uses        - Open setup and gear from the dock.
  now         - Current focus and active goals.
  contact     - Display social channels and email details.
  clear       - Wipe terminal log history.
  ask <query> - Ask Aniket's AI Terminal details about his work. (e.g. 'ask where does he work?')`;
        break;

      case "clear":
        setHistory([]);
        return;

      case "books":
        output = MY_BOOKS.map(b => b.title + " by " + b.author).join("\n");
        break;
      case "spotify":
        output = "Jhol · Aur · Downers At Dusk";
        break;
      case "quote":
        output = "Make it work, make it right, make it fast. — Kent Beck";
        break;
      case "uses":
        output = "Select Uses in the dock to explore my setup.";
        break;
      case "about": case "projects": case "experience": case "skills":
      case "now": case "leetcode": case "github": case "contact": case "ask": {
        const queries: Record<string,string> = {
          about: "about Aniket", now: "current work", leetcode: "last leetcode problem",
          github: "latest commit", ask: args || "about Aniket",
        };
        const question = queries[cmd] || cmd;
        output = (careerAnswer(question) ?? await answer(question)).text;
        break;
      }
      default:
        output = `Command not found: '${cmd}'. Type 'help' to see all available options.`;
        isError = true;
    }

    setHistory((prev) => [...prev, { input: fullCommand, output, isError, isAI }]);
  };

  return (
    <div
      onClick={handleTerminalClick}
      className="w-full [overflow-wrap:anywhere] max-w-4xl mx-auto rounded-lg border border-white/10 bg-[#050505]/90 text-[#a1a1aa] font-mono text-xs shadow-2xl p-4 min-h-[450px] flex flex-col justify-between glass-panel cursor-text"
    >
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-4">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <div className="flex items-center gap-1 text-[10px] text-zinc-500">
          <TermIcon className="w-3 h-3" />
          <span>aniket-upadhyay@terminal: ~</span>
        </div>
        <div className="hidden sm:block w-12" /> {/* spacer */}
      </div>

      {/* Terminal Output Log */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-3.5 max-h-[350px] scrollbar-none pr-1">
        {history.map((entry, i) => (
          <div key={i} className="space-y-1">
            {entry.input && (
              <div className="flex flex-wrap items-center gap-1.5 text-white">
                <span className="text-[#eb6e00]"><span className="hidden sm:inline">aniket-upadhyay@terminal</span>:~$</span>
                <span>{entry.input}</span>
              </div>
            )}
            <div
              className={`whitespace-pre-wrap leading-relaxed ${
                entry.isError ? "text-red-400" : entry.isAI ? "text-emerald-400" : "text-zinc-300"
              }`}
            >
              {entry.isAI && (
                <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-mono mb-0.5">
                  <Sparkles className="w-3 h-3" />
                  <span>AI Generated response:</span>
                </div>
              )}
              {entry.output}
            </div>
          </div>
        ))}
        {isPending && (
          <div className="flex items-center gap-1 text-[#eb6e00]">
            <span className="animate-pulse">●</span>
            <span className="animate-pulse">●</span>
            <span className="animate-pulse">●</span>
            <span className="text-zinc-500 text-[10px] ml-2">Streaming response...</span>
          </div>
        )}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Command Input Line */}
      <div className="flex items-center gap-1.5 border-t border-white/5 pt-2">
        <span className="text-[#eb6e00] font-bold"><span className="hidden sm:inline">aniket-upadhyay@terminal</span>:~$</span>
        <input
          aria-label="Terminal command" ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isPending}
          className="min-w-0 flex-1 bg-transparent border-none outline-none text-white font-mono text-xs focus:ring-0 p-0"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </div>
    </div>
  );
}
export default InteractiveTerminal;
