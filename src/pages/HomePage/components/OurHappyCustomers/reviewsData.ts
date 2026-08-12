import type { ReviewCardProps } from '../../../../components/common/ReviewCard'

export type Review = ReviewCardProps & {
  id: string
}

export const customerReviews: Review[] = [
  {
    id: 'sarah-m',
    customerName: 'Sarah M.',
    rating: 5,
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
  },
  {
    id: 'alex-k',
    customerName: 'Alex K.',
    rating: 5,
    text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
  },
  {
    id: 'james-l',
    customerName: 'James L.',
    rating: 5,
    text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
  },
  {
    id: 'moody-r',
    customerName: 'Moody R.',
    rating: 5,
    text: "The checkout experience was smooth and the outfits arrived exactly as shown. The fabric quality, fit, and details make it easy to come back for more.",
  },
  {
    id: 'anna-t',
    customerName: 'Anna T.',
    rating: 5,
    text: "I appreciate how easy it is to build a complete look here. The pieces feel current without being overdone, and the sizing has been reliable for me.",
  },
]
