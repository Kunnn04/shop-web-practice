import { Link } from 'react-router-dom'

const breadcrumbItems = ['Home', 'Shop', 'Men', 'T-shirts']

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m6 3 5 5-5 5" />
    </svg>
  )
}

export function Breadcrumb() {
  return (
    <nav className="product-breadcrumb" aria-label="Breadcrumb">
      <ol>
        {breadcrumbItems.map((item, index) => {
          const isCurrent = index === breadcrumbItems.length - 1

          return (
            <li key={item}>
              {isCurrent ? (
                <span aria-current="page">{item}</span>
              ) : item === 'Home' ? (
                <>
                  <Link to="/">{item}</Link>
                  <ChevronIcon />
                </>
              ) : (
                <>
                  <span>{item}</span>
                  <ChevronIcon />
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
