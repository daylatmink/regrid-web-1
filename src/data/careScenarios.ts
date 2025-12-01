const baseImage = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='520' height='360' viewBox='0 0 520 360' fill='none'>
    <defs>
      <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='#e6f1ff'/>
        <stop offset='100%' stop-color='#d2e9ff'/>
      </linearGradient>
    </defs>
    <rect width='520' height='360' rx='16' fill='url(#g)'/>
    <path d='M120 240c30-60 80-90 140-90s110 30 140 90' stroke='#7ba4e8' stroke-width='12' stroke-linecap='round' stroke-linejoin='round' opacity='0.45'/>
    <path d='M220 210c15-30 40-45 80-45s65 15 80 45' stroke='#6fb8ce' stroke-width='10' stroke-linecap='round' stroke-linejoin='round' opacity='0.8'/>
    <circle cx='190' cy='150' r='26' fill='#7ba4e8' opacity='0.82'/>
    <rect x='250' y='120' width='140' height='80' rx='16' fill='#fff' stroke='#7ba4e8' stroke-width='6' opacity='0.9'/>
    <path d='M290 150h60M290 170h40' stroke='#7ba4e8' stroke-width='8' stroke-linecap='round'/>
  </svg>`
);

const placeholderImage = `data:image/svg+xml;utf8,${baseImage}`;

export type CareScenario = {
  id: string;
  title: string;
  description: string;
  count: number;
  active: boolean;
  image: string;
};

export const careScenarios: CareScenario[] = [
  {
    id: "care-1",
    title: "Ch\u0103m s\u00f3c thai s\u1ea3n 1",
    description: "T\u1ef1 \u0111\u1ed9ng g\u1eedi l\u1ecbch nh\u1eafc, h\u00ecnh si\u00eau \u00e2m v\u00e0 m\u1eb9o ch\u0103m s\u00f3c theo t\u1eebng tu\u1ea7n thai",
    count: 250,
    active: true,
    image: placeholderImage,
  },
  {
    id: "care-2",
    title: "Ch\u0103m s\u00f3c thai s\u1ea3n 2",
    description: "T\u1ef1 \u0111\u1ed9ng g\u1eedi l\u1ecbch nh\u1eafc, h\u00ecnh si\u00eau \u00e2m v\u00e0 m\u1eb9o ch\u0103m s\u00f3c theo t\u1eebng tu\u1ea7n thai",
    count: 250,
    active: false,
    image: placeholderImage,
  },
  {
    id: "care-3",
    title: "Ch\u0103m s\u00f3c thai s\u1ea3n 3",
    description: "T\u1ef1 \u0111\u1ed9ng g\u1eedi l\u1ecbch nh\u1eafc, h\u00ecnh si\u00eau \u00e2m v\u00e0 m\u1eb9o ch\u0103m s\u00f3c theo t\u1eebng tu\u1ea7n thai",
    count: 250,
    active: false,
    image: placeholderImage,
  },
  {
    id: "care-4",
    title: "Ch\u0103m s\u00f3c thai s\u1ea3n 4",
    description: "T\u1ef1 \u0111\u1ed9ng g\u1eedi l\u1ecbch nh\u1eafc, h\u00ecnh si\u00eau \u00e2m v\u00e0 m\u1eb9o ch\u0103m s\u00f3c theo t\u1eebng tu\u1ea7n thai",
    count: 250,
    active: true,
    image: placeholderImage,
  },
];
