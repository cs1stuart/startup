export type SplitSlide = {
  id: number;
  line1Before: string;
  emphasis: string;
  line1After: string;
  line2: string;
  chapter: string;
  paragraph: string;
  leftImage: string;
  rightImage: string;
  leftPanelClass: string;
  rightPanelClass: string;
};

export const splitSlides: SplitSlide[] = [
  {
    id: 1,
    line1Before: "A",
    emphasis: "Breath",
    line1After: ".",
    line2: "Of Fresh Air.",
    chapter: "Chapter I, page XV",
    paragraph:
      "A Prophet sat in the market-place and told the fortunes of all who cared to engage his services. Suddenly there came running up one who told him that his house had been broken into by thieves, and that they had made off with everything they could lay hands on.",
    leftImage: "https://zoric.studio/codepen/swiper-1.jpg",
    rightImage: "https://zoric.studio/codepen/swiper-2.jpg",
    leftPanelClass: "swiper-image-one",
    rightPanelClass: "swiper-image-two",
  },
  {
    id: 2,
    line1Before: "The",
    emphasis: "Drop",
    line1After: ".",
    line2: "Of Eternal life.",
    chapter: "Chapter II, page VII",
    paragraph:
      "A thirsty Crow found a Pitcher with some water in it, but so little was there that, try as she might, she could not reach it with her beak, and it seemed as though she would die of thirst within sight of the remedy.",
    leftImage: "https://zoric.studio/codepen/swiper-3.jpg",
    rightImage: "https://zoric.studio/codepen/swiper-4.jpg",
    leftPanelClass: "swiper-image-three",
    rightPanelClass: "swiper-image-four",
  },
  {
    id: 3,
    line1Before: "A",
    emphasis: "Sense",
    line1After: ".",
    line2: "Of Things to Come.",
    chapter: "Chapter III, page XI",
    paragraph:
      "Every man carries Two Bags about with him, one in front and one behind, and both are packed full of faults. The Bag in front contains his neighbours' faults, the one behind his own. Hence it is that men do not see their own faults, but never fail to see those of others.",
    leftImage: "https://zoric.studio/codepen/swiper-5.jpg",
    rightImage: "https://zoric.studio/codepen/swiper-6.jpg",
    leftPanelClass: "swiper-image-five",
    rightPanelClass: "swiper-image-six",
  },
];
