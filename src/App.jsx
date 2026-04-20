import { useEffect, useState } from 'react'
import fundo from './assets/fundo.webp';
import logo from './assets/logo.svg';
import anjo from './assets/anjo-caido.webp';
import footer from './assets/footer.svg';

import Hqs from './Hqs';

//slide show

//icons
import {Menu, ChevronsLeft, ChevronsRight,} from 'lucide-react';

function App() {
  const [indexSlide, setIndexSlide] = useState(1);
  const [contador, setContador] = useState(5000);

  const imagens = ["https://assetsio.gnwcdn.com/8MKW2ZL22mqctBmgnE5DBE-1200-80.jpg.webp?width=1600&height=900&fit=crop&quality=100&format=png&enable=upscale&auto=webp",
        "https://blackcompany.com.br/wp-content/uploads/2024/11/superman-absolute.jpg",
        "https://www.planocritico.com/wp-content/uploads/2024/01/ultimate_homem_aranha_2024_1_a_plano_critico.jpg",
        "https://i.ytimg.com/vi/jAOjCwd9J4A/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAwS8TZWUVFdqdglR-xdO8-aw9Lvg",
        "https://www.planocritico.com/wp-content/uploads/2024/02/ultimate_pantera_negra_2024_marvel_comics_a_plano_critico.jpg"
        ];

  const editora = [
    "DC Comics",
    "DC Comics",
    "Marvel Comics",
    "Marvel Comics",
    "Marvel Comics"
  ]

  const [scroll, setScroll] = useState(200);
  const [showNav, setShowNav] = useState(true);

  const [loading,setLoading] = useState(true);


  //sistema de carregamento simples
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  //sistema de desparecimento da navbar
  useEffect(() => {
    window.addEventListener('scroll', () => {
      if(scroll > window.scrollY){
        setShowNav(true);
      }else if(scroll < window.scrollY && loading === false){
        setShowNav(false);
      }

      setScroll(window.scrollY);
    });
  }, [scroll, loading]);

  //carrosel
  function alterIndexImage(){
    clearTimeout(contador);
    setContador(setTimeout(() => {
      if(indexSlide < imagens.length - 1){
        setIndexSlide(indexSlide + 1);
      }else{
        setIndexSlide(0);
      }
    },[5000]));
  }

  function nextSlide(){
    if(indexSlide < imagens.length - 1){
      setIndexSlide(indexSlide + 1);
    }else{
      setIndexSlide(0);
    }

    clearTimeout(contador);
    
  }

  function prevSlide(){
    if(indexSlide > 0){
      setIndexSlide(indexSlide - 1);
    }else{
      setIndexSlide(imagens.length - 1);
    }

    clearTimeout(contador);

  }

  useEffect(() => {
    alterIndexImage();
  }, [indexSlide]);

  return (

    <>
      <img src={fundo} className='fixed w-screen h-screen border-2 object-cover z-[-1] top-0  '  />

      <nav className={`w-full border-b-4 border-[#00000079] inset bg-[#e6e6e6] px-6 md:px-30 flex items-end fixed justify-between top-0 z-30 shadow-2xl shadow-black transition-all duration-500 bg-no-repeat bg-left  ${showNav ? 'translate-y-0' : '-translate-y-full'} ${loading ? 'h-full bg-cover' : 'h-20 bg-bottom'}`} style={{backgroundImage: `url(${anjo})`}}>
        <div>
        </div>
        <div className='flex w-full justify-between items-center'>
          <img src={logo} className={` transition-all duration-500  text-black ${loading ? 'right-0 h-150 w-150 animate-bounce' : 'w-20 h-20'}`} alt="" />
        </div>

      </nav>

      <main className="w-full px-2 lg:px-30 mt-35  max-md:text-sm">
        
        
        <h1 className='font-bold shadow-text text-white md:text-8xl max-md:text-6xl bangers-regular text-center'>As 8 HQS MAIS POPULARES DE 2024</h1>
        <br />
        <div className='bg-[#00000080] rounded-2xl w-full md:px-10 p-1 max-lg:text-justify overflow-x-hidden '>
          
          <br />
          <div className=' rounded-2xl  max-md:flex max-md:flex-col-reverse'>

            
            <div className=' h-1/2 max-md:h-full max-md:w-full w-1/2 float-start rounded-2xl text-white flex flex-col items-center m-3 md:mt-0 ml-0 '>             
              <div className=' w-full h-full  overflow-hidden flex items-center relative rounded-2xl aspect-video top-0'>
                <ChevronsLeft onClick={() => prevSlide()} size={40} className='z-20 bg-[#00000080] rounded-full absolute'/>
                {
                  imagens.map((img, index) => 
                      <div key={index}>
                        <img  src={img} className={`top-0 transition-all duration-500 w-full object-cover rounded-2xl z-1 absolute ${index === indexSlide ? 'opacity-100 ' : 'opacity-0 '}`} alt="" />
                      </div>
                  )
                }

                <ChevronsRight onClick={() => nextSlide()} size={40} className='z-20 bg-[#00000080] rounded-full right-0 absolute' />
              </div>
              {editora.map((editora, index) => (
                <p key={index}  className={`transition-all duration-500 -bottom-20 ${index === indexSlide ? 'opacity-100' : 'fixed opacity-0'}`} >@{editora} – All rights reserved</p>
                )
              )}
              
            </div>

            <div className=' text-white comic-relief-regular'>
              Em 2024, o universo das HQs está mais diversificado e inovador do que nunca, trazendo histórias que misturam gêneros como ficção científica, horror e romance. As narrativas estão abordando temas sociais e políticos atuais, como mudanças climáticas e justiça social, enquanto a diversidade de personagens reflete a pluralidade cultural do público. Com o avanço das plataformas digitais, as HQs estão se tornando mais acessíveis e interativas, oferecendo aventuras cativantes e novos mundos para explorar. Este é o ano perfeito para mergulhar em histórias incríveis e descobrir novas narrativas.
            </div>
          </div>
          <br />
          <p className='text-white comic-relief-regular'>Encontrar novas HQs de qualidade pode ser desafiador devido às limitações regionais e à quantidade enorme de lançamentos anuais. Muitos títulos internacionais não chegam ao mercado local ou são distribuídos com atraso, criando barreiras para explorar obras de diferentes culturas. Além disso, a vasta produção de HQs pode ser avassaladora, tornando difícil filtrar e selecionar títulos de qualidade. Nosso Top 10 HQs de 2024 é uma excelente solução para quem quer estar atualizado no mundo dos quadrinhos, pois faz uma curadoria das melhores HQs lançadas este ano, facilitando a escolha de leituras incríveis.</p>
          <br />
          <p className='text-white comic-relief-regular'>Prepare-se para mergulhar em um universo repleto de histórias incríveis. Selecionamos as melhores HQs lançadas em 2024 para facilitar sua escolha e garantir uma experiência de leitura excepcional. Seja você um veterano ou um novato no mundo dos quadrinhos, nossa lista oferece algo para todos. Aqui estão as top 10 HQs que você não pode perder este ano. Aproveite a leitura e descubra novos mundos e aventuras!</p>
          
          <Hqs />
        </div>

      </main>
      <footer className='w-full h-auto'>
        <img src={footer} className='w-full' alt="" />
        <div className='bg-black text-white text-center max-md:text-[10px] text-xl p-20 pt-0 max-md:p-5 justify-center'>
          
          <div className='flex gap-2 md:gap-10 text-justify'>
            <div className='w-1/2'>
              <p>Este site não possui afiliação com editoras como Marvel, DC Comics ou Skybound Entertainment. Todo o conteúdo é utilizado apenas para fins informativos.</p>
              <br />
              <p>This website is not affiliated with publishers such as Marvel, DC Comics, or Skybound Entertainment. All content is used for informational purposes only.</p>
            </div>
            <br />
            <div className='w-1/2'>
              <p>Se você é o detentor de direitos autorais e deseja remover algum conteúdo, entre em contato pelo e-mail: <a className='text-blue-500 underline' href='https://mail.google.com/mail/?view=cm&to=cauaeffo@gmail.com' target="_blank" rel="noopener noreferrer" > cauaeffo@gmail.com</a></p>
              <br />
              <p>If you are a copyright owner and would like content removed, please contact us at: <a className='text-blue-500 underline' href='https://mail.google.com/mail/?view=cm&to=cauaeffo@gmail.com' target="_blank" rel="noopener noreferrer" > cauaeffo@gmail.com</a></p>
            </div>
          </div>
          <br />
          <div><span>@2026 Todos os direitos reservados -</span><span> Cauã Fialho de Oliveira</span></div>
          <p>Contato:<a className='text-blue-500 underline' href='https://mail.google.com/mail/?view=cm&to=cauaeffo@gmail.com' target="_blank" rel="noopener noreferrer" > cauaeffo@gmail.com</a></p>
        </div>
      </footer>
    </>


  )
}

export default App
