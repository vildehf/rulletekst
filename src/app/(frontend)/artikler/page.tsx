import { getPayload } from 'payload'
import config from '@payload-config'
import ArticleCard from '@/components/ArticleCard/ArticleCard'
import Pagination from '@/components/Pagination/Pagination'
import { getImage } from '@/utils/getImage'

export const dynamic = 'force-dynamic'

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page } = await searchParams
  const pageNumber = Number(page)
  const currentPage = Number.isSafeInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1

  const payload = await getPayload({ config })

  const articles = await payload.find({
    collection: 'articles',
    sort: '-publishedAt',
    limit: 6,
    page: currentPage,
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
            image={getImage(article.image)}
          />
        ))}
      </div>

      <Pagination
        basePath="/artikler"
        currentPage={currentPage}
        totalPages={articles.totalPages}
        hasPrevPage={articles.hasPrevPage}
        hasNextPage={articles.hasNextPage}
      />
    </main>
  )
}
