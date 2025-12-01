import { useState } from 'react'
import { invoke } from '@tauri-apps/api/core'

function App() {
  const [greetMsg, setGreetMsg] = useState('')
  const [name, setName] = useState('')

  async function greet() {
    setGreetMsg(await invoke('greet', { name }))
  }

  return (
    <div className="flex-center flex-column h-full p-lg">
      <h1 className="text-primary mb-lg">AgentX Desktop</h1>

      <div className="mb-md">
        <input
          id="greet-input"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Enter a name..."
          style={{
            padding: '8px 12px',
            borderRadius: '4px',
            border: '1px solid #d9d9d9',
            marginRight: '8px'
          }}
        />
        <button
          type="button"
          onClick={greet}
          style={{
            padding: '8px 16px',
            borderRadius: '4px',
            border: 'none',
            backgroundColor: '#1890ff',
            color: '#fff',
            cursor: 'pointer'
          }}
        >
          Greet
        </button>
      </div>

      {greetMsg && (
        <p className="text-success">{greetMsg}</p>
      )}
    </div>
  )
}

export default App
