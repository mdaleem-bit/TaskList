
import styles from "./TaskCard.module.css";

function TaskCard(props) {

  const statusClass = {
    Completed: styles.completed,
    "In Progress": styles.inProgress,
    Pending: styles.pending
  };

  return (
    <div className={`${styles.card} ${statusClass[props.status]}`}>

      <div className={styles.cardHeader}>

        <h2>{props.title}</h2>

        <span className={`${styles.status} ${statusClass[props.status]}`}>
          {props.status}
        </span>

      </div>

      <p className={styles.description}>
        {props.description}
      </p>

      <div className={styles.cardFooter}>

        <p>End Date: {props.endDate}</p>

        <button
          className={styles.deleteBtn}
          onClick={props.onDelete}>
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;