import Link from 'next/link'

interface PaginationProps {
    currentPage: number;
    hasNextPage: boolean;
    path?: string;
}

const buttonClass = 'inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-border bg-card px-3 text-sm font-medium text-card-foreground transition-colors hover:border-primary/50 hover:bg-muted/50 hover:text-primary'
const disabledClass = 'pointer-events-none opacity-40'

export default function Pagination({ currentPage, hasNextPage, path = '/' }: PaginationProps) {
    const pageHref = (page: number) => `${path}${path.includes("?") ? "&" : "?"}page=${page}`
    return (
        <nav aria-label="Pagination" className="flex items-center gap-2">
            {currentPage > 1 ? (
                <Link className={buttonClass} href={pageHref(currentPage - 1)} rel="prev">Previous</Link>
            ) : (
                <span aria-disabled="true" className={`${buttonClass} ${disabledClass}`}>Previous</span>
            )}
            <span aria-current="page" className="px-2 text-sm text-muted-foreground">Page {currentPage}</span>
            {hasNextPage ? (
                <Link className={buttonClass} href={pageHref(currentPage + 1)} rel="next">Next</Link>
            ) : (
                <span aria-disabled="true" className={`${buttonClass} ${disabledClass}`}>Next</span>
            )}
        </nav>
    )
}
