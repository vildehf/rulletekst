import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import AuthorInfo from '@/components/AuthorInfo/AuthorInfo'
import { getImage } from '@/utils/getImage'

export const dynamic = 'force-dynamic'

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: 'articles',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
    depth: 2,
  })

  const article = result.docs[0]

  if (!article) {
    notFound()
  }

  const image = getImage(article.image)

  return (
    <main>
      <h1>{article.title}</h1>
      <p>{article.subtitle}</p>

      {article.publishedAt && (
        <p>Publisert: {new Date(article.publishedAt).toLocaleDateString('nb-NO')}</p>
      )}

      {article.author && typeof article.author !== 'number' && (
        <AuthorInfo
          name={article.author.name}
          email={article.author.email}
          profileImage={getImage(article.author.profileImage)}
        />
      )}

      {image?.url && (
        <img src={image.url} alt={image.alt || article.title} className="article-image" />
      )}

      <RichText data={article.content} />
    </main>
  )
}
