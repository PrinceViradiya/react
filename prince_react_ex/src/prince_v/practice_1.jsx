import React, { useState } from 'react';
import Todolist from './todolist/todolist.jsx';
import TodolistWithCheckbox from './todolist/todolistWithCheckbox.jsx';
import Contectbook from './contectbook/contectbook.jsx';
import Callculator from './callaculator/callculator.jsx';

function App() {
  const [currentComponent, setCurrentComponent] = useState('calculator');

  const renderComponent = () => {
    switch(currentComponent) {
      case 'todolist':
        return <Todolist />;
      case 'todolistWithCheckbox':
        return <TodolistWithCheckbox />;
      case 'contactbook':
        return <Contectbook />;
      case 'calculator':
        return <Callculator />;
      default:
        return <Callculator />;
    }
  };

  return (
    <div>
      <nav style={{marginBottom: '20px'}}>
        <button onClick={() => setCurrentComponent('calculator')}>Calculator</button>
        <button onClick={() => setCurrentComponent('todolist')}>Todo List</button>
        <button onClick={() => setCurrentComponent('todolistWithCheckbox')}>Todo with Checkbox</button>
        <button onClick={() => setCurrentComponent('contactbook')}>Contact Book</button>
      </nav>
      
      {renderComponent()}
    </div>
  );
}

export default App;
