"use client";

import Image from 'next/image';
import { useState, useMemo } from 'react';
// import the database and capital lists as JSON.  The JSON modules are resolved via Next.js
import data from './data/database.json';
import capitals from './data/capitals.json';

type Vehicle = {
  Marca: string;
  Modelo: string;
  ANO: string;
  'PREÇO DE VENDA': number;
  TECNOLOGIA: string;
  'BATERIA': string;
  'Heliar_Amperagem': string;
  'Economica_Amperagem': string;
  'Heliar_Modelo': string;
  'Economica_Modelo': string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};

export default function HomePage() {
  // state for city selection
  const [cityInput, setCityInput] = useState('');
  const [selectedCity, setSelectedCity] = useState<{ city: string; state: string } | null>(null);
  // state for vehicle selection
  const [carInput, setCarInput] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  // filter capitals based on input; if no input, show the first few capitals as default suggestions
  const filteredCities = useMemo(() => {
    if (!cityInput) {
      // return a default list of capitals to suggest
      return capitals.slice(0, 8);
    }
    const query = cityInput.toLowerCase();
    return capitals.filter((cap) => `${cap.city}, ${cap.state}`.toLowerCase().includes(query));
  }, [cityInput]);

  // filter vehicles based on car input
  const filteredCars = useMemo(() => {
    if (!carInput) {
      return [];
    }
    const q = carInput.toLowerCase();
    // limit results to 10 for performance
    return (data as Vehicle[])
      .filter(
        (item) =>
          item.Marca.toLowerCase().includes(q) ||
          item.Modelo.toLowerCase().includes(q) ||
          `${item.Marca} ${item.Modelo}`.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [carInput]);

  // price calculations when a vehicle is selected
  const basePrice: number = selectedVehicle ? Number(selectedVehicle['PREÇO DE VENDA']) || 0 : 0;
  // Heliar é 3% mais barato que a base
  const helPrice: number = selectedVehicle ? +(basePrice * 0.97).toFixed(2) : 0;
  // Econômica é 5% mais barata que a base
  const ecoPrice: number = selectedVehicle ? +(basePrice * 0.95).toFixed(2) : 0;
  // Preço à vista via PIX/dinheiro: sempre 3% abaixo do preço parcelado
  const mouraPixPrice: number = selectedVehicle ? +(basePrice * 0.97).toFixed(2) : 0;
  const helPixPrice: number = selectedVehicle ? +(helPrice * 0.97).toFixed(2) : 0;
  const ecoPixPrice: number = selectedVehicle ? +(ecoPrice * 0.97).toFixed(2) : 0;

  // format as BRL currency
  const formatPrice = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  // determine tecnologia for economica
  const ecoTech = selectedVehicle && (selectedVehicle?.TECNOLOGIA) ?? '—' === 'SLI' ? 'SLI' : 'Não aplicável';

  // current year for footer (avoid calling new Date in JSX)
  const currentYear = new Date().getFullYear();

  // FAQ items replicating as no-nonsense answers. These respond to common doubts.
  const faqItems = [
    {
      question: 'Não encontrei a bateria para o meu carro. E agora?',
      answer:
        'Caso o modelo do seu veículo não esteja em nossa lista, fale conosco pelo WhatsApp ou telefone. Nossa equipe irá ajudá‑lo a identificar a bateria equivalente para o seu carro.',
    },
    {
      question: 'E se o problema não for bateria?',
      answer:
        'Todos os pedidos incluem teste gratuito da bateria atual. Se o problema não for bateria, você não paga nada. Nossos técnicos irão orientá‑lo sobre o melhor procedimento.',
    },
    {
      question: 'Como faço para realizar o pagamento?',
      answer:
        'O pagamento é realizado apenas no ato da instalação. Aceitamos cartão de crédito/débito, PIX e dinheiro. Você escolhe a forma de pagamento no momento da entrega.',
    },
  ];
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="w-full flex flex-col min-h-screen">
      {/* Header */}
      <header className="w-full border-b bg-white py-2 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* simple textual logo; if you have a graphic logo for Baterias ON place it in /public and reference via Image */}
          <span className="text-primary font-bold text-xl">Baterias ON</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#faq" className="hover:underline">Perguntas Frequentes</a>
          <a href="#sobre" className="hover:underline">Sobre</a>
          <a href="#contato" className="hover:underline">Fale conosco</a>
        </nav>
        <div className="flex items-center gap-2 text-sm">
          <span className="hidden md:inline">Ligue agora</span>
          <span className="font-semibold text-primary">11 97090-1461</span>
        </div>
      </header>

      {/* Hero section */}
      <section className="bg-light py-12 px-4 md:px-12 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4">
            A bateria do seu carro entregue e instalada em até 50&nbsp;minutos
          </h1>
          <p className="text-lg md:text-xl mb-6">Instalação gratuita no local e pagamento apenas na entrega.</p>
          <div className="flex flex-col md:flex-row gap-4">
            <button
              className="bg-secondary text-white font-semibold py-3 px-6 rounded-md hover:opacity-90"
              onClick={() => {
                // scroll to the selection section
                const el = document.getElementById('selecionar');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Peça Agora
            </button>
            <button
              className="bg-primary text-white font-semibold py-3 px-6 rounded-md hover:opacity-90"
              onClick={() => {
                const el = document.getElementById('selecionar');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Confira os Preços
            </button>
          </div>
        </div>
        <div className="flex-1 hidden md:block">
          {/* Example hero image for decorative purposes. Replace or remove as desired. */}
          <Image
            src="/images/moura-sli.png"
            alt="Bateria Moura"
            width={400}
            height={300}
            className="object-contain"
            priority
          />
        </div>
      </section>

      {/* Step-by-step section */}
      <section id="selecionar" className="py-12 px-4 md:px-12 bg-white shadow-inner">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-primary mb-8">
          Precisando de bateria para o seu carro?
        </h2>
        {/* Step 1: City selection */}
        {!selectedCity && (
          <div className="max-w-xl mx-auto mb-8">
            <label className="block text-sm font-medium mb-2 text-primary">Selecione o local da entrega</label>
            <div className="relative">
              <input
                type="text"
                value={cityInput}
                onChange={(e) => {
                  setCityInput(e.target.value);
                  setSelectedCity(null);
                }}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Digite sua cidade..."
              />
              {cityInput && (
                <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {filteredCities.length > 0 ? (
                    filteredCities.map((c, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-2 hover:bg-light cursor-pointer text-sm"
                        onClick={() => {
                          setSelectedCity(c);
                          setCityInput(`${c.city}, ${c.state}`);
                        }}
                      >
                        {c.city}, {c.state}
                      </div>
                    ))
                  ) : (
                    <div className="px-3 py-2 text-sm text-gray-500">Nenhuma cidade encontrada</div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
        {/* Step 2: Vehicle selection */}
        {selectedCity && !selectedVehicle && (
          <div className="max-w-xl mx-auto mb-8">
            <label className="block text-sm font-medium mb-2 text-primary">Selecione o veículo</label>
            <div className="relative">
              <input
                type="text"
                value={carInput}
                onChange={(e) => {
                  setCarInput(e.target.value);
                  setSelectedVehicle(null);
                }}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Digite marca ou modelo..."
              />
              {carInput && (
                <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {filteredCars.length > 0 ? (
                    filteredCars.map((v, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-2 hover:bg-light cursor-pointer text-sm"
                        onClick={() => {
                          setSelectedVehicle(v);
                          setCarInput(`${v.Marca} ${v.Modelo} (${v.ANO})`);
                        }}
                      >
                        {v.Marca} {v.Modelo} • {v.ANO}
                      </div>
                    ))
                  ) : (
                    <div className="px-3 py-2 text-sm text-gray-500">Nenhum veículo encontrado</div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
        {/* Step 3: Show recommendation cards */}
        {selectedCity && selectedVehicle && (
          <div className="max-w-6xl mx-auto">
            <h3 className="text-xl md:text-2xl font-semibold text-primary mb-6 text-center">
              Recomendação de baterias para {selectedVehicle.Marca} {selectedVehicle.Modelo} ({selectedVehicle.ANO})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Moura card */}
              <div className="bg-white rounded-lg shadow p-4 flex flex-col">
                <Image
                  src="/images/moura-sli.png"
                  alt="Bateria Moura"
                  width={240}
                  height={160}
                  className="mx-auto mb-4 object-contain"
                />
                <p className="text-sm text-primary font-bold uppercase mb-1">
                  Em até 10× sem juros de
                </p>
                <p className="text-3xl font-extrabold text-primary mb-1">
                  {formatPrice(basePrice / 10)}
                </p>
                <p className="text-sm text-primary mb-3">
                  valor à vista {formatPrice(basePrice)}
                </p>
                <p className="text-xs font-medium bg-secondary text-white rounded-md px-2 py-1 text-center mb-3">
                  Desconto via PIX ou Dinheiro: {formatPrice(mouraPixPrice)}
                </p>
                <div className="text-sm space-y-1 mb-4">
                  <p><span className="font-semibold">Modelo:</span> {(selectedVehicle?.['BATERIA']) ?? '—'}</p>
                  <p><span className="font-semibold">Amperagem:</span> {(selectedVehicle?.['Heliar_Amperagem']) ?? '—'}</p>
                  <p><span className="font-semibold">Tecnologia:</span> {(selectedVehicle?.TECNOLOGIA) ?? '—'}</p>
                </div>
                <div className="text-sm space-y-1 mb-4">
                  <p><span className="font-semibold">GRÁTIS</span> entrega, teste e instalação</p>
                  <p>Pagamento na entrega: aceitamos cartão, PIX ou dinheiro</p>
                  <p>{24} meses de garantia</p>
                </div>
                <button className="mt-auto bg-secondary text-white font-semibold py-2 px-4 rounded-md hover:opacity-90">
                  Peça agora sua bateria!
                </button>
              </div>
              {/* Heliar card */}
              <div className="bg-white rounded-lg shadow p-4 flex flex-col">
                <Image
                  src="/images/heliar-sli.png"
                  alt="Bateria Heliar"
                  width={240}
                  height={160}
                  className="mx-auto mb-4 object-contain"
                />
                <p className="text-sm text-primary font-bold uppercase mb-1">
                  Em até 10× sem juros de
                </p>
                <p className="text-3xl font-extrabold text-primary mb-1">
                  {formatPrice(helPrice / 10)}
                </p>
                <p className="text-sm text-primary mb-3">
                  valor à vista {formatPrice(helPrice)}
                </p>
                <p className="text-xs font-medium bg-secondary text-white rounded-md px-2 py-1 text-center mb-3">
                  Desconto via PIX ou Dinheiro: {formatPrice(helPixPrice)}
                </p>
                <div className="text-sm space-y-1 mb-4">
                  <p><span className="font-semibold">Modelo:</span> {(selectedVehicle?.['Heliar_Modelo']) ?? 'Equivalente' || 'Equivalente'}</p>
                  <p><span className="font-semibold">Amperagem:</span> {(selectedVehicle?.['Heliar_Amperagem']) ?? '—'}</p>
                  <p><span className="font-semibold">Tecnologia:</span> {(selectedVehicle?.TECNOLOGIA) ?? '—'}</p>
                </div>
                <div className="text-sm space-y-1 mb-4">
                  <p><span className="font-semibold">GRÁTIS</span> entrega, teste e instalação</p>
                  <p>Pagamento na entrega: aceitamos cartão, PIX ou dinheiro</p>
                  <p>{24} meses de garantia</p>
                </div>
                <button className="mt-auto bg-secondary text-white font-semibold py-2 px-4 rounded-md hover:opacity-90">
                  Peça agora sua bateria!
                </button>
              </div>
              {/* Econômica card */}
              <div className="bg-white rounded-lg shadow p-4 flex flex-col">
                <Image
                  src="/images/economica-sli.png"
                  alt="Bateria Econômica"
                  width={240}
                  height={160}
                  className="mx-auto mb-4 object-contain"
                />
                <p className="text-sm text-primary font-bold uppercase mb-1">
                  Em até 10× sem juros de
                </p>
                <p className="text-3xl font-extrabold text-primary mb-1">
                  {formatPrice(ecoPrice / 10)}
                </p>
                <p className="text-sm text-primary mb-3">
                  valor à vista {formatPrice(ecoPrice)}
                </p>
                <p className="text-xs font-medium bg-secondary text-white rounded-md px-2 py-1 text-center mb-3">
                  Desconto via PIX ou Dinheiro: {formatPrice(ecoPixPrice)}
                </p>
                <div className="text-sm space-y-1 mb-4">
                  <p><span className="font-semibold">Modelo:</span> {(selectedVehicle?.['Economica_Modelo']) ?? 'Equivalente' || 'Equivalente'}</p>
                  <p><span className="font-semibold">Amperagem:</span> {(selectedVehicle?.['Economica_Amperagem']) ?? '—'}</p>
                  <p><span className="font-semibold">Tecnologia:</span> {ecoTech}</p>
                </div>
                <div className="text-sm space-y-1 mb-4">
                  <p><span className="font-semibold">GRÁTIS</span> entrega, teste e instalação</p>
                  <p>Pagamento na entrega: aceitamos cartão, PIX ou dinheiro</p>
                  <p>{18} meses de garantia</p>
                </div>
                <button className="mt-auto bg-secondary text-white font-semibold py-2 px-4 rounded-md hover:opacity-90">
                  Peça agora sua bateria!
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Sobre section */}
      <section id="sobre" className="py-12 px-4 md:px-12 bg-light">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Sobre a Baterias ON</h2>
        <p className="mb-3 text-sm md:text-base">
          A Baterias ON é a sua nova aliada na hora de trocar a bateria do carro. Inspirado no serviço
          oficial de entrega de baterias, o Baterias ON garante segurança, rapidez e praticidade.
          Aqui você pesquisa qual é a bateria ideal para o seu veículo e solicita a entrega com
          instalação gratuita, em até 50&nbsp;minutos. O pagamento só é feito no ato da instalação.
        </p>
        <p className="mb-3 text-sm md:text-base">
          Mais do que vender baterias, queremos oferecer uma experiência diferente: mais fácil,
          mais rápida, mais segura e totalmente personalizada. Experimente e conte para seus amigos!
        </p>
        <p className="text-sm md:text-base">Baterias ON Comércio de Baterias Ltda.</p>
      </section>

      {/* FAQ section */}
      <section id="faq" className="py-12 px-4 md:px-12 bg-white">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 text-center">Perguntas frequentes</h2>
        <div className="max-w-3xl mx-auto">
          {faqItems.map((item, idx) => (
            <div key={idx} className="border-b border-gray-200 py-3">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center text-left"
              >
                <span className="font-medium text-primary text-sm md:text-base">
                  {item.question}
                </span>
                <span className="text-primary font-bold text-xl">
                  {openFaq === idx ? '−' : '+'}
                </span>
              </button>
              {openFaq === idx && (
                <p className="mt-2 text-sm md:text-base text-gray-700">
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact section */}
      <section id="contato" className="py-12 px-4 md:px-12 bg-light">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 text-center">Fale conosco</h2>
        <form
          className="max-w-2xl mx-auto grid grid-cols-1 gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            // In a real application you would submit the data to an API or service.
            alert('Mensagem enviada! Entraremos em contato em breve.');
          }}
        >
          <input
            type="text"
            required
            placeholder="Nome"
            className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            required
            placeholder="Telefone"
            className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="email"
            required
            placeholder="E-mail"
            className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="CPF/CNPJ"
            className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="Código do pedido (opcional)"
            className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <select
            className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
            defaultValue=""
          >
            <option value="" disabled>
              Assunto
            </option>
            <option value="duvida">Dúvida</option>
            <option value="suporte">Suporte</option>
            <option value="elogio">Elogio</option>
            <option value="reclamacao">Reclamação</option>
          </select>
          <textarea
            placeholder="Mensagem"
            rows={4}
            className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="submit"
            className="bg-secondary text-white font-semibold py-2 px-4 rounded-md hover:opacity-90"
          >
            Enviar mensagem
          </button>
        </form>
      </section>

      {/* Privacy Policy section */}
      <section id="politica-privacidade" className="py-12 px-4 md:px-12 bg-white text-sm space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Política de privacidade</h2>
        <p>
          A sua privacidade é importante para nós. Todas as informações fornecidas através do Baterias ON
          são utilizadas apenas para o processamento de pedidos e atendimento ao cliente. Não
          compartilhamos seus dados com terceiros sem o seu consentimento. Os dados coletados
          podem incluir nome, telefone, e‑mail e dados de veículo para recomendação de baterias.
        </p>
        <p>
          Utilizamos protocolos de segurança e criptografia para proteger suas informações durante a
          transmissão. Você pode solicitar a exclusão ou atualização de seus dados a qualquer momento
          entrando em contato conosco.
        </p>
      </section>

      {/* Security Policy section */}
      <section id="politica-seguranca" className="py-12 px-4 md:px-12 bg-light text-sm space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Política de Segurança da Informação</h2>
        <p>
          Levamos a segurança da informação a sério e seguimos as melhores práticas do setor. Nossos
          sistemas utilizam conexões seguras (HTTPS) e seguem as diretrizes da Lei Geral de Proteção
          de Dados (LGPD). Realizamos backups periódicos e auditamos nossos processos para evitar
          acessos não autorizados.
        </p>
        <p>
          Caso você tenha alguma dúvida sobre a maneira como protegemos seus dados, entre em contato
          com nossa equipe de privacidade pelo canal de atendimento.
        </p>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-light py-8 px-4 md:px-12 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div>
            <h4 className="text-primary font-semibold mb-2">Sobre o serviço</h4>
            <ul className="space-y-1">
              <li><a href="#sobre" className="hover:underline">Quem somos</a></li>
              <li><a href="#faq" className="hover:underline">Perguntas frequentes</a></li>
              <li><a href="#contato" className="hover:underline">Fale conosco</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-primary font-semibold mb-2">Políticas</h4>
            <ul className="space-y-1">
              <li><a href="#politica-privacidade" className="hover:underline">Política de privacidade</a></li>
              <li><a href="#politica-seguranca" className="hover:underline">Política de Segurança da Informação</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-primary font-semibold mb-2">Contato</h4>
            <p className="mb-1">WhatsApp: 11 97090-1461</p>
            <p className="mb-1">E-mail: bateriason@bateriason.com</p>
            <p>Atendimento de segunda a sexta, das 9h às 18h</p>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-gray-500">
          &copy; {currentYear} Baterias ON — Todos os direitos reservados.
        </div>
      </footer>
    </main>
  );
}