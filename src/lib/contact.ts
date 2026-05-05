export const COMPANY = {
  name: "Ultra Inks",
  legal: "Aptitude Enterprises (T/A Ultra Inks)",
  address: "15 Edmonds Avenue, Belvedere, Harare, Zimbabwe",
  phones: ["+263 772 901 848", "+263 78 817 8754", "+263 772 925 409"],
  emails: ["cliffordmasa@gmail.com", "aptitudeenterprises15@gmail.com"],
  whatsappNumber: "263772925409",
};

export const whatsappLink = (
  message = "Hi Ultra Inks, I'd like a quote for printing inks.",
) =>
  `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
