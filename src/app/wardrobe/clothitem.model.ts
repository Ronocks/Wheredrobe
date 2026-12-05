
export const ClothTyp = ['Top', 'Bottom', 'Dress', 'Outerwear', 'Shoes', 'Accessory'] as const;
export const ClothSize = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One size'] as const;
export const ClothGen = ['Casual', 'Formal', 'Sport', 'Streetwear', 'Party', 'Workwear'] as const;

export type ClothingType = (typeof ClothTyp)[number];
export type ClothingSize = (typeof ClothSize)[number];
export type ClothingGenre = (typeof ClothGen)[number];

export interface ClothItem {
  id: string;
  name: string;
  photo: string;
  colourHex: string;
  colourName: string;
  size: ClothingSize;
  genre: ClothingGenre;
  type: ClothingType;
  createdAt: number;
}
