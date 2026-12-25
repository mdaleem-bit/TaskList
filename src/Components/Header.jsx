import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <h1>Task List</h1>
        <p>React JS Assignment UI Prototype</p>
      </div>
    </header>
  );
}

export default Header;
