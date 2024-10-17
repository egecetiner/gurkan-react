export default {
	name: 'about',
	title: 'Hakkında',
	type: 'document',
	fields: [
		{
			name: 'headerText',
			title: 'Başlık',
			type: 'string',
		},
		{
			name: 'bioHeader',
			title: 'Alt Başlık',
			type: 'string',
		},
		{
			name: 'bio',
			title: 'Yazı',
			type: 'blockContent',
		},
	],
};
