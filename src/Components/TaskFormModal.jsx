import { useState } from "react";
import styles from "./TaskFormModal.module.css";

function TaskFormModal(props) {

  const [title, setTitle] = useState(
    props.task ? props.task.title : ""
  );

  const [description, setDescription] = useState(
    props.task ? props.task.description : ""
  );

  const [status, setStatus] = useState(
    props.task ? props.task.status : "Pending"
  );

  const [endDate, setEndDate] = useState(
    props.task ? props.task.endDate : ""
  );

  function handleSubmit(e) {

    e.preventDefault();

    const taskData = {
      title,
      description,
      status,
      endDate
    };

    props.task ? props.onUpdate(taskData) : props.onAdd(taskData);
  }

  return (

    <div
      className={styles.backdrop}
      onClick={props.onClose}
    >

      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >

        <h2>
          {props.task ? "Update Task" : "Add New Task"}
        </h2>

        <form onSubmit={handleSubmit}>

          <div className={styles.formGroup}>

            <label>Task Title</label>

            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

          </div>

          <div className={styles.formGroup}>

            <label>Description</label>

            <textarea
              type="text"
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

          </div>

          <div className={styles.formGroup}>

            <label>Status</label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >

              <option value="Pending">Pending</option>

              <option value="In Progress">In Progress</option>

              <option value="Completed">Completed</option>

            </select>

          </div>

          <div className={styles.formGroup}>

            <label>End Date</label>

            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />

          </div>

          <div className={styles.modalActions}>

            <button
              type="button"
              className={styles.cancelButton}
              onClick={props.onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.saveButton}
            >
              {props.task ? "Update Task" : "Save Task"}
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default TaskFormModal;
