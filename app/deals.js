// DealHound data: 40 Black Friday / Cyber Monday deals, each found and checked
// by the agent on 28 Nov 2026 in a deals source dated 27-28 Nov 2026 that names
// the store. No price was invented: every sale/usual pair below was read in the
// named source. `url` is the store product page the source linked to, or the
// store's own search page for that exact product where the source gave no direct
// product URL. `signal` is the honest verdict: NEW LOW, STRONG, GOOD or MODEST.
// `per` is "mo" for the two monthly streaming subscriptions, "" otherwise.

export const CHECKED = "28 Nov 2026";

export const DEALS = [
  // ---- TVs & home entertainment ----
  { id: 1, name: "Hisense 98-inch QD5 (2026)", cat: "TVs", store: "Best Buy", url: "https://www.bestbuy.com/site/6685580.p?skuId=6685580", sale: 799.99, usual: 2499.99, per: "", signal: "NEW LOW", note: "Lowest price the source reports for this 98-inch set.", source: "The Shortcut, 27 Nov 2026" },
  { id: 2, name: "LG 65-inch C6 OLED TV", cat: "TVs", store: "Best Buy", url: "https://www.bestbuy.com/site/6673112.p?skuId=6673112", sale: 1399.99, usual: 2699.99, per: "", signal: "STRONG", note: "48% off a flagship OLED panel.", source: "The Shortcut, 27 Nov 2026" },
  { id: 3, name: "Hisense 65-inch H5R1 4K Roku TV", cat: "TVs", store: "Walmart", url: "https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV", sale: 228.00, usual: 398.00, per: "", signal: "STRONG", note: "43% off at Walmart.", source: "TradingView / Benzinga, 27 Nov 2026" },
  { id: 4, name: "TCL 65-inch 4K TV", cat: "TVs", store: "Best Buy", url: "https://www.bestbuy.com/site/search/2026/searchpage.jsp?st=TCL+65-inch+4K+TV", sale: 229.99, usual: 469.99, per: "", signal: "NEW LOW", note: "51% off; lowest price reported.", source: "TradingView / Benzinga, 27 Nov 2026" },
  { id: 5, name: "onn 43-inch 1080p Smart TV", cat: "TVs", store: "Walmart", url: "https://www.walmart.com/ip/20232568012", sale: 89.00, usual: 178.00, per: "", signal: "STRONG", note: "Half price on a budget 43-inch set.", source: "The Shortcut, 27 Nov 2026" },

  // ---- Audio ----
  { id: 6, name: "Sony WH-1000XM5 noise-canceling headphones", cat: "Audio", store: "Best Buy", url: "https://www.bestbuy.com/site/6505727.p?skuId=6505727", sale: 169.99, usual: 398.00, per: "", signal: "NEW LOW", note: "Lowest price yet for Sony's flagship ANC headphones.", source: "The Shortcut, 27 Nov 2026" },
  { id: 7, name: "Apple AirPods Pro 3", cat: "Audio", store: "Amazon", url: "https://www.amazon.com/dp/B0FQFB8FMG", sale: 149.00, usual: 249.00, per: "", signal: "NEW LOW", note: "Lowest price yet; also $149 at Walmart.", source: "The Shortcut, 27 Nov 2026" },
  { id: 8, name: "Apple AirPods Pro 3", cat: "Audio", store: "Walmart", url: "https://www.walmart.com/ip/17835006350", sale: 149.00, usual: 249.00, per: "", signal: "NEW LOW", note: "Same $149 as Amazon.", source: "The Shortcut, 27 Nov 2026" },
  { id: 9, name: "Apple AirPods Pro 3", cat: "Audio", store: "Target", url: "https://www.target.com/p/ap2022-true-wireless-bluetooth-headphones/-/A-85978609", sale: 149.99, usual: 249.99, per: "", signal: "NEW LOW", note: "$149.99 at Target — a dollar more than Amazon and Walmart.", source: "The Shortcut, 27 Nov 2026" },
  { id: 10, name: "Beats Studio Pro headphones", cat: "Audio", store: "Walmart", url: "https://www.walmart.com/search?q=Beats+Studio+Pro", sale: 99.00, usual: 299.00, per: "", signal: "NEW LOW", note: "67% off; lowest price reported.", source: "TradingView / Benzinga, 27 Nov 2026" },
  { id: 11, name: "Beats Solo 4 headphones", cat: "Audio", store: "Target", url: "https://www.target.com/s?searchTerm=beats+solo+4", sale: 79.99, usual: 199.99, per: "", signal: "NEW LOW", note: "60% off.", source: "TradingView / Benzinga, 27 Nov 2026" },

  // ---- Gaming ----
  { id: 12, name: "Nintendo Switch 2 + Mario Kart World bundle", cat: "Gaming", store: "Walmart", url: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029", sale: 499.00, usual: 549.99, per: "", signal: "MODEST", note: "Only 9% off — but consoles almost never discount.", source: "The Shortcut, 27 Nov 2026" },
  { id: 13, name: "Nintendo Switch 2 + Mario Kart World bundle", cat: "Gaming", store: "Amazon", url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle", sale: 499.00, usual: 549.99, per: "", signal: "MODEST", note: "Same $499 at Amazon.", source: "The Verge, 27 Nov 2026" },
  { id: 14, name: "PlayStation DualSense wireless controller", cat: "Gaming", store: "Walmart", url: "https://www.walmart.com/ip/18248000428", sale: 54.00, usual: 74.99, per: "", signal: "GOOD", note: "28% off the standard controller.", source: "The Shortcut, 27 Nov 2026" },
  { id: 15, name: "PlayStation DualSense wireless controller", cat: "Gaming", store: "Target", url: "https://www.target.com/s?searchTerm=dualsense+wireless+controller", sale: 54.99, usual: 74.99, per: "", signal: "GOOD", note: "$54.99 at Target — a dollar more than Walmart.", source: "The Shortcut, 27 Nov 2026" },
  { id: 16, name: "PlayStation DualSense Edge controller", cat: "Gaming", store: "Amazon", url: "https://www.amazon.com/dp/B0BSYFB99D", sale: 169.00, usual: 199.99, per: "", signal: "MODEST", note: "15% off the pro controller.", source: "The Shortcut, 27 Nov 2026" },
  { id: 17, name: "Meta Quest 3S 128GB VR headset", cat: "Gaming", store: "Walmart", url: "https://www.walmart.com/ip/17134772732", sale: 297.00, usual: 349.99, per: "", signal: "GOOD", note: "Quest headsets rarely discount.", source: "The Shortcut, 27 Nov 2026" },

  // ---- Phones, laptops, tablets, wearables ----
  { id: 18, name: "Samsung Galaxy S26 Ultra 256GB", cat: "Phones & Computing", store: "Amazon", url: "https://www.amazon.com/dp/B0G4SX6C1G", sale: 949.99, usual: 1399.99, per: "", signal: "STRONG", note: "32% off the flagship phone.", source: "The Shortcut, 27 Nov 2026" },
  { id: 19, name: "Apple iPhone Air 256GB (unlocked)", cat: "Phones & Computing", store: "Best Buy", url: "https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2", sale: 799.00, usual: 1099.00, per: "", signal: "GOOD", note: "27% off.", source: "The Shortcut, 27 Nov 2026" },
  { id: 20, name: "Apple MacBook Air 13-inch (M5)", cat: "Phones & Computing", store: "Best Buy", url: "https://www.bestbuy.com/site/search/2026/searchpage.jsp?st=MacBook+Air+13-inch+M5", sale: 1049.00, usual: 1299.00, per: "", signal: "GOOD", note: "$250 off; back to its pre-price-hike level.", source: "TradingView / Benzinga, 27 Nov 2026" },
  { id: 21, name: "HP OmniBook 5 14-inch OLED touchscreen laptop", cat: "Phones & Computing", store: "Best Buy", url: "https://www.bestbuy.com/site/search/2026/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED", sale: 449.99, usual: 799.99, per: "", signal: "STRONG", note: "44% off.", source: "TradingView / Benzinga, 27 Nov 2026" },
  { id: 22, name: "Samsung Galaxy S26 FE", cat: "Phones & Computing", store: "Best Buy", url: "https://www.bestbuy.com/site/search/2026/searchpage.jsp?st=Samsung+Galaxy+S26+FE", sale: 499.99, usual: 699.99, per: "", signal: "GOOD", note: "29% off.", source: "TradingView / Benzinga, 27 Nov 2026" },
  { id: 23, name: "Apple iPad 11-inch (A16)", cat: "Phones & Computing", store: "Target", url: "https://www.target.com/s?searchTerm=ipad+a16", sale: 379.99, usual: 449.99, per: "", signal: "GOOD", note: "Apple tablets rarely discount.", source: "The Shortcut, 27 Nov 2026" },
  { id: 24, name: "Apple Watch Series 12", cat: "Phones & Computing", store: "Target", url: "https://www.target.com/s?searchTerm=apple+watch+series+12", sale: 299.99, usual: 399.99, per: "", signal: "GOOD", note: "25% off.", source: "The Shortcut, 27 Nov 2026" },

  // ---- Smart home & e-readers ----
  { id: 25, name: "Amazon Fire TV Stick 4K", cat: "Smart Home", store: "Amazon", url: "https://www.amazon.com/dp/B0G4XRP464", sale: 19.99, usual: 59.99, per: "", signal: "NEW LOW", note: "67% off.", source: "The Shortcut, 27 Nov 2026" },
  { id: 26, name: "Amazon Echo Studio", cat: "Smart Home", store: "Amazon", url: "https://www.amazon.com/dp/B0DMQ1QMVV", sale: 159.99, usual: 219.99, per: "", signal: "GOOD", note: "27% off.", source: "The Shortcut, 27 Nov 2026" },
  { id: 27, name: "Amazon Kindle Paperwhite (16GB, 2024)", cat: "Smart Home", store: "Amazon", url: "https://www.amazon.com/dp/B0CFPJYX7P", sale: 129.99, usual: 199.99, per: "", signal: "STRONG", note: "35% off; $129 confirmed by The Verge.", source: "The Verge, 27 Nov 2026" },

  // ---- Home & kitchen ----
  { id: 28, name: "Dyson V9 Motorbar cordless vacuum", cat: "Home & Kitchen", store: "Target", url: "https://www.target.com/s?searchTerm=dyson+v9+motorbar", sale: 269.99, usual: 599.99, per: "", signal: "NEW LOW", note: "55% off.", source: "Hunt4Freebies, 27 Nov 2026" },
  { id: 29, name: "Dyson V8 Cyclone + car cleaning kit", cat: "Home & Kitchen", store: "Walmart", url: "https://www.walmart.com/search?q=Dyson+V8+Cyclone+cordless+vacuum", sale: 299.99, usual: 449.99, per: "", signal: "STRONG", note: "33% off.", source: "Mashable Walmart roundup, 27 Nov 2026" },
  { id: 30, name: "Ninja SLUSHi 96-oz frozen drink maker", cat: "Home & Kitchen", store: "Walmart", url: "https://www.walmart.com/search?q=Ninja+SLUSHi+96-oz+frozen+drink+maker", sale: 169.00, usual: 319.00, per: "", signal: "STRONG", note: "47% off.", source: "Mashable Walmart roundup, 27 Nov 2026" },
  { id: 31, name: "Shark Detect Lift-Away ADV upright vacuum", cat: "Home & Kitchen", store: "Walmart", url: "https://www.walmart.com/search?q=Shark+Detect+Lift-Away+ADV+upright+vacuum", sale: 144.00, usual: 379.99, per: "", signal: "NEW LOW", note: "62% off.", source: "Mashable Walmart roundup, 27 Nov 2026" },
  { id: 32, name: "Keurig K-Express single-serve coffee maker", cat: "Home & Kitchen", store: "Walmart", url: "https://www.walmart.com/search?q=Keurig+K-Express+coffee+maker", sale: 35.00, usual: 68.99, per: "", signal: "STRONG", note: "49% off.", source: "Mashable Walmart roundup, 27 Nov 2026" },
  { id: 33, name: "Roborock Qrevo S5V robot vacuum & mop", cat: "Home & Kitchen", store: "Walmart", url: "https://www.walmart.com/search?q=Roborock+Qrevo+S5V", sale: 479.99, usual: 899.99, per: "", signal: "STRONG", note: "47% off.", source: "Mashable Walmart roundup, 27 Nov 2026" },

  // ---- Toys & LEGO ----
  { id: 34, name: "LEGO Pokémon Pikachu and Poké Ball (2,050 pieces)", cat: "Toys & LEGO", store: "Walmart", url: "https://www.walmart.com/search?q=LEGO+Pok%C3%A9mon+Pikachu+and+Pok%C3%A9+Ball", sale: 159.95, usual: 199.99, per: "", signal: "STRONG", note: "Lowest price since launch.", source: "Mashable Walmart roundup, 27 Nov 2026" },
  { id: 35, name: "LEGO Star Wars Jango Fett's Starship", cat: "Toys & LEGO", store: "Walmart", url: "https://www.walmart.com/search?q=LEGO+Star+Wars+Jango+Fett+Starship", sale: 35.00, usual: 69.99, per: "", signal: "NEW LOW", note: "50% off.", source: "Mashable Walmart roundup, 27 Nov 2026" },
  { id: 36, name: "LEGO Star Wars Grogu with Hover Pram", cat: "Toys & LEGO", store: "Walmart", url: "https://www.walmart.com/search?q=LEGO+Star+Wars+Grogu+Hover+Pram", sale: 69.99, usual: 99.99, per: "", signal: "STRONG", note: "30% off.", source: "Mashable Walmart roundup, 27 Nov 2026" },
  { id: 37, name: "LEGO Harry Potter Diagon Alley Wizarding Shops", cat: "Toys & LEGO", store: "Walmart", url: "https://www.walmart.com/search?q=LEGO+Harry+Potter+Diagon+Alley+Wizarding+Shops", sale: 159.99, usual: 199.99, per: "", signal: "GOOD", note: "20% off.", source: "Mashable Walmart roundup, 27 Nov 2026" },
  { id: 38, name: "LEGO Pokémon Eevee", cat: "Toys & LEGO", store: "Walmart", url: "https://www.walmart.com/search?q=LEGO+Pok%C3%A9mon+Eevee", sale: 45.00, usual: 59.99, per: "", signal: "GOOD", note: "25% off.", source: "Mashable Walmart roundup, 27 Nov 2026" },

  // ---- Streaming (monthly subscriptions, no code needed) ----
  { id: 39, name: "Disney+ & Hulu bundle (ad-supported)", cat: "Streaming", store: "Hulu", url: "https://www.hulu.com/", sale: 4.99, usual: 12.99, per: "mo", signal: "NEW LOW", note: "62% off for a year; no code needed.", source: "The Verge, 27 Nov 2026" },
  { id: 40, name: "HBO Max Basic (ad-supported)", cat: "Streaming", store: "HBO Max", url: "https://www.max.com/", sale: 5.49, usual: 10.99, per: "mo", signal: "STRONG", note: "50% off until 1 Dec.", source: "The Verge, 27 Nov 2026" },
];

// Products sold at more than one store, for the "compared across stores" strip.
// Matched by the start of the product name in DEALS.
export const COMPARE_GROUPS = [
  "Apple AirPods Pro 3",
  "Nintendo Switch 2 + Mario Kart World bundle",
  "PlayStation DualSense wireless controller",
];
