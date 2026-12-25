
import { useState } from "react";
import TaskCard from "./TaskCard";
import styles from "./TaskList.module.css";

function TaskList(props) {

  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [endDate, setEndDate] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !description.trim() || !endDate) {
      return;
    }

    const date = new Date(endDate + "T12:00:00");

    const formattedDate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });

    props.addTask({
      title: title,
      description: description,
      status: status,
      endDate: formattedDate
    });

    setTitle("");
    setDescription("");
    setStatus("Pending");
    setEndDate("");
    setShowForm(false);
  };

  return (
    <div className={styles.container}>

      <div className={styles.top}>
        <h3>TASKLIST COMPONENT</h3>

        <button
          className={styles.addBtn}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "+ Add Task"}
        </button>
      </div>

      {showForm && (
        <form
          className={styles.form}
          onSubmit={handleSubmit}
        >
          <h2>Add New Task</h2>

          <input
            type="text"
            placeholder="Enter Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Enter Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <label>End Date</label>

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />

          <button type="submit" className={styles.saveBtn}>
            Save Task
          </button>
        </form>
      )}

      
{props.tasks.length === 0 ? (

  <div className={styles.empty}>
    <p>
      No tasks yet. Click <strong>+ Add Task</strong> to create one.
    </p>
  </div>

) : (

  <div className={styles.taskList}>
    {props.tasks.map((task) => {
      console.log(task)
      return(
      
      <TaskCard
        key={task.id}
        title={task.title}
        description={task.description}
        status={task.status}
        endDate={task.endDate}
        onDelete={() => props.deleteTask(task.id)}
      />
    )})}
  </div>

)}

    </div>
  );
}

export default TaskList;