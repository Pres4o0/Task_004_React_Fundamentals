import { useState } from 'react'

function TodoApp() {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');

    const addTodo = () => {
        if (inputValue.trim() === '') return;

        const newTodo = {
            id: Date.now(),
            text: inputValue
        };
        setTodos([...todos, newTodo]);
        setInputValue('');
    };

    const deleteTodo = (id) => {
        const updatedTodos = todos.filter(todo => todo.id !== id);
        setTodos(updatedTodos);
    };

    return (
        <>
            <h2>Todo List</h2>
            <input type='text' value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder='Enter todo'></input>
            <button onClick={addTodo}>Add</button>

            {todos.length === 0 ? (
                <p>No todos yet!</p>
            ) : (
                <ul>
                    {todos.map(todo => (
                        <li key={todo.id}>{todo.text}
                            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                        </li>
                    ))}
                </ul>
            )}
        </>
    )
}

export default TodoApp;