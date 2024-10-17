export default {
    name: 'product',
    title: 'Ürünler',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Ürün Adı',
            type: 'string',
            validation: (Rule) => Rule.required().max(30),
        },
        {
            name: 'subtitle',
            title: 'Latince Adı',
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
            name: 'productType',
            title: 'Bu ürün hangi gruba dahil?',
            type: 'array',
            validation: (Rule) => Rule.required().min(1),
            of: [{ type: 'reference', to: { type: 'productType' } }],
        },
        {
            name: 'body',
            title: 'Açıklama',
            type: 'blockContent',
        },
    ],
};
