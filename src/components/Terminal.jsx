import { useState } from 'react'

function Terminal({ onNavigate }) {
  const [output, setOutput] = useState([
    'Welcome to Bikash.dev',
    'Type "help" to see available commands.'
  ])

  const commands = {
    help: [
      'Available commands:',
      '  about',
      '  skills',
      '  projects',
      '  contact',
      '  clear'
    ],

    about: [
      'Software Engineer',
      'Interested in backend systems,',
      'distributed systems and system design.'
    ],

    skills: [
      'Java',
      'Spring Boot',
      'React',
      'SQL',
      'Microservices',
      'System Design'
    ],

    projects: [
      'Ticket Booking System',
      'Splitwise Clone',
      'More projects coming soon...'
    ],

    contact: [
      'Email: your-email@example.com',
      'GitHub: github.com/yourusername',
      'LinkedIn: linkedin.com/in/yourusername'
    ]
  }

  function executeCommand(command) {
    const normalizedCommand = command.trim().toLowerCase()

    if (normalizedCommand === 'clear') {
      setOutput([])
      return
    }

    const result = commands[normalizedCommand]

    const navigationCommands = [
    'about',
    'skills',
    'projects',
    'contact',
    'experience'
    ]

    if (navigationCommands.includes(normalizedCommand)) {
    setOutput(prev => [
        ...prev,
        `$ ${command}`,
        `Navigating to ${normalizedCommand}...`
    ])

    onNavigate(normalizedCommand)
    return
    }

    if (!result) {
      setOutput(prev => [
        ...prev,
        `$ ${command}`,
        `Command not found: ${command}`
      ])
      return
    }

    setOutput(prev => [
      ...prev,
      `$ ${command}`,
      ...result
    ])
  }

  return (
    <div className="terminal">
      <div className="terminal-header">
        <span>●</span>
        <span>●</span>
        <span>●</span>
        <span className="terminal-title">
          bikash@portfolio
        </span>
      </div>

      <div className="terminal-body">
        {output.map((line, index) => (
          <div key={index}>{line}</div>
        ))}

        <div className="terminal-input">
          <span>$</span>

          <input
            type="text"
            placeholder="type a command..."
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                executeCommand(event.target.value)
                event.target.value = ''
              }
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default Terminal