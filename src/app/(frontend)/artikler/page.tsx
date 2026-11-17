import { getPayload } from 'payload'
import config from '@payload-config'
import Link from 'next/link'
import ArticleCard from '@/components/ArticleCard/ArticleCard'

export const dynamic = 'force-dynamic'

export default async function ArticlesPage() {
  const payload = await getPayload({ config })

  const articles = await payload.find({
    collection: 'articles',
    sort: '-publishedAt',
    limit: 100,
  })

  return (
    <main>
      <h1>Artikler</h1>

      <div className="content-grid">
        {articles.docs.map((article) => (
          <ArticleCard
            key={article.id}
            title={article.title}
            subtitle={article.subtitle}
            slug={article.slug}
            image={article.image && typeof article.image !== 'number' ? article.image : null}
          />
        ))}
      </div>
    </main>
  )
}
