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

import { HiSparkles } from "react-icons/hi2";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const dadosFinanceiros = [
  { mes: "Jul", receitas: 4000, despesas: 2000 },
  { mes: "Ago", receitas: 5000, despesas: 2800 },
  { mes: "Set", receitas: 4500, despesas: 1800 },
  { mes: "Out", receitas: 5500, despesas: 3000 },
  { mes: "Nov", receitas: 4800, despesas: 2500 },
  { mes: "Dez", receitas: 6000, despesas: 1750 },
];

const dadosDespesas = [
  { nome: "Alimentação", valor: 600 },
  { nome: "Moradia", valor: 500 },
  { nome: "Transporte", valor: 400 },
  { nome: "Lazer", valor: 250 },
];

const cores = ["#6935a8", "#a47bd4", "#d9c5f2", "#d05e79"];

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

        <div className={styles.containerIA}>
          <div className={styles.tituloIA}>
            <HiSparkles className={styles.iconeIA} />
            <h3>AlbarFin AI</h3>
          </div>

          <p>Sua inteligência financeira.</p>
          <span className={styles.emBreve}>Em breve</span>
        </div>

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

            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={dadosFinanceiros}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis dataKey="mes" fontSize={12} />

                <YAxis fontSize={11} />

                <Tooltip />

                <Legend wrapperStyle={{ fontSize: 11 }} />

                <Bar
                  dataKey="receitas"
                  name="Receitas"
                  fill="#6935a8"
                  radius={[4, 4, 0, 0]}
                />

                <Bar
                  dataKey="despesas"
                  name="Despesas"
                  fill="#d9c5f2"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className={styles.graficoDespesas}>
            <h3>Despesas por categoria</h3>

            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={dadosDespesas}
                  dataKey="valor"
                  nameKey="nome"
                  cx="50%"
                  cy="45%"
                  innerRadius={30}
                  outerRadius={50}
                  paddingAngle={3}
                >
                  {dadosDespesas.map((item, index) => (
                    <Cell key={item.nome} fill={cores[index % cores.length]} />
                  ))}
                </Pie>

                <Tooltip />

                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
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
