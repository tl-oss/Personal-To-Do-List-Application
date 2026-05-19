import { useState, useEffect } from 'react'
import { Plus, Check, Trash2, ListTodo } from 'lucide-react'

interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

const STORAGE_KEY = 'vibe-todo-data'

const mockTodos: Todo[] = [
  {
    id: 'mock-1',
    text: '欢迎使用 Vibe Todo 🎉',
    completed: false,
    createdAt: Date.now() - 86400000
  },
  {
    id: 'mock-2',
    text: '点击左侧圆圈标记任务完成',
    completed: true,
    createdAt: Date.now() - 172800000
  },
  {
    id: 'mock-3',
    text: '悬停在任务上可以删除',
    completed: false,
    createdAt: Date.now() - 259200000
  },
  {
    id: 'mock-4',
    text: '你的数据会自动保存到本地',
    completed: false,
    createdAt: Date.now() - 345600000
  }
]

const loadTodos = (): Todo[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed)) {
        return parsed
      }
    }
  } catch (e) {
    console.warn('Failed to parse todos from localStorage:', e)
  }
  return mockTodos
}

function App() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos)
  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    if (input.trim()) {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        text: input.trim(),
        completed: false,
        createdAt: Date.now()
      }
      setTodos([newTodo, ...todos])
      setInput('')
    }
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  return (
    <div className="min-h-screen flex items-start justify-center py-16 px-4">
      <div className="w-full max-w-lg">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <ListTodo className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Vibe Todo</h1>
            <p className="text-purple-300/60 text-sm font-light">极简主义 · 专注当下</p>
          </div>
        </div>

        <div className="flex gap-3 mb-8">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="添加新的待办事项..."
            className="flex-1 px-5 py-3.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all font-light"
          />
          <button
            onClick={addTodo}
            className="px-5 py-3.5 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-2xl transition-all shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 active:scale-95"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {todos.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                <ListTodo className="w-10 h-10 text-purple-400/30" />
              </div>
              <p className="text-white/30 font-light">还没有待办事项</p>
              <p className="text-white/20 text-sm mt-1">添加一个开始吧</p>
            </div>
          ) : (
            todos.map(todo => (
              <div
                key={todo.id}
                className={`flex items-center gap-4 p-4 rounded-2xl backdrop-blur-sm transition-all duration-300 group ${
                  todo.completed
                    ? 'bg-white/3 border border-white/5'
                    : 'bg-white/5 border border-white/10 hover:bg-white/8 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                    todo.completed
                      ? 'bg-purple-500 border-purple-500 text-white'
                      : 'border-white/30 hover:border-purple-400'
                  }`}
                >
                  {todo.completed && <Check className="w-3.5 h-3.5" />}
                </button>
                <span
                  className={`flex-1 transition-all duration-300 ${
                    todo.completed
                      ? 'text-white/30 line-through font-light'
                      : 'text-white font-light'
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-white/30 hover:text-red-400 transition-all hover:bg-red-500/10 rounded-xl"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {todos.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-white/20 text-sm font-light">
              {todos.filter(t => t.completed).length} / {todos.length} 已完成
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
