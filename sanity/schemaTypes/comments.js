export default {
    name: 'comments',
    title: 'Yorum',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Üst Başlık',
            type: 'string',
        },
        {
            name: 'subtitle',
            title: 'Alt Başlık',
            type: 'string',
        },
        {
            name: 'comment',
            title: 'Yorum',
            type: 'string',
        },
        {
            name: 'name',
            title: 'İsim',
            type: 'string',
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
    ],
};
