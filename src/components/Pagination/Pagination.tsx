import Link from 'next/link'

type PaginationProps = {
  basePath: string
  currentPage: number
  totalPages: number
  hasPrevPage: boolean
  hasNextPage: boolean
}

export default function Pagination({
  basePath,
  currentPage,
  totalPages,
  hasPrevPage,
  hasNextPage,
}: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <nav className="pagination" aria-label="Paginering">
      {hasPrevPage && <Link href={`${basePath}?page=${currentPage - 1}`}>← Forrige</Link>}

      <span>
        Side {currentPage} av {totalPages}
      </span>

      {hasNextPage && <Link href={`${basePath}?page=${currentPage + 1}`}>Neste →</Link>}
    </nav>
  )
}
