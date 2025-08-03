import React, { useState, useEffect } from 'react';
import { ChefHat, Star, Clock, Download, Mail, MessageCircle, Shield, Award, Heart, CheckCircle, X, ArrowDown } from 'lucide-react';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showFAQ, setShowFAQ] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cakeTypes = [
    { name: "Bolo de Chocolate", image: "https://i.pinimg.com/1200x/ca/c0/62/cac062467e0419064dcf4eae2f21efaf.jpg" },
    { name: "Bolo de Limão", image: "https://i.pinimg.com/1200x/46/1c/f6/461cf69cba9c70024ba7ee00df135349.jpg" },
    { name: "Bolo de Maracujá", image: "https://i.pinimg.com/1200x/47/f9/01/47f9013aeb21290f9a81a21ee6d79f68.jpg" },
    { name: "Bolo de Milho", image: "https://i.pinimg.com/1200x/41/83/b5/4183b51e6ac28522cf57576f366e5477.jpg" },
    { name: "Bolo de Banana", image: "https://i.pinimg.com/736x/f9/78/e1/f978e1da7a94b17e66a7e038e49ca3f7.jpg" },
    { name: "Bolo de Laranja", image: "https://i.pinimg.com/1200x/41/d0/a4/41d0a4526753d7527865edaa22003ac5.jpg" },
    { name: "Bolo de Mandioca", image: "https://i.pinimg.com/1200x/22/4a/62/224a62ba6645791fc708502e8e36514d.jpg" },
    { name: "Bolo de Cenoura", image: "https://i.pinimg.com/1200x/dd/03/5b/dd035b1b039feb354b90005763bb1d9f.jpg" },
    { name: "Bolo de Abacaxi", image: "https://i.pinimg.com/736x/93/83/ad/9383add8f080f261fcfdb27071071ace.jpg" },
    { name: "Bolo de Milho da Vovó", image: "https://i.pinimg.com/1200x/32/15/cc/3215ccc925c9e4f1720a0248913c3fc6.jpg" }
  ];

  const testimonials = [
    {
      name: "Nayara Soares",
      time: "3sem",
      text: "Pensa num e-book maravilhoso as receitas são maravilhosas estou amando real... a Gabriela é maravilhosa uma benção nos dar suporte tira nossas dúvidas... super indico mil vezes!!!",
      rating: 5
    },
    {
      name: "Márcia Maria", 
      time: "3sem",
      text: "Gente gente, o bolo é maravilhoso. Sigam exatamente a receita. Olha sem palavras para descrever a alegria em comer um bolo sem glúten delicioso.",
      rating: 5
    },
    {
      name: "Tatiane Araújo Moraes",
      time: "3sem", 
      text: "Oi comprei seu ebook estou apaixonada vou imprimir e encadernar, vou fazer uma receita agorinha❤️",
      rating: 5
    },
    {
      name: "Tamires Reis",
      time: "4sem",
      text: "Comprei e chegou na hora no e-mail, adorei o material, super bem feitinho, achei ótimo que tem as medidas em xícaras e em gramas também. Logo começo a testar as receitas.",
      rating: 5
    },
    {
      name: "Marlene Costa",
      time: "6sem",
      text: "Fiquei com um pouco de medo de comprar pq tem colocar CPF e celular, mas deu tudo certo e o ebook é super bem feito e com diversas receitas que podemos fazer",
      rating: 5
    },
    {
      name: "Simone Oliveira",
      time: "12sem",
      text: "Boa noite Gabriela, eu comprei seus e-books e estou amando muito obrigada você é bem talentosa suas receitas são de fácil execução. Ah já imprimi e encadernei, ficou ótimo!",
      rating: 5
    }
  ];

  const faqItems = [
    {
      question: "O bolo realmente fica gostoso e fofinho?",
      answer: "Sim! Criadas por uma especialista em intolerâncias, nossas receitas garantem bolos fofinhos e deliciosos, comparáveis aos bolos tradicionais."
    },
    {
      question: "Essas receitas são caras?",
      answer: "Não! Usamos ingredientes básicos que você provavelmente já tem na cozinha, evitando a necessidade de itens caros ou especializados."
    },
    {
      question: "Eu preciso ser experiente na cozinha?",
      answer: "Não! Fizemos receitas pensando em todos os níveis de habilidade, com instruções claras e um passo a passo super simples."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-3 text-center animate-pulse">
        <p className="font-bold text-sm sm:text-base">
          🔥 65% OFF - Últimos dias de Promo! Aproveite nosso maior desconto!!
        </p>
      </div>

      {/* Floating Navigation */}
      <nav className={`fixed top-12 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-md bg-white/80 shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-center">
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full font-bold hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg transform hover:scale-105 flex items-center gap-2">
            <Download className="h-4 w-4" />
            BAIXAR MINHA CÓPIA
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Image */}
          <div className="mb-8">
            <div className="relative inline-block">
              <img 
                src="https://images.tcdn.com.br/img/img_prod/763947/essencia_bolo_de_cenoura_574233_1_371e9d3b7e9a566865343c4fb3969dd4.jpg"
                alt="E-book de Receitas"
                className="w-64 h-80 sm:w-80 sm:h-96 object-cover rounded-xl shadow-2xl mx-auto"
              />
              <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm animate-bounce">
                65% OFF
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="mb-8">
            <div className="backdrop-blur-md bg-white/60 rounded-2xl p-6 shadow-xl border border-white/50 max-w-md mx-auto">
              <div className="text-4xl sm:text-5xl font-bold text-orange-600 mb-2">
                APENAS R$10
              </div>
              <div className="text-gray-500 line-through text-lg">de R$29,90</div>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            <div className="backdrop-blur-md bg-white/40 rounded-xl p-4 border border-white/50 hover:bg-white/60 transition-all duration-300">
              <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-800">Receitas Testadas e Aprovadas</p>
            </div>
            <div className="backdrop-blur-md bg-white/40 rounded-xl p-4 border border-white/50 hover:bg-white/60 transition-all duration-300">
              <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-800">Todas as Receitas Sem Leite</p>
            </div>
            <div className="backdrop-blur-md bg-white/40 rounded-xl p-4 border border-white/50 hover:bg-white/60 transition-all duration-300">
              <Award className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-800">Ingredientes Acessíveis</p>
            </div>
            <div className="backdrop-blur-md bg-white/40 rounded-xl p-4 border border-white/50 hover:bg-white/60 transition-all duration-300">
              <Clock className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-800">Acesso Vitalício</p>
            </div>
          </div>

          {/* CTA Button */}
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-xl font-bold hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-xl transform hover:scale-105 mb-6 flex items-center gap-3 mx-auto">
            <Download className="h-6 w-6" />
            BAIXAR MINHA CÓPIA
          </button>

          {/* Trust Indicators */}
          <div className="flex justify-center items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Mail className="h-4 w-4" />
              <span>E-mail</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </div>
            <div className="flex items-center gap-1">
              <Shield className="h-4 w-4" />
              <span>Seguro</span>
            </div>
          </div>
        </div>
      </section>

      {/* Cake Types Gallery */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-orange-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Tipos de Bolos que Você Vai Aprender
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {cakeTypes.map((cake, index) => (
              <div key={index} className="group">
                <div className="backdrop-blur-md bg-white/60 rounded-xl p-4 shadow-lg border border-white/50 hover:backdrop-blur-lg hover:bg-white/80 transition-all duration-300 transform hover:-translate-y-2">
                  <img 
                    src={cake.image}
                    alt={cake.name}
                    className="w-full h-32 object-cover rounded-lg mb-3 group-hover:scale-105 transition-transform duration-300"
                  />
                  <h3 className="font-semibold text-gray-900 text-center text-sm">{cake.name}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-xl font-bold text-orange-600">...e muito mais!</p>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-400 to-red-400">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">
            O que você vai aprender?
          </h2>
          <div className="backdrop-blur-md bg-white/20 rounded-2xl p-8 border border-white/30 mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">RECEITAS RÁPIDAS</h3>
            <p className="text-white text-lg leading-relaxed">
              Técnicas simples e práticas para criar bolos deliciosos sem glúten e sem leite, 
              com ingredientes que você já tem em casa!
            </p>
          </div>
          
          <button className="bg-white text-orange-500 px-8 py-4 rounded-full text-xl font-bold hover:bg-gray-100 transition-all duration-300 shadow-xl transform hover:scale-105">
            BAIXAR MINHA CÓPIA
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
            você deve estar se perguntando:
          </h2>
          
          <div className="space-y-6 mt-12">
            {faqItems.map((item, index) => (
              <div key={index} className="backdrop-blur-md bg-orange-50/80 rounded-xl border border-orange-200/50">
                <button 
                  onClick={() => setShowFAQ(showFAQ === index ? null : index)}
                  className="w-full text-left p-6 flex justify-between items-center hover:bg-orange-100/50 transition-colors duration-300"
                >
                  <h3 className="text-xl font-bold text-gray-900">{item.question}</h3>
                  <ArrowDown className={`h-6 w-6 text-orange-500 transition-transform duration-300 ${showFAQ === index ? 'rotate-180' : ''}`} />
                </button>
                {showFAQ === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-700 text-lg leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How You'll Receive */}
      <section className="py-16 px-4 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">
            Como vou receber as Receitas?
          </h2>
          
          <div className="backdrop-blur-md bg-white/60 rounded-2xl p-8 shadow-xl border border-white/50 max-w-2xl mx-auto">
            <div className="flex justify-center gap-8 mb-6">
              <Mail className="h-12 w-12 text-blue-500" />
              <MessageCircle className="h-12 w-12 text-green-500" />
            </div>
            <p className="text-xl text-gray-800 mb-4">
              <strong>Receba instantaneamente</strong>
            </p>
            <p className="text-lg text-gray-600 mb-4">após o pagamento. Zero espera!</p>
            <p className="text-lg text-gray-800">
              por <strong className="text-blue-500">e-mail</strong> e <strong className="text-green-500">WhatsApp</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
            Avaliações de Clientes
          </h2>
          <div className="text-center mb-12">
            <div className="flex justify-center items-center gap-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
              ))}
              <span className="text-gray-600 ml-2">(68)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="backdrop-blur-md bg-white/80 rounded-xl p-6 shadow-lg border border-white/50 hover:backdrop-blur-lg hover:bg-white/90 transition-all duration-300">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">{testimonial.text}</p>
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <span className="text-sm text-gray-500">{testimonial.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-400 to-emerald-500">
        <div className="max-w-4xl mx-auto text-center">
          <div className="backdrop-blur-md bg-white/20 rounded-2xl p-8 border border-white/30">
            <Shield className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Experimente Sem Riscos
            </h2>
            <p className="text-xl text-white mb-6 leading-relaxed">
              Satisfação garantida ou seu dinheiro de volta. Você tem até 
              <strong> 7 dias</strong> para solicitar a devolução do valor pago pelo produto.
            </p>
          </div>
        </div>
      </section>

      {/* About Author */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-8">
            Sobre a Autora, Gabriela Rocha
          </h2>
          
          <div className="backdrop-blur-md bg-orange-50/80 rounded-2xl p-8 shadow-xl border border-orange-200/50">
            <div className="text-center mb-8">
              <img 
                src="https://ucarecdn.com/3f84b724-a2e5-4e28-8283-bcd81cc5418d/srcassetsgabrielarochajpgjpg.jpg"
                alt="Gabriela Rocha"
                className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-orange-300"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Desvende os Segredos dos Bolos Sem Glúten Perfeitos e saboreie hoje mesmo!
              </h3>
              <div className="flex justify-center mb-6">
                <CheckCircle className="h-8 w-8 text-green-500" />
                <span className="ml-2 text-lg font-semibold text-gray-800">Acesso Imediato</span>
              </div>
            </div>
            
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Sou Gabriela, apaixonada por culinária inclusiva. Após ser diagnosticada como celíaca, 
              eu me dediquei a aprender a preparar meus próprios alimentos, de maneira fácil, 
              prática e saborosa.
            </p>
            
            <div className="text-center">
              <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-xl font-bold hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-xl transform hover:scale-105">
                BAIXAR MINHA CÓPIA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Fixed Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden backdrop-blur-md bg-white/90 border-t border-gray-200 p-4">
        
        <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-full text-lg font-bold shadow-xl flex items-center justify-center gap-2">
          <Download className="h-5 w-5" />
          BAIXAR MINHA CÓPIA - R$10
        </button>
        

      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400">Copyright © 2021 Todos os direitos Reservados</p>
        </div>
      </footer>
    </div>
  );
}

export default App;