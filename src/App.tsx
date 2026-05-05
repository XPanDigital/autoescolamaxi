import { useState, useEffect } from 'react';
import { 
  Car, Menu, ChevronRight, Star, ShieldCheck, 
  FileText, Bike, CheckCircle2, MapPin, Phone, 
  Clock, Instagram
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Para animações iniciais simulando o HTML original
    setTimeout(() => {
      setIsLoaded(true);
    }, 100);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const whatsappLink = "https://wa.me/5541999999999";
  const instagramLink = "https://www.instagram.com/autoescolamaxi/";
  const mapsLink = "https://maps.app.goo.gl/Rr9Zde79gtFzU4Cp6";

  return (
    <div className="antialiased selection:bg-red-200 selection:text-slate-900 overflow-x-hidden font-sans bg-[#fafafa] text-[#18181b]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
                <Car className="text-red-500 w-6 h-6" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">
                Autoescola <span className="text-red-600">Maxi</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#servicos" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Serviços</a>
              <a href="#diferenciais" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Por Que Nós?</a>
              <a href="#avaliacoes" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Avaliações</a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-full hover:bg-slate-800 transition-all active:scale-95">
                Falar no WhatsApp
              </a>
            </div>

            <button onClick={toggleMenu} className="md:hidden p-2 text-slate-900">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-200 px-4 py-6 shadow-xl flex flex-col gap-4 transition-all ${isMenuOpen ? 'block' : 'hidden'}`}>
          <a href="#servicos" onClick={closeMenu} className="text-base font-medium text-slate-600">Serviços</a>
          <a href="#diferenciais" onClick={closeMenu} className="text-base font-medium text-slate-600">Por Que Nós?</a>
          <a href="#avaliacoes" onClick={closeMenu} className="text-base font-medium text-slate-600">Avaliações</a>
          <a href={whatsappLink} onClick={closeMenu} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center justify-center px-5 py-3 bg-red-600 text-white text-base font-semibold rounded-xl">
            Matricule-se Agora
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-100/40 via-slate-50 to-slate-50 -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className={`max-w-2xl transition-all duration-700 ease-out ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-100/50 border border-red-200/50 text-red-800 text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                </span>
                Matrículas Abertas em Curitiba
              </div>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
                Sua independência <br/>
                <span className="text-slate-400">começa na</span> <br/>
                direção certa.
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
                Metodologia moderna, frota renovada e instrutores credenciados pelo Detran para você conquistar sua CNH com segurança e agilidade.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white text-base font-semibold rounded-full hover:bg-slate-800 transition-all hover:scale-105 active:scale-95">
                  Quero Tirar Minha CNH
                  <ChevronRight className="w-5 h-5" />
                </a>
                <a href="#servicos" className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 border border-slate-200 text-base font-medium rounded-full hover:bg-slate-50 transition-all">
                  Conheça os Serviços
                </a>
              </div>

              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=11" alt="Aluno" className="w-full h-full object-cover" /></div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=12" alt="Aluno" className="w-full h-full object-cover" /></div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=13" alt="Aluno" className="w-full h-full object-cover" /></div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=14" alt="Aluno" className="w-full h-full object-cover" /></div>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 text-red-500">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="text-sm font-medium text-slate-600">+ de 5.000 alunos aprovados</span>
                </div>
              </div>
            </div>

            {/* Right visual composition */}
            <div className={`relative lg:h-[600px] flex items-center justify-center transition-all duration-1000 delay-200 ease-out ${isLoaded ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
              <div className="absolute inset-0 bg-slate-100 rounded-[2rem] md:rounded-[3rem] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" alt="Pessoa dirigindo sorrindo" className="w-full h-full object-cover opacity-90 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 to-transparent"></div>
              </div>
              
              {/* Floating Glass Card */}
              <div className={`absolute -bottom-6 -left-6 md:bottom-10 md:-left-10 bg-white/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/50 max-w-xs transition-all duration-700 delay-500 ease-out ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 leading-tight">Alto índice de<br/>Aprovação</h3>
                  </div>
                </div>
                <p className="text-sm text-slate-600">Metodologia focada na sua segurança e preparo para o exame prático.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-slate-900 mb-4">Nossos Serviços</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Oferecemos treinamento completo para cada etapa da sua jornada como motorista.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Service 1 */}
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-200/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-slate-800 text-white">
                <Car className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3 text-white">Primeira CNH (Carro e Moto)</h3>
              <p className="text-slate-400">Tire sua habilitação nas categorias A, B ou AB com veículos novos e confortáveis.</p>
              <div className="mt-auto pt-8">
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-sm text-red-400 hover:text-red-300">
                  Saiba mais <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
            {/* Service 2 */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-slate-100 text-slate-900">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3 text-slate-900">Adição ou Mudança de Categoria</h3>
              <p className="text-slate-600">Evolua sua carteira para dirigir motos, ônibus ou caminhões com eficiência.</p>
              <div className="mt-auto pt-8">
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-sm text-slate-900 hover:text-red-600">
                  Saiba mais <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
            {/* Service 3 */}
            <div className="p-8 rounded-3xl bg-red-600 border border-slate-200/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-red-700/50 text-white">
                <Bike className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3 text-white">Aulas para Habilitados</h3>
              <p className="text-white/90">Tem CNH mas tem medo de dirigir? Nossos instrutores ajudam você a perder o medo.</p>
              <div className="mt-auto pt-8">
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-sm text-white hover:text-red-100">
                  Saiba mais <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="diferenciais" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                A melhor estrutura <br/> para o seu <span className="text-red-600">aprendizado</span>.
              </h2>
              <p className="text-lg text-slate-600 mb-10">
                Não somos apenas uma autoescola. Somos um centro de formação de condutores focado na excelência, oferecendo tecnologia e conforto para que você se preocupe apenas em aprender.
              </p>

              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-lg">Frota Nova e Revisada</h4>
                    <p className="text-slate-600 mt-1">Veículos hatch e SUV com ar-condicionado e direção elétrica.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-lg">Instrutores Qualificados</h4>
                    <p className="text-slate-600 mt-1">Profissionais pacientes e credenciados pelo DETRAN com alta taxa de aprovação.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-lg">Aulas Teóricas Dinâmicas</h4>
                    <p className="text-slate-600 mt-1">Aprenda legislação e direção defensiva sem a monotonia de turmas grandes.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-lg">Flexibilidade de Horários</h4>
                    <p className="text-slate-600 mt-1">Aulas práticas e teóricas nos turnos manhã, tarde e noite.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop" alt="Carro da autoescola" className="rounded-3xl w-full h-64 object-cover object-center shadow-lg" />
                  <img src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=2070&auto=format&fit=crop" alt="Aulas práticas" className="rounded-3xl w-full h-48 object-cover shadow-lg" />
                </div>
                <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1510154687058-294b6338b0f2?q=80&w=2070&auto=format&fit=crop" alt="Sala de aula moderna" className="rounded-3xl w-full h-48 object-cover shadow-lg" />
                  <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" alt="Habilitação aprovada" className="rounded-3xl w-full h-64 object-cover shadow-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="avaliacoes" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-4">O que dizem nossos alunos</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Histórias reais de quem já conquistou sua independência no trânsito com a gente.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/60 shadow-sm">
              <div className="flex text-red-500 mb-6">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-slate-700 text-lg mb-8 leading-relaxed">"Melhor autoescola de Curitiba! Os instrutores são super atenciosos e me ajudaram a superar o medo de dirigir. Recomendo de olhos fechados."</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden shrink-0"><img src="https://i.pravatar.cc/150?img=20" alt="Mariana Silva" className="w-full h-full object-cover" /></div>
                <div>
                  <h4 className="font-display font-bold text-slate-900">Mariana Silva</h4>
                  <p className="text-sm text-slate-500">Aprovada de primeira</p>
                </div>
              </div>
            </div>
            {/* Review 2 */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/60 shadow-sm">
              <div className="flex text-red-500 mb-6">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-slate-700 text-lg mb-8 leading-relaxed">"Processo rápido e transparente. As motos são novas e a pista de treinamento é excelente. Conseguiram encaixar as aulas na minha rotina corrida."</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden shrink-0"><img src="https://i.pravatar.cc/150?img=21" alt="Carlos Eduardo" className="w-full h-full object-cover" /></div>
                <div>
                  <h4 className="font-display font-bold text-slate-900">Carlos Eduardo</h4>
                  <p className="text-sm text-slate-500">Adição de categoria A</p>
                </div>
              </div>
            </div>
            {/* Review 3 */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/60 shadow-sm">
              <div className="flex text-red-500 mb-6">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-slate-700 text-lg mb-8 leading-relaxed">"Atendimento impecável desde a recepção até as aulas práticas. Tive muita paciência do meu instrutor, que me ensinou todos os macetes para a prova do Detran."</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden shrink-0"><img src="https://i.pravatar.cc/150?img=22" alt="Fernanda Costa" className="w-full h-full object-cover" /></div>
                <div>
                  <h4 className="font-display font-bold text-slate-900">Fernanda Costa</h4>
                  <p className="text-sm text-slate-500">Aprovada de primeira</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/40 via-transparent to-transparent"></div>
        <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
            Pronto para dar o <br/> próximo passo?
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Faça sua pré-matrícula hoje e garanta condições especiais e horários flexíveis para suas aulas.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 text-white text-lg font-bold rounded-full hover:bg-red-700 transition-all hover:scale-105 active:scale-95">
              Falar com Consultor
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                  <Car className="text-red-500 w-5 h-5" />
                </div>
                <span className="font-display font-bold text-lg tracking-tight text-slate-900">
                  Autoescola <span className="text-red-600">Maxi</span>
                </span>
              </div>
              <p className="text-slate-500 max-w-sm mb-6 leading-relaxed">
                Formando condutores com excelência e segurança em Curitiba. Seu sucesso começa aqui.
              </p>
              <div className="flex gap-4">
                <a href={instagramLink} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-display font-bold text-slate-900 mb-4">Contato</h4>
              <ul className="space-y-4 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
                  <span>
                    <a href={mapsLink} target="_blank" rel="noreferrer" className="hover:underline hover:text-slate-900">
                      Ver no Google Maps<br/>Curitiba - PR
                    </a>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-slate-400 shrink-0" />
                  <span>(41) 99999-9999</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-slate-400 shrink-0" />
                  <span>Seg a Sex: 08h às 19h<br/>Sáb: 08h às 12h</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-slate-900 mb-4">Links Úteis</h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li><a href="#servicos" className="hover:text-slate-900 transition-colors">Nossos Serviços</a></li>
                <li><a href="#diferenciais" className="hover:text-slate-900 transition-colors">Estrutura</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">Acompanhar CNH</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">Simulado Detran</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400">
              &copy; {new Date().getFullYear()} Autoescola Maxi. Todos os direitos reservados.
            </p>
            <div className="flex gap-4 text-sm text-slate-500">
              <a href="#" className="hover:text-slate-900">Termos de Uso</a>
              <a href="#" className="hover:text-slate-900">Política de Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
