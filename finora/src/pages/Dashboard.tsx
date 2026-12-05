import styles from "./Dashboard.module.css";

import {
  FiHome,
  FiList,
  FiTrendingUp,
  FiTrendingDown,
  FiPieChart,
  FiSettings,
  FiLogOut,
  FiPlus,
  FiDollarSign,
} from "react-icons/fi";

function Dashboard() {
  return (
    <div className={styles.containerPrincipal}>
      <aside className={styles.containerSidebar}>
        <div className={styles.logo}>
          <h2>AlbarFin</h2>
          <p>Controle Financeiro</p>
        </div>

        <nav className={styles.menu}>
          <ul>
            <li>
              <FiHome /> Visão geral
            </li>
            <li>
              <FiList /> Transações
            </li>
            <li>
              <FiTrendingUp /> Receitas
            </li>
            <li>
              <FiTrendingDown /> Despesas
            </li>
            <li>
              <FiPieChart /> Relatórios
            </li>
            <li>
              <FiSettings /> Configurações
            </li>
          </ul>
        </nav>

        <button className={styles.buttonSair}>
          <FiLogOut /> Sair da conta
        </button>
      </aside>

      <main className={styles.containerMain}>
        <header className={styles.header}>
          <div>
            <h1>Meu Dashboard</h1>
            <p>Organize suas finanças em um só lugar.</p>
          </div>

          <button className={styles.buttonTransacao}>
            <FiPlus /> Nova transação
          </button>
        </header>

        <section className={styles.containerCards}>
          <div className={styles.card}>
            <FiDollarSign />
            <h3>Saldo disponível</h3>
            <h2>R$ 4.250,00</h2>
          </div>

          <div className={styles.card}>
            <FiTrendingUp />
            <h3>Receitas</h3>
            <h2>R$ 6.000,00</h2>
          </div>

          <div className={styles.card}>
            <FiTrendingDown />
            <h3>Despesas</h3>
            <h2>R$ 1.750,00</h2>
          </div>
        </section>

        <section className={styles.containerGraficos}>
          <div className={styles.graficoFinanceiro}>
            <h3>Movimentação financeira</h3>
          </div>

          <div className={styles.graficoDespesas}>
            <h3>Despesas por categoria</h3>
          </div>
        </section>

        <section className={styles.containerTransacoes}>
          <h3>Últimas transações</h3>

          <table className={styles.tabela}>
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Data</th>
                <th>Valor</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Salário</td>
                <td>Receita</td>
                <td>05/12/2026</td>
                <td>+ R$ 3.000,00</td>
              </tr>

              <tr>
                <td>Supermercado</td>
                <td>Alimentação</td>
                <td>04/12/2026</td>
                <td>- R$ 250,00</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
