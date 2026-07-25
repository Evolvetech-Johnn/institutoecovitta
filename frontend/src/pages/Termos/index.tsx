import { Link } from 'react-router-dom';

export function Termos() {
  return (
    <section className="py-16 md:py-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl bg-white rounded-3xl shadow-sm p-8 md:p-12">
        <div className="border-b border-gray-100 pb-8 mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Termos de Uso</h1>
          <p className="text-gray-500">Última atualização: 03 de setembro de 2024</p>
        </div>
        
        <div className="prose prose-green max-w-none text-gray-600 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Aceitação dos Termos</h2>
            <p className="mb-4">
              Bem-vindo ao Instituto Ecovitta. Estes Termos de Uso ("Termos") regem o uso 
              do nosso website, serviços e aplicações (coletivamente, "Serviços"). 
              Ao acessar ou usar nossos Serviços, você concorda em ficar vinculado a estes Termos.
            </p>
            <p>
              Se você não concordar com qualquer parte destes Termos, não poderá acessar 
              ou usar nossos Serviços. Estes Termos se aplicam a todos os visitantes, 
              usuários e outras pessoas que acessam ou usam os Serviços.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Sobre o Instituto Ecovitta</h2>
            <p>
              O Instituto Ecovitta é uma organização dedicada à educação ambiental, 
              conservação da natureza e engajamento comunitário. Nossa missão é promover 
              a sustentabilidade e a consciência ambiental através de projetos educacionais 
              e iniciativas de conservação.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Uso Permitido</h2>
            <p className="mb-2">Você pode usar nossos Serviços para:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Acessar informações sobre nossos projetos e atividades</li>
              <li>Cadastrar-se como voluntário ou apoiador</li>
              <li>Participar de nossas iniciativas educacionais</li>
              <li>Entrar em contato conosco</li>
              <li>Compartilhar nosso conteúdo (com devida atribuição)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">17. Contato</h2>
            <p className="mb-4">
              Se você tiver dúvidas sobre estes Termos de Uso, entre em contato conosco:
            </p>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <p className="font-bold text-gray-900 mb-2">Instituto Ecovitta</p>
              <p>Rua Pensilvania, 314, Jd Kennedy</p>
              <p>Londrina - PR</p>
              <p>E-mail: juridico@institutoecovitta.org</p>
              <p>WhatsApp: +55 43 999301000</p>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-100 flex gap-4 justify-center">
          <Link to="/" className="px-6 py-3 bg-green-700 text-white font-medium rounded-full hover:bg-green-800 transition-colors">
            Voltar ao Site
          </Link>
          <Link to="/politica-privacidade" className="px-6 py-3 bg-white text-green-700 font-medium rounded-full border border-green-200 hover:bg-green-50 transition-colors">
            Política de Privacidade
          </Link>
        </div>
      </div>
    </section>
  );
}
