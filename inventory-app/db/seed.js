const { pool } = require("./pool");

const categories = [
  {
    name: "Electric Guitars",
    description: "Solid-body, semi-hollow, and hollow electric guitars for every genre and playing style.",
    image_url: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&q=80",
  },
  {
    name: "Acoustic Guitars",
    description: "Dreadnoughts, parlors, and jumbos built for unplugged performance and recording.",
    image_url: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=600&q=80",
  },
  {
    name: "Bass Guitars",
    description: "4, 5, and 6-string basses covering everything from jazz to metal.",
    image_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    name: "Drums & Percussion",
    description: "Acoustic kits, electronic pads, and hand percussion instruments.",
    image_url: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=600&q=80",
  },
  {
    name: "Synthesizers",
    description: "Analog, digital, and modular synthesizers for studio and stage.",
    image_url: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=80",
  },
  {
    name: "Amplifiers",
    description: "Guitar and bass amplifiers from boutique to stadium-ready.",
    image_url: "https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=600&q=80",
  },
];

const items = [
  // Electric Guitars (category_id: 1)
  {
    name: "Fender American Professional II Stratocaster",
    description: "The gold standard electric guitar. Alder body, Deep C neck profile, V-Mod II single-coil pickups. Ships in Mystic Seafoam.",
    price: 1649.99, stock: 4, brand: "Fender", sku: "FEND-AP2-STRAT",
    image_url: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&q=80",
    category: "Electric Guitars",
  },
  {
    name: "Gibson Les Paul Standard '50s",
    description: "Mahogany body with maple top, Burstbucker 1 & 2 pickups, and a rounded '50s neck that players love.",
    price: 2799.00, stock: 2, brand: "Gibson", sku: "GIBS-LP50-STD",
    image_url: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&q=80",
    category: "Electric Guitars",
  },
  {
    name: "PRS SE Custom 24",
    description: "Versatile SE model with a flame maple veneer top, PRS-designed 85/15 'S' pickups, and a wide-thin neck.",
    price: 849.00, stock: 7, brand: "PRS", sku: "PRS-SE-C24",
    image_url: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=600&q=80",
    category: "Electric Guitars",
  },
  // Acoustic Guitars (category_id: 2)
  {
    name: "Martin D-28 Reimagined",
    description: "The benchmark dreadnought. Solid Sitka spruce top, East Indian rosewood back and sides. Forward-shifted scalloped X-brace.",
    price: 3299.00, stock: 3, brand: "Martin", sku: "MART-D28-REIM",
    image_url: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=600&q=80",
    category: "Acoustic Guitars",
  },
  {
    name: "Taylor 214ce Grand Auditorium",
    description: "Sitka spruce top, layered rosewood back and sides, ES2 electronics. Perfect for singer-songwriters.",
    price: 1199.00, stock: 5, brand: "Taylor", sku: "TAYL-214CE-GA",
    image_url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&q=80",
    category: "Acoustic Guitars",
  },
  // Bass Guitars (category_id: 3)
  {
    name: "Fender American Professional II Precision Bass",
    description: "Alder body, maple neck, V-Mod II Split single-coil pickup. The definitive P-Bass for modern players.",
    price: 1749.99, stock: 3, brand: "Fender", sku: "FEND-AP2-PBAS",
    image_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    category: "Bass Guitars",
  },
  {
    name: "Music Man StingRay Special 4",
    description: "Roasted maple neck, premium ash body, and a newly designed ceramic/alnico StingRay pickup with active EQ.",
    price: 2299.00, stock: 2, brand: "Music Man", sku: "MMAN-SR-SP4",
    image_url: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=600&q=80",
    category: "Bass Guitars",
  },
  // Drums (category_id: 4)
  {
    name: "Pearl Export EXX 5-Piece Kit",
    description: "Poplar/Asian mahogany shells, ISS tom mounts, and OptiLoc bass drum positioning. Includes hardware, no cymbals.",
    price: 899.00, stock: 6, brand: "Pearl", sku: "PEARL-EXX-5PC",
    image_url: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=600&q=80",
    category: "Drums & Percussion",
  },
  {
    name: "Roland TD-17KVX Electronic Kit",
    description: "Flagship mesh-head electronic kit with 15\" ride cymbal, TD-17 module, and Bluetooth audio streaming.",
    price: 1999.00, stock: 2, brand: "Roland", sku: "ROLA-TD17KVX",
    image_url: "https://images.unsplash.com/photo-1595069906974-f8ae7ffc3e1a?w=600&q=80",
    category: "Drums & Percussion",
  },
  // Synths (category_id: 5)
  {
    name: "Moog Subsequent 37",
    description: "Duophonic analog synthesizer with 37 semi-weighted keys, two oscillators, and the legendary Moog ladder filter.",
    price: 1799.00, stock: 3, brand: "Moog", sku: "MOOG-SUB37",
    image_url: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=80",
    category: "Synthesizers",
  },
  {
    name: "Arturia MiniFreak",
    description: "Digital-analog hybrid synth, 6-voice polyphonic, 2 digital oscillators, analog filter. Highly portable.",
    price: 699.00, stock: 8, brand: "Arturia", sku: "ARTU-MFREAK",
    image_url: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=600&q=80",
    category: "Synthesizers",
  },
  // Amplifiers (category_id: 6)
  {
    name: "Fender Blues Junior IV",
    description: "15-watt all-tube combo, 12\" Celestion A-Type speaker, FAT switch, spring reverb. A classic workhorse.",
    price: 799.99, stock: 5, brand: "Fender", sku: "FEND-BLJR4",
    image_url: "https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=600&q=80",
    category: "Amplifiers",
  },
  {
    name: "Marshall Origin 50C Combo",
    description: "50-watt EL34-powered combo with a 12\" Celestion V-Type speaker. Pure vintage British crunch.",
    price: 1099.00, stock: 4, brand: "Marshall", sku: "MARS-ORI50C",
    image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    category: "Amplifiers",
  },
];

async function seed() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Clear existing data
    await client.query("DELETE FROM items");
    await client.query("DELETE FROM categories");
    await client.query("ALTER SEQUENCE categories_id_seq RESTART WITH 1");
    await client.query("ALTER SEQUENCE items_id_seq RESTART WITH 1");

    // Insert categories
    const categoryMap = {};
    for (const cat of categories) {
      const res = await client.query(
        "INSERT INTO categories (name, description, image_url) VALUES ($1, $2, $3) RETURNING id",
        [cat.name, cat.description, cat.image_url]
      );
      categoryMap[cat.name] = res.rows[0].id;
    }

    // Insert items
    for (const item of items) {
      await client.query(
        `INSERT INTO items (name, description, price, stock, brand, sku, image_url, category_id)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [item.name, item.description, item.price, item.stock, item.brand, item.sku, item.image_url, categoryMap[item.category]]
      );
    }

    await client.query("COMMIT");
    console.log(`✅ Seeded ${categories.length} categories and ${items.length} items`);
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("❌ Seed error:", err);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
