// Customer reviews copied from Rellek's Google Business Profile (Dec 2026).
// Text is verbatim. `truncated` marks reviews Google only showed in part;
// those end with "…" and link to the full review on Google.
export type Review = {
  name: string;
  text: string;
  truncated?: boolean;
  reply?: string;
};

export const reviews: Review[] = [
  {
    name: 'Piya G.',
    text: 'Best roofing company! They were fast and efficient and our yard was spotless when they left- not a single piece of shingle, wood, nail, paper, etc anywhere . We were very impressed. The roof looks beautiful. We would highly recommend Rellek Roofing.',
  },
  {
    name: 'Todd R.',
    text: 'Lorie and her crew at Rellek Roofing and Construction did a phenomenal job. They covered our yard and swimming pool to protect them. Courteous crew and great work.',
  },
  {
    name: 'Jessica C.',
    text: 'Lorie is the best! She helped us so much in getting our roof done in a timely manner while we were selling our home. We needed HOA approval on a color change for our Buyer’s request & she provided an AI rendering so we could get approval fast. It was a seamless process! Thanks Lorie!',
    reply: 'Thank you Jessica for your review! We are so happy we were able to assist you before your closing. We appreciate you for trusting us!',
  },
  {
    name: 'Jim G.',
    text: 'My roof took one day removed and put on. A new one. My house is approximately 3,100 sqft. The workers were very nice and hardworking. Getting other bids Rellek roofing was very competitively priced. I highly recommend this company.',
  },
  {
    name: 'Cindy R.',
    text: 'Rellek Roofing did a fabulous job replacing our roof. Everyone was so professional and got the job done in a day. Lorie is great at communicating and making sure everything went so smoothly.',
  },
  {
    name: 'Canyon Falls Resident',
    text: 'Lorie operates one of the most reliable and professional roofing companies that we have ever dealt with. She was prompt, courteous and her folks did a great job! I wouldn\'t call anyone else...I highly recommend Rellek for any roofing needs!',
    reply: 'Thank you so much for your kind words! We do our best to make things as smooth as possible for our homeowners. Hopefully, you will not need another repair, but if you do, thanks for thinking of us.',
  },
  {
    name: 'Brittany F.',
    text: 'This is an amazing company. Extremely dependable, hard working and gets the job done, no matter how hard you have to fight insurance. I will only use Lori for my roofs!',
  },
  {
    name: 'Jill C.',
    text: 'Rellek did a great job! Fast turn around and Lori is very knowledgeable and so helpful!',
    reply: 'Thank you Jill for the wonderful review! We enjoyed working with you both.',
  },
  {
    name: 'Sloane R.',
    text: 'Absolutely outstanding experience from start to finish! This roofing company was professional, reliable, and incredibly easy to work with. Lorie was the absolute best to work with!! From the initial consultation to the completion of the',
    truncated: true,
  },
  {
    name: 'Brittany B.',
    text: 'I had a wonderful experience from start to finish! Lorie and her team made the entire roofing process easy and stress-free, and I couldn’t be happier with how everything turned out. I truly appreciate their professionalism and quality of',
    truncated: true,
  },
  {
    name: 'Jennifer J.',
    text: 'My husband and I recently purchased a home with an aging roof. Lori and her roofing company came highly recommended to us. Lori inspected our roof and provided a competitive quote during our home buying process and we felt comfortable',
    truncated: true,
  },
  {
    name: 'Misty H.',
    text: 'I worked with Lori and she did all the paperwork for insurance company and walked me through the whole process. Once it was time for the roof to be completed, the crew was done all in one day. Cleaned up afterwards and kept me in the loop',
    truncated: true,
    reply: 'Thank you Misty for this awesome review! We are here to help you and anytime.',
  },
  {
    name: 'T. W.',
    text: 'We worked with Lori on our roof and gutter replacement, window replacements, shed restoration and shed roof replacement. She handled all of the items we needed completed and was super fast and efficient. Her crew was quick and efficient',
    truncated: true,
    reply: 'It was wonderful working with you and Todd on your property before moving. We appreciate you choosing us at Rellek to assist you on doing all the work. We hope you are enjoying the cooler weather, and new home.',
  },
  {
    name: 'Amy B.',
    text: 'I just purchased a home and during my home inspection, an issue was found with the back patio roof, and I was advised to have a roofer take a look. I’m so thankful I called Lorie Thomas with Rellek Roofing.',
    truncated: true,
    reply: 'Thank you Amy for trusting us with your largest investment! We hope you and your family are enjoying every piece of it. We are grateful to you~Lorie',
  },
  {
    name: 'DeeDee T.',
    text: 'I recently had my roof replaced by Rellek roofing company and I am extremely happy with the results. The entire process was very smooth and professional, from the initial consultation with Lorie to the final clean-up.',
    truncated: true,
    reply: 'Thank you very much DeeDee for your amazing review! It was a pleasure working with you and watching the progress of your home change since you’ve had it.',
  },
  {
    name: 'Jeff',
    text: 'Exceptional Service, Quality Work, and an Amazing Owner! I can’t say enough good things about Rellek Roofing and Construction, LLC, and',
    truncated: true,
    reply: 'Thank you Jeff for the awesome review! We are thankful to you!',
  },
];
