export default {
	name: 'faq',
	title: 'Sık Sorulan Sorular',
	type: 'document',
	fields: [
		{
			name: 'title',
			title: 'Başlık',
			type: 'string',
		},
		{
			name: 'question',
			title: 'Soru',
			type: 'string',
		},
		{
			name: 'answer',
			title: 'Cevap',
			type: 'blockContent',
		},
	],
};
