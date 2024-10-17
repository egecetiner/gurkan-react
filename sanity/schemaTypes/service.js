export default {
	name: 'service',
	title: 'Hizmetler',
	type: 'document',
	fields: [
		{
			name: 'title',
			title: 'Başlık',
			type: 'string',
			validation: (Rule) => Rule.required().max(20),
		},
		{
			name: 'subtitle',
			title: 'Altbaşlık',
			type: 'string',
			validation: (Rule) => Rule.max(40),
		},
		{
			name: 'shortSummary',
			title: 'Kısa Özet',
			type: 'string',
			validation: (Rule) => Rule.required().max(150),
		},
		{
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: {
				source: 'title',
				maxLength: 96,
			},
		},
		{
			name: 'mainImage',
			title: 'Fotoğraf',
			type: 'image',
			validation: (Rule) => Rule.required(),
			options: {
				hotspot: true,
			},
		},
		{
			name: 'faqs',
			title: 'Sık sorulan sorular',
			type: 'array',
			of: [{ type: 'reference', to: { type: 'faq' } }],
		},
		{
			name: 'body',
			title: 'Açıklama',
			validation: (Rule) => Rule.required(),
			type: 'blockContent',
		},
	],

	preview: {
		select: {
			title: 'title',
			author: 'author.name',
			media: 'mainImage',
		},
		prepare(selection) {
			const { author } = selection;
			return Object.assign({}, selection, {
				subtitle: author && `by ${author}`,
			});
		},
	},
};
