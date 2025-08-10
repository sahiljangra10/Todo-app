// import { useState } from 'react';
// import { Container, Row, Col, Button, Form, ListGroup } from 'react-bootstrap';
// import './App.css';

// function App() {
//   const [tasks, setTasks] = useState([]);
//   const [newtask, setNewtask] = useState("");

//   return (
//     <div className="app-container">
//       <h1>To-Do App</h1>
//       <input 
//         type="text" 
//         placeholder="Enter new task" 
//         value={newtask} 
//         onChange={(e) => setNewtask(e.target.value)}
//       />
//       <button onClick={() => {
//         if (newtask.trim() !== "") {
//           setTasks([...tasks, newtask]);
//           setNewtask("");
//         }
//       }}>
//         Add Task
//       </button>
//       <ul>
//         {tasks.map((task, index) => (
//           <li key={index}>{task}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;


import React, { useState } from "react";
import { Container, Row, Col, Form, Button, ListGroup } from "react-bootstrap";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, newTask]);
      setNewTask("");
    }
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <h1 className="text-center mb-4">To-Do List</h1>
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              addTask();
            }}
          >
            <Row>
              <Col xs={8}>
                <Form.Control
                  type="text"
                  placeholder="Enter a task"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                />
              </Col>
              <Col xs={4}>
                <Button variant="primary" type="submit" className="w-100">
                  Add
                </Button>
              </Col>
            </Row>
          </Form>

          <ListGroup className="mt-4">
            {tasks.map((task, index) => (
              <ListGroup.Item
                key={index}
                className="d-flex justify-content-between align-items-center"
              >
                {task}
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => removeTask(index)}
                >
                  Delete
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
}

