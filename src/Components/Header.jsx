
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>

        <h1>Task List</h1>

        <span>
          React JS Assignment UI Prototype
        </span>

      </div>
    </header>
  );
}

export default Header;

