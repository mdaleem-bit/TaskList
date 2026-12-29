import { useState } from "react";

import Header from "./Components/Header";
import TaskFormModal from "./Components/TaskFormModal";
import TaskList from "./Components/TaskList";
import Footer from "./Components/Footer";
import styles from "./App.module.css";

function App() {

  const [tasks, setTasks] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Add Task
  function addTask(newTask) {
    setTasks(prevTasks => [
      ...prevTasks,
      {
        ...newTask,
        id: Date.now()
      }
    ]);

    setShowModal(false);
  }

  // Delete Task
  function deleteTask(id) {
    setTasks(prevTasks =>
      prevTasks.filter(task => task.id !== id)
    );
  }

  // Edit Task
  function editTask(task) {
    setEditingTask(task);
    setShowModal(true);
    
  }
 

  // Update Task
  function updateTask(updatedTask) {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === editingTask.id
          ? {...task, ...updatedTask}
          : task
      )
    );

    setEditingTask(null);
    setShowModal(false);
  }

  // Update Status
  function updateStatus(id, newStatus) {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );
  }

  // Close Modal
  function closeModal() {
    setShowModal(false);
    setEditingTask(null);
  }

  return (
    <div className={styles.app}>

      <Header />

      <main className={styles.main}>

        <TaskList
          tasks={tasks}
          onAdd={() => {
            setEditingTask(null);
            setShowModal(true);
          }}
          onDelete={deleteTask}
          onEdit={editTask}
          onStatusChange={updateStatus}
        />

      </main>

      <Footer />

      {showModal && (
        <TaskFormModal
          task={editingTask}
          onAdd={addTask}
          onUpdate={updateTask}
          onClose={closeModal}
        />
      )}

    </div>
  );
}

export default App;

