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
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4 dark:bg-gray-900">
      <main className="w-full max-w-2xl rounded-2xl bg-white p-8 dark:bg-gray-800 text-center shadow-lg md:flex md:items-center md:gap-8 md:text-left">
        <div className="mx-auto mb-4 flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-sky-100 text-3xl dark:bg-sky-900 dark:text-sky-200 font-bold text-sky-700 md:mx-0 md:mb-0">
          {perfil.nome[0]}
        </div>
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{saudacao(hora)}! Eu sou</p>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{perfil.nome}</h1>
          <p className="text-gray-500 dark:text-gray-400">
            {perfil.curso} · {perfil.ano}.º ano · {perfil.cidade}
          </p>
          <p className="mt-2 text-gray-600 dark:text-gray-300">Para o ano estou no {perfil.ano + 1}.º ano.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
            <span className="rounded-full bg-sky-100 px-3 dark:bg-sky-900 dark:text-sky-200 py-1 text-sm font-semibold text-sky-700">{perfil.interesses[0]}</span>
            <span className="rounded-full bg-sky-100 px-3 dark:bg-sky-900 dark:text-sky-200 py-1 text-sm font-semibold text-sky-700">{perfil.interesses[1]}</span>
            <span className="rounded-full bg-sky-100 px-3 dark:bg-sky-900 dark:text-sky-200 py-1 text-sm font-semibold text-sky-700">{perfil.interesses[2]}</span>
          </div>
          {perfil.procuraEstagio && (
            <p className="mt-4 inline-block rounded-full bg-emerald-100 px-3 dark:bg-emerald-900 dark:text-emerald-200 py-1 text-sm font-semibold text-emerald-700">
              À procura de estágio
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
