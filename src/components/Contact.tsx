export function Contact() {
	const services = [
		'Hábitos e Estilo de Vida',
		'•',
		'Mentoria',
		'•',
		'Psicoterapia',
		'•',
		'Palestras',
		'•',
		'Vivências',
	]

	return (
		<section
			className='py-16 max-w-7xl mx-auto rounded-xl shadow-lg overflow-hidden mb-4'
			style={{ backgroundColor: '#315A6F' }}>
			<div className='container mx-auto px-4'>
				<div className='max-w-6xl mx-auto'>
					<div className='flex justify-center items-center gap-4 text-white'>
						{services.map((item, index) => (
							<span
								key={index}
								className={`text-lg ${
									item === '•' ? 'opacity-50' : 'font-medium'
								}`}>
								{item}
							</span>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
