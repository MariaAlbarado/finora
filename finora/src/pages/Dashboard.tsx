import styles from "./Dashboard.module.css";

function Dashboard() {
  return (
    <div className={styles.containerPrincipal}>
      <aside className={styles.containerSidebar}>
        <h2>AlbarFin</h2>
      </aside>
      <main className={styles.containerMain}>
        <h1>Dashboard</h1>
      </main>
    </div>
  );
}

export default Dashboard;
