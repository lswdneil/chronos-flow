import React, { useState, useEffect } from 'react';
import { BucketItem } from '../types';
import { Plus, CheckCircle2, Circle, Trash2, ListTodo } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BucketList: React.FC = () => {
  const [items, setItems] = useState<BucketItem[]>([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('chronos_bucket_list');
    if (saved) {
      const parsed = JSON.parse(saved);
      setItems(parsed.map((item: any) => ({ ...item, createdAt: new Date(item.createdAt) })));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('chronos_bucket_list', JSON.stringify(items));
  }, [items]);

  const addItem = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;
    
    const newItem: BucketItem = {
      id: Math.random().toString(36).substr(2, 9),
      text: inputValue.trim(),
      completed: false,
      createdAt: new Date()
    };
    
    setItems([newItem, ...items]);
    setInputValue('');
  };

  const toggleItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="glass-card p-8 rounded-none space-y-8 border-zinc-800/20">
      <div className="flex items-center gap-2">
        <ListTodo className="w-3.5 h-3.5 text-zinc-600" />
        <h2 className="text-[10px] font-display font-bold uppercase tracking-[0.3em] text-zinc-500">Bucket List</h2>
      </div>

      <p className="text-[10px] text-zinc-600 italic font-light tracking-tight">
        "在迷雾散去前，还有哪些未竟的愿望？"
      </p>

      <form onSubmit={addItem} className="relative">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="添加愿望..."
          className="w-full p-4 pr-12 bg-zinc-800/10 border border-zinc-800/30 rounded-none focus:border-[#b87b66]/50 outline-none text-[10px] text-zinc-500 placeholder:text-zinc-700 transition-all"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-zinc-700 hover:text-[#b87b66] active:text-[#f97316] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </form>

      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence initial={false}>
          {items.length === 0 ? (
            <div className="text-center py-12 text-zinc-800">
              <p className="text-[9px] uppercase tracking-[0.2em] font-bold">空无一物</p>
            </div>
          ) : (
            items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-between p-4 border border-zinc-800/20 bg-zinc-900/10 group"
              >
                <div 
                  className="flex items-center gap-4 cursor-pointer flex-1"
                  onClick={() => toggleItem(item.id)}
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-zinc-700" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 text-zinc-800" />
                  )}
                  <span className={`text-[10px] font-light tracking-tight ${item.completed ? 'text-zinc-800 line-through' : 'text-zinc-500'}`}>
                    {item.text}
                  </span>
                </div>
                <button
                  onClick={() => deleteItem(item.id)}
                  className="p-1 text-zinc-800 hover:text-zinc-600 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
