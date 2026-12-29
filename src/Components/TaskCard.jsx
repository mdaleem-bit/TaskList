import styles from "./TaskCard.module.css";

function TaskCard(props) {
const { task } = props;

  const statusClass = {
    Completed: styles.completed,
    "In Progress": styles.inProgress,
    Pending: styles.pending
  };

  const formattedDate = new Date(
    task.endDate + "T00:00:00"
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  return (
    <article className={`${styles.card} ${statusClass[task.status]}`}>

      <div className={styles.taskHeader}>

        <h3>{task.title}</h3>

        <div className={styles.actions}>

          <select
            className={`${styles.status} ${statusClass[task.status]}`}
            value={task.status}
            onChange={(e) =>
              props.onStatusChange(e.target.value)
            }
          >

            <option value="Pending">Pending</option>

            <option value="In Progress">In Progress</option>

            <option value="Completed">Completed</option>

          </select>

          <button
            className={styles.editButton}
            onClick={props.onEdit}
            title="Edit Task"
          >
            ✏️
          </button>

        </div>

      </div>

      <p className={styles.description}>
        {task.description}
      </p>

      <div className={styles.taskMeta}>

        <span>
          End Date: {formattedDate}
        </span>

        <button
          className={styles.deleteButton}
          onClick={props.onDelete}
        >
          Delete
        </button>

      </div>

    </article>
  );
}

export default TaskCard;