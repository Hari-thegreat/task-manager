import React from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

export default function App() {
  const logged = sessionStorage.getItem('user');
  return logged ? <Dashboard/> : <Login/>;
}
