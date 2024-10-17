export default {
	name: 'sectionServices',
	title: 'Ana Sayfa Hizmetler Bölümü',
	type: 'document',
	fields: [
		{
			name: 'titleTop',
			title: 'Üst Başlık',
			type: 'string',
			validation: (Rule) => Rule.required().max(15),
		},
		{
			name: 'titleBottom',
			title: 'Alt Başlık',
			type: 'string',
			validation: (Rule) => Rule.required().max(15),
		},
		{
			name: 'subtitle',
			title: 'Altyazı',
			type: 'string',
			validation: (Rule) => Rule.max(80),
		},
		{
			name: 'services',
			title: '4 Ana Hizmet',
			type: 'document',
			fields: [
				{
					name: 'serviceOne',
					title: 'Hizmet 1',
					type: 'reference',
					to: { type: 'service' },
				},
				{
					name: 'serviceTwo',
					title: 'Hizmet 2',
					type: 'reference',
					to: { type: 'service' },
				},
				{
					name: 'serviceThree',
					title: 'Hizmet 3',
					type: 'reference',
					to: { type: 'service' },
				},
				{
					name: 'serviceFour',
					title: 'Hizmet 4',
					type: 'reference',
					to: { type: 'service' },
				},
			],
		},
	],
};
