import { FaInstagram, FaWhatsapp } from 'react-icons/fa'

export function About() {
	return (
		<section className='py-0 bg-[#e16b65] max-w-7xl mx-auto rounded-xl shadow-lg overflow-hidden mb-4 mt-4'>
			<div className='container mx-auto'>
				<div className='grid grid-cols-1 md:grid-cols-2 h-full'>
					<div className='flex '>
						<img
							src='/photo2.jpg'
							alt='Cinthia'
							className='w-[800px] h-[600px] object-cover'
						/>
					</div>
					<div className='p-8 flex flex-col justify-center'>
						<div className='space-y-6'>
							<h2 className='text-2xl font-bold text-white mb-4'>
								Cinthia Alves Prais
							</h2>
							<p className='text-lg text-gray-200'>
								é psicóloga, especialista em Terapia Cognitivo-Comportamental,
								Psicologia da Saúde, Neurociência Comportamental e Terapia
								Somática. Possui ainda formações em Segurança Psicológica,
								Professional, Personal and Life Coaching (SBC) e em Wellness and
								Health Coaching (Wellcoaches - Institute of Coaching Harvard
								University).
							</p>
							<p className='text-lg text-gray-200'>
								Com 25 anos de experiência, desenvolveu programas inovadores de
								saúde mental, inteligência emocional e liderança em
								organizações, gerando resultados em engajamento, bem-estar e
								segurança psicológica. É membro da Academia Europeia de Alta
								Gestão e embaixadora do Movimento Maio Humanizado.
							</p>
							<p className='text-lg text-gray-200'>
								Atualmente produz cursos e conteúdos para UolEdtech, é
								escritora, palestrante, mentora de lideranças e consultora em
								saúde emocional e social no trabalho.
							</p>
						</div>
						<div className='flex items-center justify-end gap-4 mt-6'>
							<a
								href=' https://www.instagram.com/cinthiaalvesprais/'
								target='_blank'
								rel='noopener noreferrer'
								className='text-gray-100 hover:text-[#315A6F] transition-colors'>
								<FaInstagram size={28} />
							</a>
							<a
								href='https://wa.me/5511930689846'
								target='_blank'
								rel='noopener noreferrer'
								className='text-gray-100 hover:text-[#315A6F] transition-colors'>
								<FaWhatsapp size={28} />
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
