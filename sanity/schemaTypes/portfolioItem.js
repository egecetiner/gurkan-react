export default {
	name: 'portfolioItem',
	title: 'Çalışmalarımız',
	type: 'document',
	fields: [
		{
			name: 'title',
			title: 'Başlık',
			type: 'string',
			validation: (Rule) => Rule.required().max(30),
		},
		{
			name: 'subtitle',
			title: 'Alt Başlık',
			type: 'string',
			validation: (Rule) => Rule.max(30),
		},
		{
			name: 'shortSummary',
			title: 'Kısa Özet',
			type: 'string',
			validation: (Rule) => Rule.max(100),
		},
		{
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: {
				source: 'title',
				maxLength: 96,
			},
			validation: (Rule) => Rule.required()
		},
		{
			name: 'photos',
			title: 'Fotoğraflar',
			type: 'array',
			of: [{ type: 'image' }],
			validation: (Rule) => Rule.required().min(1).max(5),
		},
		{
			name: 'faqs',
			title: 'Sık Sorulan Sorular',
			type: 'array',
			of: [{ type: 'reference', to: { type: 'faq' } }],
		},
		{
			name: 'services',
			title: 'Bu çalışma hangi hizmetleri içeriyor?',
			type: 'array',
			validation: (Rule) => Rule.required().min(1),
			of: [{ type: 'reference', to: { type: 'service' } }],
		},
		{
			name: 'body',
			title: 'Açıklama',
			type: 'blockContent',
		},
	],
};
