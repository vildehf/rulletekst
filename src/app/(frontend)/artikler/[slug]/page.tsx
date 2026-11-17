import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import AuthorInfo from '@/components/AuthorInfo/AuthorInfo'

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
          profileImage={
            article.author.profileImage && typeof article.author.profileImage !== 'number'
              ? article.author.profileImage
              : null
          }
        />
      )}

      {article.image && typeof article.image !== 'number' && article.image.url && (
        <img
          src={article.image.url}
          alt={article.image.alt || article.title}
          className="article-image"
        />
      )}

      <RichText data={article.content} />
    </main>
  )
}
