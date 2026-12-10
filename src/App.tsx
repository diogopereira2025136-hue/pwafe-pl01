type Perfil = {
  nome: string;
  curso: string;
  ano: number;
  cidade: string;
  interesses: string[];
  procuraEstagio: boolean;
};

const perfil: Perfil = {
  nome: 'Diogo Pereira',
  curso: 'Desenvolvimento de Software',
  ano: 2,
  cidade: 'Porto',
  interesses: ['React', 'TypeScript', 'Jogos'],
  procuraEstagio: true,
};

function saudacao(hora: number): string {
  if (hora < 12) return 'Bom dia';
  if (hora < 20) return 'Boa tarde';
  return 'Boa noite';
}

export default function App() {
  const hora = new Date().getHours();
  return (
    <main>
      <p>{saudacao(hora)}! Eu sou</p>
      <h1>{perfil.nome}</h1>
      <p>Curso: {perfil.curso}</p>
      <p>Ano: {perfil.ano}.º</p>
      <p>Cidade: {perfil.cidade}</p>
      <p>Interesses: {perfil.interesses.join(', ')}</p>
      <p>Para o ano estou no {perfil.ano + 1}.º ano.</p>
    </main>
  );
}
