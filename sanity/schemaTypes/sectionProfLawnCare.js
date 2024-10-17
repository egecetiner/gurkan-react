export default {
	name: 'sectionProfLawncare',
	title: 'Ana sayfa Ürünlerimiz Bölümü',
	type: 'document',
	fields: [
		{
			name: 'title',
			title: 'Başlık',
			type: 'string',
			validation: (Rule) => Rule.required().max(25),
		},
		{
			name: 'subtitle',
			title: 'Alt Başlık',
			type: 'string',
			validation: (Rule) => Rule.required().max(50),
		},
		{
			name: 'link',
			title: 'Youtube Video Linki',
			type: 'string',
			validation: (Rule) => Rule.required().max(50),
		},
		{
			name: 'body',
			title: 'İçerik',
			type: 'blockContent',
		}
	],
};
