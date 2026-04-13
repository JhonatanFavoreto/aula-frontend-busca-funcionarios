import styles from './CardFuncionario.module.css';

export default function CardFuncionario({ dados }) {
    const { nome, cargo, foto } = dados;

    return (
        <div className={styles.card}>
            <img src={foto} alt={nome} className={styles.foto} />
            <h3 className={styles.nome}>{nome}</h3>
            <p className={styles.cargo}>{cargo}</p>
        </div>
    );
}
