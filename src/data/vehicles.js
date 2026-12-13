const unsplash = (photo) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1200&q=82`;

const legacyPhotos = {
  x5: "photo-1555215695-3004980ad54e",
  cclass: "photo-1618843479313-40f8afb4b4d8",
  rx: "photo-1606664515524-ed2f786a0bd6",
  cx5: "photo-1519641471654-76ce0107ad1b",
  civic: "photo-1590362891991-f776e747a588",
  camry: "photo-1621007947382-bb3c3994e3fb",
  q5: "photo-1606664515524-ed2f786a0bd6",
  patrol: "photo-1519641471654-76ce0107ad1b",
  eclass: "photo-1618843479313-40f8afb4b4d8",
  harrier: "photo-1621007947382-bb3c3994e3fb",
  "3series": "photo-1555215695-3004980ad54e",
  tucson: "photo-1519641471654-76ce0107ad1b",
};

const makeLegacy = (
  id,
  brand,
  model,
  year,
  price,
  mileage,
  fuel,
  transmission,
  condition,
  color,
  photoKey,
  status = "Available",
) => {
  const image = unsplash(legacyPhotos[photoKey]);
  return {
    id,
    brand,
    model,
    year,
    price,
    currency: "KES",
    mileage,
    fuel,
    transmission,
    condition,
    color,
    status,
    image,
    images: [image],
    imageSource: "https://unsplash.com/license",
    imageCredit: "Unsplash",
    description: `A carefully selected ${year} ${brand} ${model}, inspected for comfort, dependable performance and condition. Ready for its next owner.`,
    descriptionFa: `خودروی ${brand} ${model} مدل ${year} با دقت انتخاب و بررسی شده است.`,
    features: [
      "Premium leather interior",
      "Reverse camera",
      "Bluetooth connectivity",
      "Climate control",
      "Parking sensors",
    ],
    engine: "2.0L",
    drive: "All wheel drive",
    steering: "Left-hand drive",
    bodyType: /X5|RX|CX-5|Q5|Patrol|Harrier|Tucson/i.test(model)
      ? "SUV"
      : "Sedan",
    location: "Kabul",
    doors: 4,
    priceIsDemo: true,
  };
};

// The original 12 listings are intentionally retained.
const existingVehicles = [
  makeLegacy("v1", "BMW", "X5 xDrive30d", 2022, 8950000, 28000, "Diesel", "Automatic", "Used", "Mineral White", "x5"),
  makeLegacy("v2", "Mercedes-Benz", "C-Class C200", 2021, 5650000, 31500, "Petrol", "Automatic", "Used", "Obsidian Black", "cclass"),
  makeLegacy("v3", "Lexus", "RX 350 F Sport", 2023, 11200000, 12000, "Petrol", "Automatic", "Used", "Sonic Titanium", "rx"),
  makeLegacy("v4", "Mazda", "CX-5 2.5 AWD", 2022, 4250000, 24000, "Petrol", "Automatic", "Used", "Soul Red", "cx5"),
  makeLegacy("v5", "Honda", "Civic RS Turbo", 2023, 3850000, 9000, "Petrol", "Automatic", "Used", "Platinum White", "civic"),
  makeLegacy("v6", "Toyota", "Camry Hybrid", 2022, 4850000, 22000, "Hybrid", "Automatic", "Used", "Graphite", "camry"),
  makeLegacy("v7", "Audi", "Q5 45 TFSI", 2021, 6350000, 35000, "Petrol", "Automatic", "Used", "Navarra Blue", "q5"),
  makeLegacy("v8", "Nissan", "Patrol SE Platinum", 2022, 13900000, 26000, "Petrol", "Automatic", "Used", "Pearl White", "patrol"),
  makeLegacy("v9", "Mercedes-Benz", "E-Class E200", 2023, 8950000, 10500, "Petrol", "Automatic", "Used", "Selenite Grey", "eclass"),
  makeLegacy("v10", "Toyota", "Harrier Z Leather", 2023, 6250000, 14000, "Petrol", "Automatic", "Used", "Black", "harrier"),
  makeLegacy("v11", "BMW", "3 Series 320i", 2022, 5350000, 19500, "Petrol", "Automatic", "Used", "Alpine White", "3series"),
  makeLegacy("v12", "Hyundai", "Tucson Hybrid", 2023, 4950000, 16000, "Hybrid", "Automatic", "Used", "Amazon Grey", "tucson"),
];

const commonsImage = (url, file) => ({
  url,
  file,
  source: `https://commons.wikimedia.org/wiki/File:${file}`,
});

const modelImages = {
  corolla: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/4/4f/2015_Toyota_Corolla_%28ZRE172R%29_Ascent_sedan_%282015-11-11%29_01.jpg",
    "2015_Toyota_Corolla_(ZRE172R)_Ascent_sedan_(2015-11-11)_01.jpg",
  ),
  prius: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/0/02/2017_Toyota_Prius_%28XW50%29_1.8S_sedan_%282017-11-26%29_02.jpg",
    "2017_Toyota_Prius_(XW50)_1.8S_sedan_(2017-11-26)_02.jpg",
  ),
  camry: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/3/3b/2015_Toyota_Camry_%28ASV50R%29_Atara_S_sedan_%282016-03-19%29.jpg",
    "2015_Toyota_Camry_(ASV50R)_Atara_S_sedan_(2016-03-19).jpg",
  ),
  landCruiser: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/d/d4/Toyota_Land_Cruiser_J200_4.5_VX_V8_2012.jpg",
    "Toyota_Land_Cruiser_J200_4.5_VX_V8_2012.jpg",
  ),
  hilux: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/7/72/18_Toyota_HiLux_blue.jpg",
    "18_Toyota_HiLux_blue.jpg",
  ),
  rav4: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/b/bb/2017_Toyota_RAV4_%28ASA44R_MY17%29_GX_AWD_wagon_%282017-11-18%29_01.jpg",
    "2017_Toyota_RAV4_(ASA44R_MY17)_GX_AWD_wagon_(2017-11-18)_01.jpg",
  ),
  prado: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/e/ec/Toyota_land_cruiser_prado_2017_%28cropped%29.jpg",
    "Toyota_land_cruiser_prado_2017_(cropped).jpg",
  ),
  aqua: commonsImage(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Toyota_AQUA_%28NHP10%29_with_optional_parts_front.JPG/1280px-Toyota_AQUA_%28NHP10%29_with_optional_parts_front.JPG",
    "Toyota_AQUA_(NHP10)_with_optional_parts_front.JPG",
  ),
  vitz: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Toyota_Vitz_1.3F_%28XP130%29_front.JPG/1280px-Toyota_Vitz_1.3F_%28XP130%29_front.JPG",
    "Toyota_Vitz_1.3F_(XP130)_front.JPG",
  ),
  yaris: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/e/e1/2017_Toyota_Yaris_%28NCP130R%29_Ascent_5-door_hatchback_%282018-10-22%29_01.jpg",
    "2017_Toyota_Yaris_(NCP130R)_Ascent_5-door_hatchback_(2018-10-22)_01.jpg",
  ),
  fit: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/2015_Honda_Jazz_%28GK5_MY15%29_VTi-L_hatchback_%282017-07-15%29_01.jpg/1280px-2015_Honda_Jazz_%28GK5_MY15%29_VTi-L_hatchback_%282017-07-15%29_01.jpg",
    "2015_Honda_Jazz_(GK5_MY15)_VTi-L_hatchback_(2017-07-15)_01.jpg",
  ),
  civic: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/2018_Honda_Civic_Saloon_Front.jpg/1280px-2018_Honda_Civic_Saloon_Front.jpg",
    "2018_Honda_Civic_Saloon_Front.jpg",
  ),
  crv: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/1/1c/Honda_CR-V_EX%E3%83%BBMasterpiece_%28DBA-RW1%29_front.jpg",
    "Honda_CR-V_EX・Masterpiece_(DBA-RW1)_front.jpg",
  ),
  sunny: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/e/e7/NISSAN_SUNNY_%28N17%29_China_%2817%29.jpg",
    "NISSAN_SUNNY_(N17)_China_(17).jpg",
  ),
  xtrail: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/f/f1/2017_Nissan_X-Trail_%28T32%29_ST-L_wagon_%282017-06-11%29_01.jpg",
    "2017_Nissan_X-Trail_(T32)_ST-L_wagon_(2017-06-11)_01.jpg",
  ),
  note: commonsImage(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Nissan_Note_2013_%28E12%29_%28cropped%29.jpg/1280px-Nissan_Note_2013_%28E12%29_%28cropped%29.jpg",
    "Nissan_Note_2013_(E12)_(cropped).jpg",
  ),
  elantra: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/9/96/2017_Hyundai_Elantra_%28AD%29_Elite_sedan_%282017-12-09%29_01.jpg",
    "2017_Hyundai_Elantra_(AD)_Elite_sedan_(2017-12-09)_01.jpg",
  ),
  sonata: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/9/96/2018_Hyundai_Sonata_%28LF4_MY18%29_Active_2.4_sedan_%282018-10-22%29_02.jpg",
    "2018_Hyundai_Sonata_(LF4_MY18)_Active_2.4_sedan_(2018-10-22)_02.jpg",
  ),
  sportage: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/9/95/2018_Kia_Sportage_%28QL_MY18%29_Si_wagon_%282018-11-02%29_01.jpg",
    "2018_Kia_Sportage_(QL_MY18)_Si_wagon_(2018-11-02)_01.jpg",
  ),
  lexusRx: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Lexus_RX_350_F-Sport_2017_%2837205310660%29.jpg/1280px-Lexus_RX_350_F-Sport_2017_%2837205310660%29.jpg",
    "Lexus_RX_350_F-Sport_2017_(37205310660).jpg",
  ),
  pajero: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/e/e6/Mitsubishi_Pajero_IV_LWB_facelift_China_2015-04-23.jpg",
    "Mitsubishi_Pajero_IV_LWB_facelift_China_2015-04-23.jpg",
  ),
  swift: commonsImage(
    "https://upload.wikimedia.org/wikipedia/commons/1/1e/2018_Suzuki_Swift_SZ5_Boosterjet_SHVS_1.0_Rear.jpg",
    "2018_Suzuki_Swift_SZ5_Boosterjet_SHVS_1.0_Rear.jpg",
  ),
};

const makeAfghan = ({
  id,
  brand,
  model,
  year,
  price,
  mileage,
  fuel,
  transmission,
  engine,
  color,
  bodyType,
  photo,
  steering = "Left-hand drive",
  status = "Available",
}) => ({
  id,
  brand,
  model,
  year,
  price,
  currency: "USD",
  priceIsDemo: true,
  mileage,
  fuel,
  transmission,
  engine,
  color,
  bodyType,
  condition: "Used",
  location: "Kabul",
  steering,
  drive: ["SUV", "Pickup"].includes(bodyType) ? "Four-wheel drive" : "Front wheel drive",
  status,
  image: photo.url,
  images: [photo.url],
  imageSource: photo.source,
  imageCredit: photo.file,
  description: `Demonstration ${year} ${brand} ${model} listing for Kabul. Price and vehicle details are sample showroom data and are not a live offer. Confirm the trim, steering conversion, documents, and inspection before purchase.`,
  descriptionFa: `آگهی نمایشی ${brand} ${model} مدل ${year} در کابل. قیمت و مشخصات نمونه هستند و قیمت زنده بازار نیستند. پیش از خرید، تیپ، وضعیت فرمان، اسناد و بازرسی خودرو را بررسی کنید.`,
  features: ["Air conditioning", "Reverse camera", "Bluetooth connectivity", "Parking sensors"],
  doors: bodyType === "Sedan" || bodyType === "Pickup" ? 4 : 5,
});

// Additional Kabul listings. Prices are illustrative USD amounts, not verified offers.
const afghanVehicles = [
  makeAfghan({ id: "afg-corolla-2015", brand: "Toyota", model: "Corolla 1.8 GLi", year: 2015, price: 7800, mileage: 88000, fuel: "Petrol", transmission: "Automatic", engine: "1.8L", color: "Silver", bodyType: "Sedan", photo: modelImages.corolla }),
  makeAfghan({ id: "afg-prius-2017", brand: "Toyota", model: "Prius S Hybrid", year: 2017, price: 9800, mileage: 78000, fuel: "Hybrid", transmission: "Automatic", engine: "1.8L", color: "Pearl White", bodyType: "Hatchback", photo: modelImages.prius, steering: "Right-hand drive" }),
  makeAfghan({ id: "afg-camry-2015", brand: "Toyota", model: "Camry 2.5 SE", year: 2015, price: 9500, mileage: 95000, fuel: "Petrol", transmission: "Automatic", engine: "2.5L", color: "White", bodyType: "Sedan", photo: modelImages.camry }),
  makeAfghan({ id: "afg-land-cruiser-2015", brand: "Toyota", model: "Land Cruiser 200 VX", year: 2015, price: 42000, mileage: 88000, fuel: "Diesel", transmission: "Automatic", engine: "4.5L V8", color: "Black", bodyType: "SUV", photo: modelImages.landCruiser }),
  makeAfghan({ id: "afg-hilux-2018", brand: "Toyota", model: "Hilux 2.4 GD-6 Double Cab", year: 2018, price: 27500, mileage: 75000, fuel: "Diesel", transmission: "Manual", engine: "2.4L", color: "Blue", bodyType: "Pickup", photo: modelImages.hilux }),
  makeAfghan({ id: "afg-rav4-2017", brand: "Toyota", model: "RAV4 2.5 AWD", year: 2017, price: 18500, mileage: 68000, fuel: "Petrol", transmission: "Automatic", engine: "2.5L", color: "White", bodyType: "SUV", photo: modelImages.rav4 }),
  makeAfghan({ id: "afg-prado-2017", brand: "Toyota", model: "Land Cruiser Prado TX-L", year: 2017, price: 30500, mileage: 70000, fuel: "Diesel", transmission: "Automatic", engine: "2.8L", color: "White Pearl", bodyType: "SUV", photo: modelImages.prado }),
  makeAfghan({ id: "afg-aqua-2016", brand: "Toyota", model: "Aqua S Hybrid", year: 2016, price: 6500, mileage: 79000, fuel: "Hybrid", transmission: "Automatic", engine: "1.5L", color: "White", bodyType: "Hatchback", photo: modelImages.aqua, steering: "Right-hand drive", status: "Reserved" }),
  makeAfghan({ id: "afg-vitz-2013", brand: "Toyota", model: "Vitz 1.3 F", year: 2013, price: 4900, mileage: 92000, fuel: "Petrol", transmission: "Automatic", engine: "1.3L", color: "Silver", bodyType: "Hatchback", photo: modelImages.vitz, steering: "Right-hand drive" }),
  makeAfghan({ id: "afg-yaris-2017", brand: "Toyota", model: "Yaris Ascent", year: 2017, price: 8800, mileage: 60000, fuel: "Petrol", transmission: "Automatic", engine: "1.5L", color: "Red", bodyType: "Hatchback", photo: modelImages.yaris }),
  makeAfghan({ id: "afg-fit-2015", brand: "Honda", model: "Fit 1.5 VTi-L", year: 2015, price: 7500, mileage: 77000, fuel: "Petrol", transmission: "Automatic", engine: "1.5L", color: "White", bodyType: "Hatchback", photo: modelImages.fit, steering: "Right-hand drive" }),
  makeAfghan({ id: "afg-civic-2018", brand: "Honda", model: "Civic 1.5 Turbo", year: 2018, price: 14500, mileage: 61000, fuel: "Petrol", transmission: "Automatic", engine: "1.5L Turbo", color: "Silver", bodyType: "Sedan", photo: modelImages.civic }),
  makeAfghan({ id: "afg-crv-2018", brand: "Honda", model: "CR-V EX", year: 2018, price: 17500, mileage: 75000, fuel: "Petrol", transmission: "Automatic", engine: "1.5L Turbo", color: "White", bodyType: "SUV", photo: modelImages.crv }),
  makeAfghan({ id: "afg-sunny-2016", brand: "Nissan", model: "Sunny 1.5 SV", year: 2016, price: 6200, mileage: 83000, fuel: "Petrol", transmission: "Automatic", engine: "1.5L", color: "White", bodyType: "Sedan", photo: modelImages.sunny }),
  makeAfghan({ id: "afg-xtrail-2017", brand: "Nissan", model: "X-Trail 2.5 AWD", year: 2017, price: 14000, mileage: 90000, fuel: "Petrol", transmission: "Automatic", engine: "2.5L", color: "Silver", bodyType: "SUV", photo: modelImages.xtrail }),
  makeAfghan({ id: "afg-note-2017", brand: "Nissan", model: "Note X DIG-S", year: 2017, price: 7100, mileage: 64000, fuel: "Petrol", transmission: "Automatic", engine: "1.2L", color: "Blue", bodyType: "Hatchback", photo: modelImages.note, steering: "Right-hand drive" }),
  makeAfghan({ id: "afg-elantra-2017", brand: "Hyundai", model: "Elantra 2.0 GLS", year: 2017, price: 9400, mileage: 72000, fuel: "Petrol", transmission: "Automatic", engine: "2.0L", color: "Silver", bodyType: "Sedan", photo: modelImages.elantra }),
  makeAfghan({ id: "afg-sonata-2018", brand: "Hyundai", model: "Sonata 2.4 GLS", year: 2018, price: 14000, mileage: 69000, fuel: "Petrol", transmission: "Automatic", engine: "2.4L", color: "White", bodyType: "Sedan", photo: modelImages.sonata }),
  makeAfghan({ id: "afg-sportage-2018", brand: "Kia", model: "Sportage 2.4 EX", year: 2018, price: 17000, mileage: 72000, fuel: "Petrol", transmission: "Automatic", engine: "2.4L", color: "Dark Grey", bodyType: "SUV", photo: modelImages.sportage }),
  makeAfghan({ id: "afg-lexus-rx-2017", brand: "Lexus", model: "RX 350 F Sport", year: 2017, price: 29000, mileage: 74000, fuel: "Petrol", transmission: "Automatic", engine: "3.5L V6", color: "Silver", bodyType: "SUV", photo: modelImages.lexusRx }),
  makeAfghan({ id: "afg-pajero-2015", brand: "Mitsubishi", model: "Pajero 3.2 GLS", year: 2015, price: 19800, mileage: 94000, fuel: "Diesel", transmission: "Automatic", engine: "3.2L", color: "Silver", bodyType: "SUV", photo: modelImages.pajero }),
  makeAfghan({ id: "afg-swift-2018", brand: "Suzuki", model: "Swift 1.2 GLX", year: 2018, price: 8400, mileage: 49000, fuel: "Petrol", transmission: "Automatic", engine: "1.2L", color: "Red", bodyType: "Hatchback", photo: modelImages.swift }),
];

export const initialVehicles = [...existingVehicles, ...afghanVehicles];

