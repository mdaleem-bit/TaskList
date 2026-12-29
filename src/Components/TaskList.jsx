
import TaskCard from "./TaskCard";
import styles from "./TaskList.module.css";

function TaskList(props) {

  return (
    <section className={styles.container}>

      <div className={styles.sectionBar}>

        <h2>TASKLIST COMPONENT</h2>

        <button
          className={styles.addButton}
          onClick={props.onAdd}>
          + Add Task
        </button>

      </div>

      <div className={styles.taskList}>

        {props.tasks.length === 0 ? (

          <div className={styles.emptyState}>
            No tasks yet. Click + Add Task to create one.
          </div>

        ) : (

          props.tasks.map(task => (

            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => props.onDelete(task.id)}
              onEdit={() => props.onEdit(task)}
              onStatusChange={(newStatus) =>
                props.onStatusChange(task.id, newStatus)
              }
            />

          ))

        )}

      </div>

    </section>
  );
}

export default TaskList;