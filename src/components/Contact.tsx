export function Contact() {
	const services = [
		'Hábitos e Estilo de Vida',
		'Mentoria',
		'Psicoterapia',
		'Palestras',
		'Vivências',
	]

	return (
		<section
			className='py-16 max-w-7xl mx-auto rounded-xl shadow-lg overflow-hidden mb-4'
			style={{ backgroundColor: '#315A6F' }}>
			<div className='container mx-auto px-4'>
				<div className='max-w-6xl mx-auto'>
					{/* Mobile View: Vertical List */}
					<div className='flex md:hidden flex-col items-center text-white'>
						{services.map((item, index) => (
							<>
								<span
									key={index}
									className='text-base font-medium'>
									{item}
								</span>
								{index < services.length - 1 && (
									<span className='opacity-50'>•</span>
								)}
							</>
						))}
					</div>

					{/* Desktop View: Single Line */}
					<div className='hidden md:flex justify-center items-center space-x-4 text-white'>
						{services.map((item, index) => (
							<>
								<span
									key={index}
									className='text-lg font-medium'>
									{item}
								</span>
								{index < services.length - 1 && (
									<span className='opacity-50'>•</span>
								)}
							</>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
