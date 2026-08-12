import type { Product, ProductReview, ProductSize } from '../types/product'
import blackStripedTShirtImage from '../assets/images/products/black-striped-t-shirt.png'
import checkeredShirtImage from '../assets/images/products/checkered-shirt.png'
import courageGraphicTShirtImage from '../assets/images/products/courage-graphic-t-shirt.png'
import fadedSkinnyJeansImage from '../assets/images/products/faded-skinny-jeans.png'
import gradientGraphicTShirtImage from '../assets/images/products/gradient-graphic-t-shirt.png'
import looseFitBermudaShortsImage from '../assets/images/products/loose-fit-bermuda-shorts.png'
import poloWithContrastTrimsImage from '../assets/images/products/polo-with-contrast-trims.png'
import poloWithTippingDetailsImage from '../assets/images/products/polo-with-tipping-details.png'
import skinnyFitJeansImage from '../assets/images/products/skinny-fit-jeans.png'
import sleeveStripedTShirtImage from '../assets/images/products/sleeve-striped-t-shirt.png'
import tapeDetailsTShirtImage from '../assets/images/products/t-shirt-with-tape-details.png'
import verticalStripedShirtImage from '../assets/images/products/vertical-striped-shirt.png'
import oneLifeBackImage from '../assets/images/products/one-life-graphic-t-shirt/back.png'
import oneLifeFrontImage from '../assets/images/products/one-life-graphic-t-shirt/front.png'
import oneLifeModelImage from '../assets/images/products/one-life-graphic-t-shirt/model.png'

export const productReviews = [
  {
    id: 'samantha',
    customerName: 'Samantha D.',
    rating: 4.5,
    text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt.",
    postedOn: 'Posted on August 14, 2023',
  },
  {
    id: 'alex',
    customerName: 'Alex M.',
    rating: 4,
    text: 'The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I am quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.',
    postedOn: 'Posted on August 15, 2023',
  },
  {
    id: 'ethan',
    customerName: 'Ethan R.',
    rating: 3.5,
    text: 'This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer touch in every aspect of this shirt.',
    postedOn: 'Posted on August 16, 2023',
  },
  {
    id: 'olivia',
    customerName: 'Olivia P.',
    rating: 4,
    text: "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out.",
    postedOn: 'Posted on August 17, 2023',
  },
  {
    id: 'liam',
    customerName: 'Liam K.',
    rating: 4,
    text: 'This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer skill. It is like wearing a piece of art that reflects my passion for both design and fashion.',
    postedOn: 'Posted on August 18, 2023',
  },
  {
    id: 'ava',
    customerName: 'Ava H.',
    rating: 4.5,
    text: "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter.",
    postedOn: 'Posted on August 19, 2023',
  },
]

const commonSizes: ProductSize[] = [
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' },
  { id: 'x-large', label: 'X-Large' },
]

function createProductReviews(productId: string, reviews: Omit<ProductReview, 'id' | 'postedOn'>[]): ProductReview[] {
  return reviews.map((review, index) => ({
    ...review,
    id: `${productId}-review-${index + 1}`,
    postedOn: `Posted on August ${20 + index}, 2023`,
  }))
}

export const products: Product[] = [
  {
    id: 'one-life-graphic-t-shirt',
    slug: 'one-life-graphic-t-shirt',
    name: 'ONE LIFE GRAPHIC T-SHIRT',
    images: [oneLifeFrontImage, oneLifeBackImage, oneLifeModelImage],
    imageLabels: ['Front view', 'Back view', 'Model wearing shirt'],
    rating: 4.5,
    reviewCount: 451,
    price: 260,
    originalPrice: 300,
    discount: '-40%',
    category: 't-shirts',
    dressStyle: 'casual',
    filterColors: ['black', 'white', 'green'],
    filterSizes: ['small', 'medium', 'large', 'x-large'],
    createdAt: '2024-08-13',
    description:
      'This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.',
    colors: [
      { id: 'olive', name: 'Olive brown', value: '#4f4631' },
      { id: 'teal', name: 'Deep teal', value: '#314f4a' },
      { id: 'navy', name: 'Navy blue', value: '#31344f' },
    ],
    sizes: [
      { id: 'small', label: 'Small' },
      { id: 'medium', label: 'Medium' },
      { id: 'large', label: 'Large' },
      { id: 'x-large', label: 'X-Large' },
    ],
    reviews: productReviews,
  },
  {
    id: 't-shirt-with-tape-details',
    slug: 't-shirt-with-tape-details',
    name: 'T-shirt with Tape Details',
    images: [tapeDetailsTShirtImage],
    rating: 4.5,
    price: 120,
    category: 't-shirts',
    dressStyle: 'casual',
    filterColors: ['white', 'pink', 'yellow'],
    filterSizes: ['small', 'medium', 'large'],
    createdAt: '2024-08-12',
    description: 'A clean graphic tee with contrast tape detailing, made for everyday styling with denim, shorts, or layered streetwear looks.',
    colors: [
      { id: 'white', name: 'White', value: '#ffffff' },
      { id: 'pink', name: 'Pink print', value: '#f506a4' },
      { id: 'yellow', name: 'Yellow print', value: '#f5dd06' },
    ],
    sizes: commonSizes,
    reviewCount: 2,
    reviews: createProductReviews('t-shirt-with-tape-details', [
      {
        customerName: 'Noah P.',
        rating: 4.5,
        text: 'The fabric feels soft and the tape detail gives it a cleaner look than a basic tee.',
      },
      {
        customerName: 'Mia L.',
        rating: 4,
        text: 'Easy to pair with jeans and the print still looks sharp after a few washes.',
      },
    ]),
  },
  {
    id: 'skinny-fit-jeans',
    slug: 'skinny-fit-jeans',
    name: 'Skinny Fit Jeans',
    images: [skinnyFitJeansImage],
    rating: 3.5,
    price: 240,
    originalPrice: 260,
    discount: '-20%',
    category: 'jeans',
    dressStyle: 'casual',
    filterColors: ['blue'],
    filterSizes: ['medium', 'large', 'x-large'],
    createdAt: '2024-08-03',
    description: 'Slim denim jeans with a close fit through the leg, designed with a classic blue wash and enough stretch for daily wear.',
    colors: [{ id: 'blue', name: 'Blue denim', value: '#315a8c' }],
    sizes: [
      { id: 'medium', label: 'Medium' },
      { id: 'large', label: 'Large' },
      { id: 'x-large', label: 'X-Large' },
    ],
    reviewCount: 2,
    reviews: createProductReviews('skinny-fit-jeans', [
      {
        customerName: 'Daniel K.',
        rating: 3.5,
        text: 'A true skinny fit with a nice denim color. I sized up for a little more comfort.',
      },
      {
        customerName: 'Grace T.',
        rating: 4,
        text: 'Good everyday jeans. The wash looks close to the photos and works with sneakers or boots.',
      },
    ]),
  },
  {
    id: 'checkered-shirt',
    slug: 'checkered-shirt',
    name: 'Checkered Shirt',
    images: [checkeredShirtImage],
    rating: 4.5,
    price: 180,
    category: 'shirts',
    dressStyle: 'casual',
    filterColors: ['red', 'blue', 'black'],
    filterSizes: ['small', 'medium', 'large', 'x-large'],
    createdAt: '2024-08-04',
    description: 'A soft checkered shirt with a relaxed casual profile, easy to wear open over tees or buttoned for a sharper everyday outfit.',
    colors: [
      { id: 'red', name: 'Red check', value: '#8d2634' },
      { id: 'blue', name: 'Blue check', value: '#203f74' },
      { id: 'black', name: 'Black accent', value: '#000000' },
    ],
    sizes: commonSizes,
    reviewCount: 2,
    reviews: createProductReviews('checkered-shirt', [
      {
        customerName: 'Chris N.',
        rating: 4.5,
        text: 'The check pattern is bold without feeling too loud, and it layers well over a plain tee.',
      },
      {
        customerName: 'Ivy R.',
        rating: 4,
        text: 'Comfortable shirt with a relaxed fit. The colors look rich in person.',
      },
    ]),
  },
  {
    id: 'sleeve-striped-t-shirt',
    slug: 'sleeve-striped-t-shirt',
    name: 'Sleeve Striped T-shirt',
    images: [sleeveStripedTShirtImage],
    rating: 4.5,
    price: 130,
    originalPrice: 160,
    discount: '-30%',
    category: 't-shirts',
    dressStyle: 'casual',
    filterColors: ['orange', 'black'],
    filterSizes: ['medium', 'large', 'x-large'],
    createdAt: '2024-08-05',
    description: 'A striped sleeve tee with sporty contrast panels and a comfortable regular fit for casual days.',
    colors: [
      { id: 'orange', name: 'Orange', value: '#f57906' },
      { id: 'black', name: 'Black', value: '#000000' },
    ],
    sizes: [
      { id: 'medium', label: 'Medium' },
      { id: 'large', label: 'Large' },
      { id: 'x-large', label: 'X-Large' },
    ],
    reviewCount: 2,
    reviews: createProductReviews('sleeve-striped-t-shirt', [
      {
        customerName: 'Evan S.',
        rating: 4.5,
        text: 'The striped sleeves make it stand out, and the fit feels relaxed without being baggy.',
      },
      {
        customerName: 'Lena C.',
        rating: 4,
        text: 'Nice casual tee for weekends. The orange panel looks vibrant.',
      },
    ]),
  },
  {
    id: 'vertical-striped-shirt',
    slug: 'vertical-striped-shirt',
    name: 'Vertical Striped Shirt',
    images: [verticalStripedShirtImage],
    rating: 5,
    price: 212,
    originalPrice: 232,
    discount: '-20%',
    category: 'shirts',
    dressStyle: 'casual',
    filterColors: ['green', 'white'],
    filterSizes: ['large', 'x-large', 'xx-large'],
    createdAt: '2024-08-06',
    description: 'A vertical striped shirt with a neat button-up silhouette, made to add texture while keeping the outfit easy and polished.',
    colors: [
      { id: 'green', name: 'Green stripe', value: '#6e8162' },
      { id: 'white', name: 'White stripe', value: '#ffffff' },
    ],
    sizes: [
      { id: 'large', label: 'Large' },
      { id: 'x-large', label: 'X-Large' },
      { id: 'xx-large', label: 'XX-Large' },
    ],
    reviewCount: 2,
    reviews: createProductReviews('vertical-striped-shirt', [
      {
        customerName: 'Owen B.',
        rating: 5,
        text: 'The vertical stripes look clean and the shirt feels easy to dress up or down.',
      },
      {
        customerName: 'Nora V.',
        rating: 4.5,
        text: 'Great shape through the shoulders and the fabric has a nice weight.',
      },
    ]),
  },
  {
    id: 'courage-graphic-t-shirt',
    slug: 'courage-graphic-t-shirt',
    name: 'Courage Graphic T-shirt',
    images: [courageGraphicTShirtImage],
    rating: 4,
    price: 145,
    category: 't-shirts',
    dressStyle: 'casual',
    filterColors: ['orange', 'white'],
    filterSizes: ['small', 'medium', 'large'],
    createdAt: '2024-08-07',
    description: 'A bold graphic t-shirt in a warm orange tone, cut for an easy casual fit with statement front artwork.',
    colors: [
      { id: 'orange', name: 'Orange', value: '#c96a32' },
      { id: 'white', name: 'White print', value: '#ffffff' },
    ],
    sizes: [
      { id: 'small', label: 'Small' },
      { id: 'medium', label: 'Medium' },
      { id: 'large', label: 'Large' },
    ],
    reviewCount: 2,
    reviews: createProductReviews('courage-graphic-t-shirt', [
      {
        customerName: 'Theo H.',
        rating: 4,
        text: 'The graphic is bold and the shirt works well as the main piece in a casual outfit.',
      },
      {
        customerName: 'Ari M.',
        rating: 4,
        text: 'Comfortable cotton feel and the print color is close to what I expected.',
      },
    ]),
  },
  {
    id: 'loose-fit-bermuda-shorts',
    slug: 'loose-fit-bermuda-shorts',
    name: 'Loose Fit Bermuda Shorts',
    images: [looseFitBermudaShortsImage],
    rating: 3,
    price: 80,
    category: 'shorts',
    dressStyle: 'casual',
    filterColors: ['blue', 'black'],
    filterSizes: ['medium', 'large', 'x-large'],
    createdAt: '2024-08-01',
    description: 'Relaxed bermuda shorts with a loose fit and clean casual finish, built for warm days and laid-back styling.',
    colors: [
      { id: 'blue', name: 'Washed blue', value: '#2f5f8f' },
      { id: 'black', name: 'Black', value: '#000000' },
    ],
    sizes: [
      { id: 'medium', label: 'Medium' },
      { id: 'large', label: 'Large' },
      { id: 'x-large', label: 'X-Large' },
    ],
    reviewCount: 2,
    reviews: createProductReviews('loose-fit-bermuda-shorts', [
      {
        customerName: 'Miles D.',
        rating: 3.5,
        text: 'Roomy and comfortable. They are best for relaxed outfits and warm weather.',
      },
      {
        customerName: 'Jade W.',
        rating: 3,
        text: 'Good casual shorts with a loose fit, though I would prefer a little more structure.',
      },
    ]),
  },
  {
    id: 'faded-skinny-jeans',
    slug: 'faded-skinny-jeans',
    name: 'Faded Skinny Jeans',
    images: [fadedSkinnyJeansImage],
    rating: 4.5,
    price: 210,
    category: 'jeans',
    dressStyle: 'casual',
    filterColors: ['blue', 'black'],
    filterSizes: ['small', 'medium', 'large'],
    createdAt: '2024-08-02',
    description: 'Skinny jeans with a faded denim wash and streamlined fit, made for simple everyday outfits.',
    colors: [
      { id: 'blue', name: 'Faded blue', value: '#4a6f96' },
      { id: 'black', name: 'Dark wash', value: '#1b1b1b' },
    ],
    sizes: [
      { id: 'small', label: 'Small' },
      { id: 'medium', label: 'Medium' },
      { id: 'large', label: 'Large' },
    ],
    reviewCount: 2,
    reviews: createProductReviews('faded-skinny-jeans', [
      {
        customerName: 'Ryan A.',
        rating: 4.5,
        text: 'The faded wash looks natural and the jeans hold their shape through the day.',
      },
      {
        customerName: 'Ella J.',
        rating: 4,
        text: 'Nice slim fit with enough stretch for walking around comfortably.',
      },
    ]),
  },
  {
    id: 'polo-with-contrast-trims',
    slug: 'polo-with-contrast-trims',
    name: 'Polo with Contrast Trims',
    images: [poloWithContrastTrimsImage],
    rating: 4,
    price: 212,
    originalPrice: 242,
    discount: '-20%',
    category: 't-shirts',
    dressStyle: 'casual',
    filterColors: ['cyan', 'black'],
    filterSizes: ['medium', 'large', 'x-large'],
    createdAt: '2024-08-08',
    description: 'A polo shirt with contrast trims at the collar and sleeves, balancing casual comfort with a crisp finish.',
    colors: [
      { id: 'cyan', name: 'Aqua trim', value: '#06caf5' },
      { id: 'black', name: 'Black trim', value: '#000000' },
    ],
    sizes: [
      { id: 'medium', label: 'Medium' },
      { id: 'large', label: 'Large' },
      { id: 'x-large', label: 'X-Large' },
    ],
    reviewCount: 2,
    reviews: createProductReviews('polo-with-contrast-trims', [
      {
        customerName: 'Caleb R.',
        rating: 4,
        text: 'The trim detail makes it feel more premium than a standard polo.',
      },
      {
        customerName: 'Sofia E.',
        rating: 4,
        text: 'Good fit and the collar keeps its shape well after wearing.',
      },
    ]),
  },
  {
    id: 'gradient-graphic-t-shirt',
    slug: 'gradient-graphic-t-shirt',
    name: 'Gradient Graphic T-shirt',
    images: [gradientGraphicTShirtImage],
    rating: 3.5,
    price: 145,
    category: 't-shirts',
    dressStyle: 'casual',
    filterColors: ['white', 'pink', 'yellow', 'cyan'],
    filterSizes: ['small', 'medium', 'large'],
    createdAt: '2024-08-11',
    description: 'A colorful graphic t-shirt with a soft base and gradient artwork, made for expressive everyday outfits.',
    colors: [
      { id: 'white', name: 'White', value: '#ffffff' },
      { id: 'pink', name: 'Pink print', value: '#f506a4' },
      { id: 'cyan', name: 'Cyan print', value: '#06caf5' },
    ],
    sizes: [
      { id: 'small', label: 'Small' },
      { id: 'medium', label: 'Medium' },
      { id: 'large', label: 'Large' },
    ],
    reviewCount: 2,
    reviews: createProductReviews('gradient-graphic-t-shirt', [
      {
        customerName: 'Harper Q.',
        rating: 3.5,
        text: 'The colors are playful and it feels light enough for warmer days.',
      },
      {
        customerName: 'Leo F.',
        rating: 4,
        text: 'Fun graphic tee with a clean fit. It works well with simple pants.',
      },
    ]),
  },
  {
    id: 'polo-with-tipping-details',
    slug: 'polo-with-tipping-details',
    name: 'Polo with Tipping Details',
    images: [poloWithTippingDetailsImage],
    rating: 4.5,
    price: 180,
    category: 't-shirts',
    dressStyle: 'casual',
    filterColors: ['red', 'white'],
    filterSizes: ['small', 'medium', 'large', 'x-large'],
    createdAt: '2024-08-10',
    description: 'A classic polo with subtle tipping details, comfortable enough for daily wear while still looking put together.',
    colors: [
      { id: 'red', name: 'Dusty red', value: '#a4676c' },
      { id: 'white', name: 'White tipping', value: '#ffffff' },
    ],
    sizes: commonSizes,
    reviewCount: 2,
    reviews: createProductReviews('polo-with-tipping-details', [
      {
        customerName: 'Mateo G.',
        rating: 4.5,
        text: 'The tipping detail is subtle and the polo feels easy to wear all day.',
      },
      {
        customerName: 'Ruby P.',
        rating: 4,
        text: 'Clean color and comfortable fabric. It looks good tucked or untucked.',
      },
    ]),
  },
  {
    id: 'black-striped-t-shirt',
    slug: 'black-striped-t-shirt',
    name: 'Black Striped T-shirt',
    images: [blackStripedTShirtImage],
    rating: 5,
    price: 120,
    originalPrice: 150,
    discount: '-30%',
    category: 't-shirts',
    dressStyle: 'casual',
    filterColors: ['black', 'white'],
    filterSizes: ['small', 'medium', 'large', 'x-large'],
    createdAt: '2024-08-09',
    description: 'A black and white striped t-shirt with contrast sleeves, cut in a regular fit for easy casual styling.',
    colors: [
      { id: 'black', name: 'Black', value: '#000000' },
      { id: 'white', name: 'White stripe', value: '#ffffff' },
    ],
    sizes: commonSizes,
    reviewCount: 2,
    reviews: createProductReviews('black-striped-t-shirt', [
      {
        customerName: 'Isaac M.',
        rating: 5,
        text: 'The black sleeves and striped body look sharp, and the tee feels easy to style.',
      },
      {
        customerName: 'Zoe C.',
        rating: 4.5,
        text: 'Great everyday shirt. The fit is relaxed but still tidy.',
      },
    ]),
  },
]

const productsBySlug = new Map(products.map((product) => [product.slug, product]))
const productsById = new Map(products.map((product) => [product.id, product]))

export function getProductBySlug(slug: string) {
  return productsBySlug.get(slug)
}

export function getProductById(id: string) {
  return productsById.get(id)
}

export function getProductsByIds(ids: string[]) {
  return ids.map((id) => {
    const product = productsById.get(id)

    if (!product) {
      throw new Error(`Unknown product id: ${id}`)
    }

    return product
  })
}

export function searchProducts(query: string) {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return []
  }

  return products.filter((product) => product.name.toLowerCase().includes(normalizedQuery))
}

export const categoryProductIds = {
  casual: [
    'gradient-graphic-t-shirt',
    'polo-with-tipping-details',
    'black-striped-t-shirt',
    'skinny-fit-jeans',
    'checkered-shirt',
    'sleeve-striped-t-shirt',
    'vertical-striped-shirt',
    'courage-graphic-t-shirt',
    'loose-fit-bermuda-shorts',
  ],
} as const

export type CategorySlug = keyof typeof categoryProductIds

export function getCategoryProducts(slug: string) {
  const productIds = categoryProductIds[slug as CategorySlug]

  if (!productIds) {
    return undefined
  }

  return getProductsByIds([...productIds])
}
