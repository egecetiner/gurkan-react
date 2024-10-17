export default {
    name: 'productType',
    title: 'Ürün Grubu',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Başlık',
            type: 'string',
            validation: (Rule) => Rule.required().max(20),
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
        }
    ]
};
