import React, { useState } from 'react';
import { usePGOS } from '../context/PGOSContext';
import { BookOpen, Plus, Tag } from 'lucide-react';
import { motion } from 'motion/react';

const QuickNotes = ({ theme }: { theme: any }) => {
  const { state, addNote } = usePGOS();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      addNote(title, content, ['quick-note']);
      setTitle('');
      setContent('');
      setIsAdding(false);
    }
  };

  return (
    <div className={`p-6 rounded-2xl border shadow-sm ${theme.card} h-full`}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold flex items-center gap-2">
          <BookOpen className={`w-4 h-4 ${theme.icon}`} />
          Cognitive Journal
        </h3>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className={`p-1.5 rounded-full hover:bg-slate-100 transition-colors ${isAdding ? 'bg-slate-100' : ''}`}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {isAdding ? (
        <motion.form 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          onSubmit={handleSubmit}
          className="space-y-3 mb-4"
        >
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-200"
            autoFocus
          />
          <textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-200 min-h-[80px]"
          />
          <div className="flex justify-end gap-2">
            <button 
              type="button" 
              onClick={() => setIsAdding(false)}
              className="px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-700"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className={`px-3 py-1.5 text-xs font-medium rounded-lg text-white ${theme.accent}`}
            >
              Save Note
            </button>
          </div>
        </motion.form>
      ) : (
        <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
          {state.notes.length === 0 ? (
            <p className="text-sm opacity-50 text-center py-4 italic">No notes yet. Capture your thoughts.</p>
          ) : (
            state.notes.slice().reverse().map((note) => (
              <motion.div 
                key={note.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-3 rounded-xl bg-slate-50/50 border border-slate-100 hover:border-slate-200 transition-colors group"
              >
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-sm font-medium">{note.title}</h4>
                  <span className="text-[10px] opacity-40">{new Date(note.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-xs opacity-70 line-clamp-2">{note.content}</p>
                <div className="flex gap-1 mt-2">
                  {note.tags.map(tag => (
                    <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 flex items-center gap-1">
                      <Tag className="w-2 h-2" /> {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default QuickNotes;
