import shopcoLogo from '../../../assets/images/common/shopco.png'
import './Footer.css'

type FooterGroup = {
  title: string
  links: string[]
}

const footerGroups: FooterGroup[] = [
  {
    title: 'Company',
    links: ['About', 'Features', 'Works', 'Career'],
  },
  {
    title: 'Help',
    links: ['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'],
  },
  {
    title: 'FAQ',
    links: ['Account', 'Manage Deliveries', 'Orders', 'Payments'],
  },
  {
    title: 'Resources',
    links: ['Free eBooks', 'Development Tutorial', 'How to - Blog', 'Youtube Playlist'],
  },
]

const socials = ['Twitter', 'Facebook', 'Instagram', 'GitHub']
const paymentMethods = ['VISA', 'MC', 'PayPal', 'Pay', 'G Pay']

function SocialIcon({ label }: { label: string }) {
  return (
    <a className="site-footer__social-link" href="/" aria-label={label}>
      <span>{label.charAt(0)}</span>
    </a>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__content">
          <div className="site-footer__brand">
            <a href="/" aria-label="Shop.co home">
              <img src={shopcoLogo} alt="SHOP.CO" />
            </a>
            <p>We have clothes that suits your style and which you're proud to wear. From women to men.</p>
            <div className="site-footer__socials">
              {socials.map((social) => (
                <SocialIcon label={social} key={social} />
              ))}
            </div>
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            {footerGroups.map((group) => (
              <div className="site-footer__group" key={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="/">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="site-footer__divider" />

        <div className="site-footer__bottom">
          <p>Shop.co &copy; 2000-2023, All Rights Reserved</p>
          <div className="site-footer__payments" aria-label="Payment methods">
            {paymentMethods.map((method) => (
              <span key={method}>{method}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
