import { useState } from "react";
import "./App.css";
// import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';


// 各ページコンポーネント
import LoginForm from './pages/LoginForm'

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <LoginForm />
    </>
  );
}

export default App;
