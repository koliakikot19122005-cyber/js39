import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
    
import deliverySlice from'./Redux/deliverySlice';
import store from'./Redux/store';

function App() {
  return (
    <div>
      <StatefulCounter />

      <StatelessMessage
        text="Reduxe and Slice"
      />
    </div>
  );
}

export default App;
