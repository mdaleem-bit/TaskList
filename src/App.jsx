
import { useState } from "react";
import Header from "./Components/Header";
import TaskList from "./Components/TaskList";
import Footer from "./Components/Footer";
import styles from "./App.module.css";

// [
//   {key: 1},

// ]


function App() {

  const [tasks, setTasks] = useState([
  ]);

  // Add Task
  const addTask = (newTask) => {
    setTasks((prevTasks) => [
      ...prevTasks,
      {
        ...newTask,
        id: Date.now()
      }
    ]);
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks((prevTasks) =>

      prevTasks.filter((task) => task.id !== id)
        
    );
  };

  return (
    <div className={styles.container}>

      <Header />

      <TaskList
        tasks={tasks}
        addTask={addTask}
        deleteTask={deleteTask}
      />

      <Footer />

    </div>
  );
}

export default App;