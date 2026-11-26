import './FooterNavigation.css'

import FooterColumn from '../FooterColumn/FooterColumn'

function FooterNavigation() {
  return (
    <nav
      className="footer-navigation"
      aria-label="Footer navigation"
    >
      <FooterColumn
        title="Product"
        links={[
          ['Product', '/product'],
          ['How it works', '/how-it-works'],
          ['Showcase', '/showcase'],
        ]}
      />

      <FooterColumn
        title="Explore"
        links={[
          ['Why KuthaKo', '/why'],
          ['Architecture', '/architecture'],
          ['Docs', '/docs'],
        ]}
      />

      <FooterColumn
        title="Legal & support"
        links={[
          ['Why KuthaKo', '/why'],
          ['Contact support', 'mailto:kuthako.official@gmail.com?subject=KuthaKo%20support'],
          ['Privacy', '/privacy'],
          ['Terms', '/terms'],
          ['Account deletion', 'https://api.kuthako.com/account-deletion'],
        ]}
      />
    </nav>
  )
}

export default FooterNavigation
