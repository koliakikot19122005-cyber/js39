import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
    import StatefulCounter from './StatelessMessage';
import StatelessMessage from './useState';

function App() {
  return (
    <div>
      <StatefulCounter />

      <StatelessMessage
        text="Я Stateless компонент і отримую дані через props"
      />
    </div>
  );
}

export default App;
