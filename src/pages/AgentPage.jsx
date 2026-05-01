// Agent Workflow Page — visualize the AI pipeline + "Ask the Agent" chat
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, AnimatedSection, PageHeader } from '../components/shared/SharedComponents';
import { agentSteps, departmentInsights } from '../data/agentSteps';
import { queryRAG } from '../engine/ragEngine';
import { Bot, Play, CheckCircle2, Loader2, Send, Sparkles, TrendingUp, TrendingDown, Minus } from 'lucide-react';

function WorkflowStep({ step, isActive, isCompleted, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="relative"
    >
      <GlassCard className={`p-4 transition-all duration-500 ${isActive ? 'border-accent-blue shadow-glow-blue' : isCompleted ? 'border-accent-emerald/30' : 'opacity-50'}`}>
        <div className="flex items-start gap-4">
          {/* Status indicator */}
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${isCompleted ? 'bg-accent-emerald/15' : isActive ? 'bg-accent-blue/15' : 'bg-surface-overlay'}`}>
            {isCompleted ? <CheckCircle2 className="w-5 h-5 text-accent-emerald" /> : isActive ? <Loader2 className="w-5 h-5 text-accent-blue animate-spin" /> : step.icon}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-text-primary">Step {step.id}: {step.title}</h4>
              {isCompleted && <span className="text-[10px] text-accent-emerald font-mono">{step.duration}</span>}
            </div>
            <p className="text-xs text-text-secondary mt-1">{step.description}</p>

            {(isActive || isCompleted) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-3"
              >
                <p className="text-xs text-text-muted leading-relaxed">{step.detail}</p>
                {step.stats && (
                  <div className="flex gap-4 mt-2">
                    {Object.entries(step.stats).map(([key, val]) => (
                      <span key={key} className="text-[10px] text-text-muted">
                        <span className="text-text-secondary font-medium">{val.toLocaleString()}</span> {key}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </GlassCard>

      {/* Connector line */}
      {step.id < 6 && (
        <div className="flex justify-center py-1">
          <div className={`w-0.5 h-4 ${isCompleted ? 'bg-accent-emerald/30' : 'bg-border'}`} />
        </div>
      )}
    </motion.div>
  );
}

function AgentChat() {
  const [messages, setMessages] = useState([
    { role: 'agent', text: "👋 I'm Impact Advisor, your AI PM co-pilot. I've analyzed 523 feedback items across 4 sources. Ask me anything about your product's issues, priorities, or team workload." },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const suggestions = [
    'What are the top payment issues?',
    'How is team workload distributed?',
    'What are the top priorities?',
    'Show me security concerns',
    'What are the trending issues?',
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text = input) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = queryRAG(text);
      setMessages(prev => [...prev, { role: 'agent', text: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  return (
    <GlassCard className="flex flex-col h-[500px]">
      <div className="p-4 border-b border-border flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-text-primary">Ask the Agent</h3>
          <p className="text-[10px] text-text-muted">RAG-powered Q&A over your feedback data</p>
        </div>
        <span className="ml-auto badge-emerald text-[10px]">Online</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'bg-accent-blue text-white rounded-br-sm'
                : 'bg-surface-overlay text-text-primary rounded-bl-sm'
            }`}>
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-1 px-3 py-2">
            <span className="w-2 h-2 rounded-full bg-text-muted animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-2 h-2 rounded-full bg-text-muted animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-2 h-2 rounded-full bg-text-muted animate-bounce" style={{ animationDelay: '300ms' }} />
          </motion.div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div className="px-4 pb-2 flex gap-2 flex-wrap">
          {suggestions.map(s => (
            <button key={s} onClick={() => handleSend(s)} className="text-[10px] px-2.5 py-1 rounded-full bg-surface-overlay border border-border text-text-secondary hover:text-accent-blue hover:border-accent-blue/30 transition-all">
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t border-border flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Ask about issues, priorities, teams..."
          className="input-field flex-1 text-sm"
          id="agent-chat-input"
        />
        <button onClick={() => handleSend()} className="btn-primary px-3" id="agent-chat-send">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </GlassCard>
  );
}

export default function AgentPage() {
  const [runStep, setRunStep] = useState(6); // All completed by default for demo

  const trendIcon = (trend) => {
    if (trend === 'worsening') return <TrendingDown className="w-3.5 h-3.5 text-accent-rose" />;
    if (trend === 'improving') return <TrendingUp className="w-3.5 h-3.5 text-accent-emerald" />;
    return <Minus className="w-3.5 h-3.5 text-text-muted" />;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        title="AI Agent Workflow"
        subtitle="Autonomous feedback analysis pipeline — 6-step process"
        action={
          <button onClick={() => { setRunStep(0); let i = 0; const t = setInterval(() => { i++; setRunStep(i); if (i >= 6) clearInterval(t); }, 1500); }} className="btn-primary" id="run-agent">
            <Play className="w-4 h-4" /> Re-run Agent
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Workflow Pipeline */}
        <AnimatedSection>
          <div className="space-y-0">
            {agentSteps.map((step, i) => (
              <WorkflowStep
                key={step.id}
                step={step}
                isActive={runStep === i}
                isCompleted={runStep > i}
                delay={i * 0.15}
              />
            ))}
          </div>
        </AnimatedSection>

        {/* Chat + Insights */}
        <AnimatedSection delay={0.2}>
          <div className="space-y-4">
            <AgentChat />

            {/* Department Insights (condensed) */}
            <GlassCard className="p-4">
              <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent-purple" />
                Department Insights
              </h3>
              <div className="space-y-2.5">
                {departmentInsights.map(dept => (
                  <div key={dept.team} className="p-3 rounded-lg bg-surface-overlay/50 hover:bg-surface-overlay transition-colors">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span>{dept.icon}</span>
                      <span className="text-sm font-medium text-text-primary">{dept.team}</span>
                      {trendIcon(dept.trend)}
                      <span className={`ml-auto text-[10px] ${dept.trend === 'worsening' ? 'text-accent-rose' : dept.trend === 'improving' ? 'text-accent-emerald' : 'text-text-muted'}`}>
                        {dept.trend}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed line-clamp-2">{dept.summary}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
