const messages = [
  "FREE EXPRESS SHIPPING OVER $150",
  "FOUNDERS SALE — UP TO 40% OFF",
  "14-DAY HASSLE-FREE RETURNS",
  "DESIGNED & CRAFTED IN EUROPE",
];

export function AnnouncementBar() {
  const loop = [...messages, ...messages];
  return (
    <div className="bg-ink text-cream text-[11px] tracking-luxe overflow-hidden">
      <div className="flex w-max animate-marquee py-2.5">
        {loop.map((message, index) => (
          <span key={index} className="flex items-center whitespace-nowrap">
            <span className="px-8">{message}</span>
            <span aria-hidden className="text-stone">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
