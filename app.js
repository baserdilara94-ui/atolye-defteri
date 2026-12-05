function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
{
  const {
    useState,
    useEffect,
    useMemo,
    useRef
  } = React;
  const LR = window.LucideReact || {};
  const Ic = ({
    n,
    s = 20,
    ...p
  }) => {
    const C = LR[n];
    return C ? React.createElement(C, _extends({
      size: s,
      strokeWidth: 2.1,
      "aria-hidden": "true"
    }, p)) : null;
  };
  const nf2 = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const tl = x => nf2.format(Math.round((+x || 0) * 100) / 100) + ' ₺';
  const num = (x, d = 2) => new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: d
  }).format(+x || 0);
  const numF = (x, d) => new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: d,
    maximumFractionDigits: d
  }).format(+x || 0);
  const pfi = v => {
    const s = String(v ?? '').trim();
    const n = parseFloat(s.includes(',') ? s.replace(/\./g, '').replace(',', '.') : s);
    return isFinite(n) ? n : 0;
  };
  const pad = n => String(n).padStart(2, '0');
  const fDate = d => {
    d = new Date(d);
    return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
  };
  const fTime = d => {
    d = new Date(d);
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };
  const fDT = d => `${fDate(d)} - ${fTime(d)}`;
  const dKey = d => {
    d = new Date(d);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };
  const GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  const UNITS = {
    m2: ['m²', 'Metrekare (en × boy)'],
    m: ['m', 'Metre / metretül'],
    m3: ['m³', 'Metreküp (en × boy × kalınlık)'],
    kg: ['kg', 'Kilogram'],
    adet: ['adet', 'Adet'],
    lt: ['lt', 'Litre'],
    paket: ['paket', 'Paket / kutu'],
    saat: ['saat', 'Saat (işçilik)']
  };
  const unitOf = m => (UNITS[m.unit] || [m.unit || ''])[0];
  const tracks = m => m.track !== false;
  const qtyTxt = (m, q) => m.unit === 'm' && m.barLen ? `${num(q)} m (${num(q / m.barLen, 1)} boy)` : `${num(q)} ${unitOf(m)}`;
  const catName = (db, id) => db.categories.find(c => c.id === id)?.name || 'Diğer';
  const waPhone = p => {
    let d = String(p || '').replace(/\D/g, '');
    if (d.startsWith('0')) d = d.slice(1);
    if (d.length === 10) d = '90' + d;
    return d;
  };
  const waLink = (p, t) => `https://wa.me/${waPhone(p)}?text=${encodeURIComponent(t)}`;
  const initials = n => String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toLocaleUpperCase('tr');
  const CAM_ITEMS = [[0, '4mm Düz Cam', 'm2', 380, 64, 20, 120], [0, '6mm Düz Cam', 'm2', 520, 38, 15, 80], [0, '4mm Temperli Cam', 'm2', 650, 30, 10, 60], [0, '6mm Temperli Cam', 'm2', 820, 24, 10, 50], [0, '8mm Temperli Cam', 'm2', 1050, 18, 8, 40], [0, '4+12+4 Isıcam', 'm2', 980, 26, 10, 50], [0, '4+4 Lamine Cam', 'm2', 1150, 14, 6, 30], [0, '4mm Buzlu/Kumlu Cam', 'm2', 490, 22, 8, 40], [0, '4mm Reflekte Füme/Bronz Cam', 'm2', 610, 16, 8, 40], [1, '4mm Flotal Gümüş Ayna', 'm2', 550, 8, 15, 60], [1, '6mm Flotal Ayna', 'm2', 720, 20, 8, 40], [1, '4mm Füme Ayna', 'm2', 690, 15, 6, 30], [1, '4mm Bronz Ayna', 'm2', 710, 12, 6, 30], [1, '4mm Antik Eskitme Ayna', 'm2', 1100, 9, 4, 20], [1, '4mm Baklava Dilimli/Bizoteli Ayna', 'm2', 1350, 7, 3, 15], ...[['60x40 Kutu Profil', .95, 145, 152, 96, 36, 180], ['40x40 Kutu Profil', .78, 120, 153, 18, 36, 150], ['C60 Sürme Rayı', 1.35, 215, 159, 54, 24, 120], ['Aldoks Kasa Profili', 1.2, 195, 162, 60, 24, 120], ['Ø50 Küpeşte Borusu', 1.1, 175, 159, 42, 18, 90], ['Cam Balkon Baza Profili', 1.45, 230, 158, 48, 24, 120], ['20x20 Köşebent', .32, 52, 162, 120, 30, 180]].map(r => [2, r[0], 'm', r[2], r[4], r[5], r[6], {
    kgm: r[1],
    priceKg: r[3],
    barLen: 6
  }])];
  const TPL = [{
    id: 'cam',
    name: 'Cam, Ayna & Alüminyum',
    icon: 'Square',
    cats: [['cam', 'Camlar'], ['ayna', 'Aynalar'], ['alu', 'Alüminyum']],
    items: CAM_ITEMS
  }, {
    id: 'mobilya',
    name: 'Mobilya & Marangoz',
    icon: 'Armchair',
    cats: [['k1', 'Levhalar'], ['k2', 'Kenar Bandı'], ['k3', 'Hırdavat'], ['k4', 'İşçilik']],
    items: [[0, '18mm Suntalam Beyaz', 'm2', 420, 60, 20, 120], [0, '18mm MDF Lam', 'm2', 610, 40, 15, 90], [0, '8mm MDF Lam', 'm2', 380, 30, 10, 60], [0, '4mm Duralit Arkalık', 'm2', 140, 50, 15, 100], [1, '0,8mm PVC Bant 22mm', 'm', 6, 300, 100, 1000], [1, '2mm PVC Bant 22mm', 'm', 14, 150, 60, 500], [2, 'Frenli Menteşe', 'adet', 45, 120, 40, 300], [2, 'Teleskopik Ray 45cm (takım)', 'adet', 180, 30, 10, 80], [2, 'Kulp 128mm', 'adet', 35, 80, 20, 200], [2, 'Montaj Vidası 4x40 (kutu)', 'paket', 160, 12, 4, 30], [3, 'Montaj İşçiliği', 'saat', 450, null]]
  }, {
    id: 'elektrik',
    name: 'Elektrik',
    icon: 'Zap',
    cats: [['k1', 'Kablolar'], ['k2', 'Malzemeler'], ['k3', 'Boru & Kanal'], ['k4', 'İşçilik']],
    items: [[0, 'NYA 2,5 mm² Kablo', 'm', 18, 500, 100, 1500], [0, 'NYM 3x2,5 Kablo', 'm', 52, 200, 50, 600], [0, 'TTR 3x1,5 Kablo', 'm', 38, 150, 50, 500], [1, 'Topraklı Priz', 'adet', 85, 60, 20, 150], [1, 'Anahtar (Komütatör)', 'adet', 75, 50, 15, 120], [1, 'Otomatik Sigorta 16A', 'adet', 120, 40, 10, 100], [1, 'Kaçak Akım Rölesi 40A', 'adet', 650, 8, 3, 20], [1, 'LED Panel 60x60', 'adet', 520, 12, 4, 30], [2, 'Spiral Boru 16mm', 'm', 9, 300, 100, 800], [2, 'Kablo Kanalı 40x16', 'm', 28, 80, 30, 200, {
      barLen: 2
    }], [3, 'Elektrik İşçiliği', 'saat', 600, null]]
  }, {
    id: 'tesisat',
    name: 'Su & Doğalgaz Tesisatı',
    icon: 'Droplet',
    cats: [['k1', 'Borular'], ['k2', 'Ek Parçalar'], ['k3', 'Vitrifiye & Armatür'], ['k4', 'İşçilik']],
    items: [[0, 'PPR Boru 20mm', 'm', 32, 200, 60, 400, {
      barLen: 4
    }], [0, 'PPR Boru 25mm', 'm', 48, 120, 40, 300, {
      barLen: 4
    }], [0, 'PVC Atık Su Borusu 100mm', 'm', 95, 60, 20, 120, {
      barLen: 3
    }], [1, 'PPR Dirsek 20mm', 'adet', 8, 200, 50, 500], [1, 'PPR Te 20mm', 'adet', 10, 150, 50, 400], [1, 'Küresel Vana 1/2"', 'adet', 140, 30, 10, 60], [2, 'Lavabo Bataryası', 'adet', 1250, 6, 2, 15], [2, 'Gömme Rezervuar Takımı', 'adet', 4800, 3, 1, 8], [3, 'Tesisat İşçiliği', 'saat', 650, null]]
  }, {
    id: 'boya',
    name: 'Boya & Yalıtım',
    icon: 'PaintRoller',
    cats: [['k1', 'Boyalar'], ['k2', 'Yalıtım'], ['k3', 'Sarf Malzeme'], ['k4', 'Uygulama']],
    items: [[0, 'İç Cephe Silikonlu Boya', 'lt', 160, 120, 40, 300], [0, 'Dış Cephe Boyası', 'lt', 210, 80, 30, 200], [0, 'Astar', 'lt', 95, 60, 20, 150], [1, '5 cm EPS Mantolama Levhası', 'm2', 145, 200, 60, 500], [1, 'Taşyünü Levha 5 cm', 'm2', 230, 80, 30, 200], [2, 'Boya Rulosu 25cm', 'adet', 120, 20, 6, 50], [2, 'Maskeleme Bandı', 'paket', 45, 30, 10, 80], [3, 'İç Cephe Boya Uygulaması', 'm2', 120, null], [3, 'Mantolama Uygulaması', 'm2', 450, null]]
  }, {
    id: 'demir',
    name: 'Demir & Metal Doğrama',
    icon: 'Hammer',
    cats: [['k1', 'Profiller'], ['k2', 'Sac & Lama'], ['k3', 'Sarf Malzeme'], ['k4', 'İşçilik']],
    items: [[0, '40x40x2 Kutu Profil', 'm', 165, 72, 24, 180, {
      kgm: 2.29,
      priceKg: 72,
      barLen: 6
    }], [0, '30x30x2 Kutu Profil', 'm', 120, 60, 24, 150, {
      kgm: 1.67,
      priceKg: 72,
      barLen: 6
    }], [0, 'NPU 80', 'm', 340, 36, 12, 90, {
      kgm: 8.64,
      priceKg: 39,
      barLen: 6
    }], [1, '40x5 Lama', 'm', 70, 48, 18, 120, {
      kgm: 1.57,
      priceKg: 45,
      barLen: 6
    }], [1, '2mm DKP Sac', 'm2', 1100, 20, 6, 40], [2, 'Kaynak Elektrodu 2,5mm', 'paket', 420, 10, 3, 25], [2, 'Kesme Taşı 115mm', 'adet', 25, 60, 20, 150], [3, 'Kaynak İşçiliği', 'saat', 700, null]]
  }, {
    id: 'oto',
    name: 'Oto Servis',
    icon: 'Car',
    cats: [['k1', 'Yedek Parça'], ['k2', 'Yağ & Sıvılar'], ['k3', 'İşçilik']],
    items: [[0, 'Yağ Filtresi', 'adet', 250, 20, 6, 40], [0, 'Hava Filtresi', 'adet', 300, 15, 5, 30], [0, 'Fren Balatası (takım)', 'adet', 1400, 8, 3, 16], [0, 'Silecek Süpürgesi', 'adet', 350, 12, 4, 24], [1, '5W-30 Motor Yağı', 'lt', 420, 60, 20, 120], [1, 'Antifriz', 'lt', 140, 40, 10, 80], [2, 'Mekanik İşçilik', 'saat', 900, null]]
  }, {
    id: 'genel',
    name: 'Diğer / Boş başla',
    icon: 'Store',
    cats: [['k1', 'Malzemeler'], ['k2', 'Hizmetler']],
    items: []
  }];
  const mkItem = ([ci, name, unit, price, stock, cr, max, ex], cats, id) => ({
    id,
    catId: cats[ci].id,
    name,
    unit,
    price,
    track: stock != null,
    stock: stock ?? 0,
    critical: cr ?? 0,
    max: max ?? 1,
    ...(stock != null ? {
      cost: Math.round(price * .62 * 100) / 100
    } : {}),
    ...(ex || {})
  });
  const buildCatalog = tpl => {
    const categories = tpl.cats.map(([id, name]) => ({
      id,
      name
    }));
    return {
      categories,
      materials: tpl.items.map((r, i) => mkItem(r, categories, 'm' + (i + 1)))
    };
  };
  const DEMO_USERS = [{
    id: 'u1',
    name: 'Mehmet Usta'
  }, {
    id: 'u2',
    name: 'Hasan Kalfa'
  }, {
    id: 'u3',
    name: 'Emre (Çırak)'
  }];
  const emptyDb = () => ({
    settings: {
      shop: '',
      phone: '',
      supplier: '',
      pin: '1234',
      workerLabel: 'Usta',
      sector: '',
      setupDone: false,
      vadeGun: 30,
      lastBackup: null
    },
    users: [],
    categories: [],
    materials: [],
    customers: [],
    transactions: [],
    jobs: [],
    stockLogs: [],
    orders: [],
    quotes: [],
    suppliers: [],
    supplierTx: [],
    expenses: []
  });
  function demo() {
    const now = new Date();
    const at = (off, h, m = 0) => {
      const d = new Date(now);
      d.setDate(d.getDate() + off);
      d.setHours(h, m, 0, 0);
      return d.toISOString();
    };
    const md = (day, h) => new Date(now.getFullYear(), now.getMonth(), Math.min(day, Math.max(1, now.getDate() - 1)), h, 15).toISOString();
    const {
      categories,
      materials
    } = buildCatalog(TPL[0]);
    const customers = [{
      id: 'c1',
      name: 'Ahmet Yılmaz',
      phone: '0532 555 12 34'
    }, {
      id: 'c2',
      name: 'Kaya Yapı - Mehmet Kaya',
      phone: '0544 555 78 90'
    }, {
      id: 'c3',
      name: 'Ayşe Demir',
      phone: '0505 555 33 21'
    }, {
      id: 'c4',
      name: 'Hüseyin Usta (Alüminyum)',
      phone: '0533 555 64 10'
    }];
    const T = (cid, type, amount, desc, date, by = 'isveren', jobId = null) => ({
      id: uid(),
      cid,
      type,
      amount,
      desc,
      date,
      by,
      jobId
    });
    const transactions = [T('c2', 'borc', 12450, 'Cam balkon 4 kanat, 4+4 lamine + baza profili montaj dahil', at(-24, 11, 20)), T('c3', 'borc', 2145, '1 adet 600x900mm 4mm Bizoteli Ayna, rodajlı (%10 fire dahil 0,5940 m²) + askı', at(-15, 16, 5), 'u2'), T('c4', 'borc', 4200, 'C60 Sürme Rayı 18 m + 40x40 Kutu Profil 6 m', at(-9, 14, 0), 'u1'), T('c3', 'odeme', 2145, 'Nakit ödeme alındı', at(-8, 10, 15)), T('c1', 'borc', 3960, '2 adet 1200x800mm 4mm Düz Cam (%10 fire dahil 2,1120 m²) + pencere montajı', at(-6, 13, 30), 'u1'), T('c1', 'odeme', 2000, 'Nakit ödeme alındı', at(-2, 17, 10)), T('c4', 'borc', 1210.08, '4 adet 400x700mm 4mm Füme Ayna (%10 fire dahil 1,2320 m²) + rodaj 360,00 ₺', at(0, 11, 25), 'u2', 'j4'), T('c2', 'borc', 3409.56, '2 adet 900x2100mm 6mm Temperli Cam (%10 fire dahil 4,1580 m²)', at(0, 12, 45), 'u1', 'j5'), T('c2', 'odeme', 5000, 'Havale/EFT ile ödeme alındı', at(0, 9, 40)), T('c1', 'odeme', 1500, 'Nakit ödeme alındı', at(0, 13, 10))];
    const J = (id, customer, phone, note, due, urgent, assignedTo, createdAt, createdBy, doneAt = null, doneBy = null) => ({
      id,
      customer,
      phone,
      note,
      due,
      urgent,
      assignedTo,
      createdAt,
      createdBy,
      done: !!doneAt,
      doneAt,
      doneBy
    });
    const jobs = [J('j1', 'Ahmet Yılmaz', '0532 555 12 34', '2 adet 800x1900mm 8mm Temperli Duşakabin Camı, montaj dahil', at(0, 15, 0), true, 'u1', at(-1, 10, 0), 'isveren'), J('j2', 'Ayşe Demir', '0505 555 33 21', 'Banyo aynası 600x900mm 4mm Bizoteli, rodajlı, 2 askılı', at(0, 17, 30), false, 'u2', at(-1, 16, 30), 'u2'), J('j3', 'Kaya Yapı - Mehmet Kaya', '0544 555 78 90', 'Cam balkon 4 kanat yerinde ölçü + Baza profili kesimi', at(1, 10, 0), false, 'u1', at(0, 9, 10), 'isveren'), J('j4', 'Hüseyin Usta (Alüminyum)', '0533 555 64 10', 'Mutfak dolabı kapağı 4 adet 400x700mm 4mm Füme Ayna, rodajlı', at(0, 11, 0), false, 'u2', at(-2, 14, 0), 'isveren', at(0, 11, 20), 'u2'), J('j5', 'Kaya Yapı - Mehmet Kaya', '0544 555 78 90', 'Ofis bölmesi 2 adet 900x2100mm 6mm Temperli Cam', at(0, 12, 0), true, 'u1', at(-1, 9, 30), 'isveren', at(0, 12, 40), 'u1'), J('j6', 'Ayşe Demir', '0505 555 33 21', 'Vitrin camı değişimi 4mm Düz Cam', at(-1, 16, 0), false, 'u3', at(-3, 11, 0), 'u3', at(-1, 15, 40), 'u3')];
    const L = (mid, type, qty, note, date, by = 'isveren', jobId = null) => ({
      id: uid(),
      mid,
      type,
      qty,
      note,
      date,
      by,
      jobId
    });
    const stockLogs = [L('m5', 'giris', 24, 'Toptancıdan alındı', md(1, 9)), L('m10', 'giris', 20, 'Toptancıdan alındı', md(2, 11)), L('m10', 'cikis', 12, 'Otel lobisi ayna kaplama', md(3, 15), 'u1'), L('m2', 'fire', 1.2, 'Kesimde kırıldı', md(4, 10), 'u3'), L('m17', 'cikis', 24, 'Hüseyin Usta - kapı kasası', md(4, 14), 'u1'), L('m18', 'cikis', 18, 'Hüseyin Usta - sürme rayı', md(5, 16), 'u2'), L('m1', 'cikis', 2.11, 'Ayşe Demir - vitrin camı', at(-1, 15, 30), 'u3', 'j6'), L('m1', 'giris', 40, 'Sipariş S-001 geldi', at(0, 10, 5), 'u3'), L('m16', 'giris', 60, 'Sipariş S-001 geldi', at(0, 10, 5), 'u3'), L('m12', 'cikis', 1.232, 'Hüseyin Usta - mutfak dolabı', at(0, 11, 25), 'u2', 'j4'), L('m4', 'cikis', 4.158, 'Kaya Yapı - ofis bölmesi', at(0, 12, 45), 'u1', 'j5'), L('m2', 'fire', 0.6, 'Taşıma sırasında çatladı', at(0, 14, 20), 'u3')];
    const orders = [{
      id: 'o1',
      no: 1,
      items: [{
        mid: 'm1',
        qty: 40
      }, {
        mid: 'm16',
        qty: 60
      }],
      status: 'geldi',
      createdAt: at(-3, 17, 0),
      createdBy: 'isveren',
      arrivedAt: at(0, 10, 5),
      arrivedBy: 'u3'
    }, {
      id: 'o2',
      no: 2,
      items: [{
        mid: 'm10',
        qty: 50
      }, {
        mid: 'm17',
        qty: 120
      }],
      status: 'bekliyor',
      createdAt: at(-1, 18, 0),
      createdBy: 'u1'
    }];
    transactions[6].cost = Math.round(1.232 * materials[11].cost * 100) / 100;
    transactions[7].cost = Math.round(4.158 * materials[3].cost * 100) / 100;
    const suppliers = [{
      id: 't1',
      name: 'Cam Depo (toptancı)',
      phone: '0532 555 00 99'
    }, {
      id: 't2',
      name: 'Alüminyum Profil A.Ş.',
      phone: '0212 555 40 40'
    }];
    const S = (sid, type, amount, desc, date, by = 'isveren') => ({
      id: uid(),
      sid,
      type,
      amount,
      desc,
      date,
      by
    });
    const supplierTx = [S('t1', 'alis', 24600, 'Ay başı cam alımı', at(-20, 10, 0)), S('t1', 'odeme', 15000, 'Havale/EFT ödeme', at(-10, 11, 0)), S('t2', 'alis', 9800, 'Profil alımı', at(-8, 15, 0)), S('t2', 'odeme', 5000, 'Nakit ödeme', at(-1, 17, 0)), S('t1', 'alis', 18400, 'Sipariş S-001 faturası', at(0, 10, 5), 'u3')];
    const E = (cat, amount, note, date, uid2 = null) => ({
      id: uid(),
      cat,
      amount,
      note,
      uid: uid2,
      date,
      by: 'isveren'
    });
    const expenses = [E('Kira', 15000, 'Dükkan kirası', md(1, 10)), E('Elektrik / Su', 2350, '', at(-2, 11, 0)), E('Yevmiye / Maaş', 3000, 'Haftalık yevmiye', at(-1, 18, 0)), E('Yakıt', 800, 'Montaj aracı', at(0, 9, 0)), E('Avans', 1500, '', at(0, 12, 0), 'u2')];
    const quotes = [{
      id: 'q1',
      no: 1,
      status: 'gonderildi',
      customer: 'Selin Aksoy',
      phone: '0536 555 41 22',
      discount: 250,
      createdAt: at(-3, 14, 0),
      sentAt: at(-3, 14, 5),
      by: 'isveren',
      items: [{
        id: 'qi1',
        mid: 'm5',
        name: '2 adet 900x2000mm 8mm Temperli Cam (%5 fire dahil 3,7800 m²)',
        qty: 3.78,
        unit: 'm²',
        amount: 3969,
        cost: Math.round(3.78 * materials[4].cost * 100) / 100,
        track: true
      }, {
        id: 'qi2',
        free: true,
        name: 'Duşakabin montaj işçiliği',
        amount: 1500,
        cost: 0
      }]
    }];
    return {
      settings: {
        shop: 'Usta Cam & Alüminyum',
        phone: '',
        supplier: '0532 555 00 99',
        pin: '1234',
        workerLabel: 'Usta',
        sector: 'cam',
        setupDone: true
      },
      users: DEMO_USERS.map(u => ({
        ...u
      })),
      categories,
      materials,
      customers,
      transactions,
      jobs,
      stockLogs,
      orders,
      quotes,
      suppliers,
      supplierTx,
      expenses
    };
  }
  const KEY = 'atolye_defteri_v3',
    OLDKEYS = ['atolye_defteri_v2', 'atolye_defteri_v1'];
  const migrate0 = d => {
    if (d.categories) return {
      ...emptyDb(),
      ...d,
      settings: {
        ...emptyDb().settings,
        setupDone: true,
        ...d.settings
      }
    };
    return {
      ...emptyDb(),
      ...d,
      users: d.users || DEMO_USERS.map(u => ({
        ...u
      })),
      orders: d.orders || [],
      settings: {
        ...emptyDb().settings,
        ...d.settings,
        workerLabel: 'Usta',
        sector: 'cam',
        setupDone: true
      },
      categories: TPL[0].cats.map(([id, name]) => ({
        id,
        name
      })),
      materials: (d.materials || []).map(({
        cat,
        ...m
      }) => ({
        ...m,
        catId: cat,
        unit: cat === 'alu' ? 'm' : 'm2',
        track: true,
        ...(cat === 'alu' ? {
          barLen: 6
        } : {})
      }))
    };
  };
  const migrate = d => {
    const x = migrate0(d);
    if (!x.suppliers.length && x.settings.supplier) x.suppliers = [{
      id: 't1',
      name: 'Toptancı',
      phone: x.settings.supplier
    }];
    return x;
  };
  const load = () => {
    try {
      const s = localStorage.getItem(KEY);
      if (s) {
        const d = JSON.parse(s);
        if (d && d.settings) return migrate(d);
      }
      for (const k of OLDKEYS) {
        const o = localStorage.getItem(k);
        if (o) {
          const d = JSON.parse(o);
          if (d && d.materials) return migrate(d);
        }
      }
    } catch (e) {}
    return emptyDb();
  };
  const save = d => {
    try {
      localStorage.setItem(KEY, JSON.stringify(d));
    } catch (e) {}
  };
  const balanceOf = (txs, cid) => txs.filter(t => t.cid === cid).reduce((s, t) => s + (t.type === 'borc' ? t.amount : -t.amount), 0);
  const who = (db, by) => !by ? '—' : by === 'isveren' ? 'İşveren' : db.users.find(u => u.id === by)?.name || 'Eski çalışan';
  const matOf = (db, id) => db.materials.find(m => m.id === id);
  const Card = ({
    children,
    className = ''
  }) => React.createElement("section", {
    className: 'card p-4 ' + className
  }, children);
  const H2 = ({
    children,
    icon,
    right,
    tone = 'bg-tint'
  }) => React.createElement("div", {
    className: "flex items-center justify-between gap-3 mb-3 flex-wrap"
  }, React.createElement("h2", {
    className: "font-bold tracking-tight text-[20px] leading-tight flex items-center gap-2.5"
  }, icon && React.createElement("span", {
    className: 'w-8 h-8 rounded-[9px] text-white grid place-items-center flex-none ' + tone
  }, React.createElement(Ic, {
    n: icon,
    s: 18
  })), children), right);
  const Title = ({
    children,
    sub
  }) => React.createElement("div", {
    className: "pt-2"
  }, React.createElement("h1", {
    className: "font-bold tracking-tight text-[34px] leading-[1.08]"
  }, children), sub && React.createElement("p", {
    className: "text-label2 text-[15px] mt-1"
  }, sub));
  const Seg = ({
    items,
    value,
    onChange
  }) => React.createElement("div", {
    className: "seg",
    role: "tablist"
  }, items.map(([k, l]) => React.createElement("button", {
    key: k,
    type: "button",
    role: "tab",
    "aria-pressed": value === k,
    onClick: () => onChange(k)
  }, l)));
  const Field = ({
    label,
    children,
    className = ''
  }) => React.createElement("label", {
    className: 'block ' + className
  }, React.createElement("span", {
    className: "lbl"
  }, label), children);
  const Empty = ({
    children
  }) => React.createElement("p", {
    className: "text-label2 text-[15px] py-2"
  }, children);
  const Who = ({
    db,
    by
  }) => React.createElement("span", {
    className: "inline-flex items-center gap-1 rounded-full bg-fill px-2.5 py-0.5 text-[13px] font-semibold text-label2 nw"
  }, React.createElement(Ic, {
    n: "User",
    s: 13
  }), who(db, by));
  function Confirm({
    label,
    ask,
    onYes,
    className = '',
    icon,
    aria
  }) {
    const [o, setO] = useState(false);
    if (!o) return React.createElement("button", {
      type: "button",
      "aria-label": aria || label,
      className: className,
      onClick: () => setO(true)
    }, icon && React.createElement(Ic, {
      n: icon
    }), label);
    return React.createElement("span", {
      className: "inline-flex flex-wrap items-center gap-2"
    }, React.createElement("span", {
      className: "font-semibold text-ired"
    }, ask), React.createElement("button", {
      type: "button",
      className: "btn bg-ired text-white",
      onClick: () => {
        setO(false);
        onYes();
      }
    }, "Evet"), React.createElement("button", {
      type: "button",
      className: "btn bg-fill",
      onClick: () => setO(false)
    }, "Vazge\xE7"));
  }
  function DayNav({
    day,
    setDay
  }) {
    const shift = k => {
      const d = new Date(day + 'T12:00');
      d.setDate(d.getDate() + k);
      setDay(dKey(d));
    };
    const isToday = day === dKey(new Date());
    return React.createElement("div", {
      className: "card flex items-center gap-2 p-1.5"
    }, React.createElement("button", {
      type: "button",
      "aria-label": "\xD6nceki g\xFCn",
      className: "w-11 h-11 grid place-items-center rounded-full text-tint hover:bg-fill",
      onClick: () => shift(-1)
    }, React.createElement(Ic, {
      n: "ChevronLeft",
      s: 24
    })), React.createElement("div", {
      className: "flex-1 text-center"
    }, React.createElement("p", {
      className: "font-semibold text-[17px] leading-tight"
    }, isToday ? 'Bugün' : GUN[new Date(day + 'T12:00').getDay()]), React.createElement("p", {
      className: "text-label2 text-[13px] tnum"
    }, fDate(day + 'T12:00'))), React.createElement("button", {
      type: "button",
      "aria-label": "Sonraki g\xFCn",
      disabled: isToday,
      className: "w-11 h-11 grid place-items-center rounded-full text-tint hover:bg-fill disabled:opacity-25",
      onClick: () => shift(1)
    }, React.createElement(Ic, {
      n: "ChevronRight",
      s: 24
    })), !isToday && React.createElement("button", {
      type: "button",
      className: "chip !bg-tint !text-white mr-1",
      onClick: () => setDay(dKey(new Date()))
    }, "Bug\xFCn"));
  }
  const AppIcon = ({
    s = 64
  }) => React.createElement("svg", {
    width: s,
    height: s,
    viewBox: "0 0 256 256",
    "aria-hidden": "true",
    style: {
      borderRadius: s * .2237,
      boxShadow: '0 6px 18px rgba(0,60,180,.25)'
    }
  }, React.createElement("defs", null, React.createElement("linearGradient", {
    id: "aib",
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, React.createElement("stop", {
    offset: "0",
    stopColor: "#4aa3ff"
  }), React.createElement("stop", {
    offset: "1",
    stopColor: "#0048d9"
  })), React.createElement("linearGradient", {
    id: "aig",
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, React.createElement("stop", {
    offset: "0",
    stopColor: "#fff",
    stopOpacity: ".55"
  }), React.createElement("stop", {
    offset: "1",
    stopColor: "#fff",
    stopOpacity: ".12"
  }))), React.createElement("rect", {
    width: "256",
    height: "256",
    fill: "url(#aib)"
  }), React.createElement("rect", {
    x: "62",
    y: "52",
    width: "132",
    height: "152",
    rx: "22",
    fill: "url(#aig)",
    stroke: "#fff",
    strokeWidth: "13"
  }), React.createElement("path", {
    d: "M96 150 L146 92",
    stroke: "#fff",
    strokeWidth: "13",
    strokeLinecap: "round",
    opacity: ".95"
  }), React.createElement("path", {
    d: "M122 166 L160 122",
    stroke: "#fff",
    strokeWidth: "8",
    strokeLinecap: "round",
    opacity: ".7"
  }), React.createElement("circle", {
    cx: "194",
    cy: "196",
    r: "26",
    fill: "#ff9500",
    stroke: "#fff",
    strokeWidth: "8"
  }), React.createElement("path", {
    d: "M183 207 V183 L207 207 Z",
    fill: "#fff",
    strokeLinejoin: "round"
  }));
  function Setup({
    onDone
  }) {
    const [step, setStep] = useState(0);
    const [f, setF] = useState({
      shop: '',
      phone: '',
      sector: '',
      label: 'Usta',
      users: [],
      pin: '',
      supplier: '',
      sample: false
    });
    const [nu, setNu] = useState('');
    const u = (k, v) => setF(s => ({
      ...s,
      [k]: v
    }));
    const tpl = TPL.find(t => t.id === f.sector);
    const steps = ['İşletme', 'Sektör', 'Ekip', 'Güvenlik'];
    const can = [f.shop.trim().length > 1, !!tpl, true, f.pin.length === 4][step];
    const addU = e => {
      e && e.preventDefault();
      const n = nu.trim();
      if (!n) return;
      u('users', [...f.users, n]);
      setNu('');
    };
    const finish = () => {
      let d;
      if (f.sample && f.sector === 'cam') {
        d = demo();
        const names = f.users;
        d.users = d.users.map((x, i) => names[i] ? {
          ...x,
          name: names[i]
        } : x).concat(names.slice(3).map(n => ({
          id: 'u' + uid(),
          name: n
        })));
      } else d = {
        ...emptyDb(),
        ...buildCatalog(tpl),
        users: f.users.map(n => ({
          id: 'u' + uid(),
          name: n
        }))
      };
      d.settings = {
        ...d.settings,
        shop: f.shop.trim(),
        phone: f.phone.trim(),
        supplier: f.supplier.trim(),
        pin: f.pin,
        workerLabel: f.label,
        sector: f.sector,
        setupDone: true
      };
      if (!(f.sample && f.sector === 'cam')) d.suppliers = f.supplier.trim() ? [{
        id: 't1',
        name: 'Toptancı',
        phone: f.supplier.trim()
      }] : [];
      onDone(d);
    };
    const next = () => {
      if (!can) return;
      if (step < 3) setStep(step + 1);else finish();
    };
    return React.createElement("div", {
      className: "min-h-screen gut flex flex-col",
      style: {
        paddingTop: 'max(16px,env(safe-area-inset-top,0px))',
        paddingBottom: 'max(20px,env(safe-area-inset-bottom,0px))'
      }
    }, React.createElement("div", {
      className: "max-w-[560px] w-full mx-auto flex-1 flex flex-col"
    }, React.createElement("div", {
      className: "flex items-center justify-between min-h-[44px]"
    }, step > 0 ? React.createElement("button", {
      type: "button",
      className: "flex items-center gap-0.5 text-tint text-[17px] -ml-2",
      onClick: () => setStep(step - 1)
    }, React.createElement(Ic, {
      n: "ChevronLeft",
      s: 28
    }), "Geri") : React.createElement("span", null), React.createElement("span", {
      className: "text-[13px] text-label2 font-semibold"
    }, "Ad\u0131m ", step + 1, " / 4 \xB7 ", steps[step])), React.createElement("div", {
      className: "flex gap-1.5 mt-2"
    }, steps.map((_, i) => React.createElement("span", {
      key: i,
      className: 'h-1 flex-1 rounded-full ' + (i <= step ? 'bg-tint' : 'bg-[#d8d8dc]')
    }))), step === 0 && React.createElement("div", {
      className: "mt-8"
    }, React.createElement(AppIcon, {
      s: 72
    }), React.createElement("h1", {
      className: "font-bold tracking-tight text-[34px] leading-tight mt-5"
    }, "Ho\u015F geldin"), React.createElement("p", {
      className: "text-label2 text-[17px] mt-1"
    }, "Birka\xE7 ad\u0131mda uygulamay\u0131 kendi i\u015Fletmene g\xF6re ayarlayal\u0131m. Hepsini sonra Ayarlar'dan de\u011Fi\u015Ftirebilirsin."), React.createElement(Card, {
      className: "mt-6 space-y-3"
    }, React.createElement(Field, {
      label: "\u0130\u015Fletme ad\u0131"
    }, React.createElement("input", {
      id: "su-shop",
      className: "field",
      autoFocus: true,
      value: f.shop,
      onChange: e => u('shop', e.target.value),
      placeholder: "\xD6rn: Y\u0131lmaz Mobilya At\xF6lyesi"
    })), React.createElement(Field, {
      label: "\u0130\u015Fletme telefonu (iste\u011Fe ba\u011Fl\u0131)"
    }, React.createElement("input", {
      id: "su-phone",
      className: "field",
      inputMode: "tel",
      value: f.phone,
      onChange: e => u('phone', e.target.value),
      placeholder: "05xx xxx xx xx"
    })))), step === 1 && React.createElement("div", {
      className: "mt-8"
    }, React.createElement("h1", {
      className: "font-bold tracking-tight text-[30px] leading-tight"
    }, "Ne i\u015F yap\u0131yorsun?"), React.createElement("p", {
      className: "text-label2 text-[16px] mt-1"
    }, "Se\xE7ti\u011Fin sekt\xF6re g\xF6re kategoriler ve \xF6rnek \xFCr\xFCnler haz\u0131r gelir. Hepsini d\xFCzenleyebilir, silebilir, yenilerini ekleyebilirsin."), React.createElement("div", {
      className: "card overflow-hidden mt-5"
    }, TPL.map((t, i) => React.createElement("button", {
      key: t.id,
      type: "button",
      className: "w-full text-left flex items-center gap-3 pl-4 bg-white active:bg-fill",
      onClick: () => u('sector', t.id),
      "aria-pressed": f.sector === t.id
    }, React.createElement("span", {
      className: 'w-10 h-10 rounded-[11px] text-white grid place-items-center flex-none ' + ['bg-tint', 'bg-[#a2845e]', 'bg-[#ffcc00]', 'bg-[#32ade6]', 'bg-[#ff2d55]', 'bg-[#636366]', 'bg-[#ff3b30]', 'bg-[#8e8e93]'][i % 8]
    }, React.createElement(Ic, {
      n: t.icon,
      s: 22
    })), React.createElement("span", {
      className: 'flex-1 flex items-center gap-2 py-3 pr-4 ' + (i < TPL.length - 1 ? 'border-b border-sep' : '')
    }, React.createElement("span", {
      className: "flex-1"
    }, React.createElement("span", {
      className: "block font-semibold text-[17px]"
    }, t.name), React.createElement("span", {
      className: "block text-label2 text-[14px]"
    }, t.items.length ? `${t.cats.map(c => c[1]).join(', ')} · ${t.items.length} örnek kalem` : 'Kategorileri ve ürünleri kendin oluştur')), f.sector === t.id && React.createElement(Ic, {
      n: "Check",
      s: 22,
      className: "text-tint"
    }))))), React.createElement("p", {
      className: "text-[13px] text-label2 mt-3 px-1"
    }, "\u015Eablondaki fiyatlar \xF6rnektir; ilk i\u015F olarak kendi fiyatlar\u0131n\u0131 gir.")), step === 2 && React.createElement("div", {
      className: "mt-8"
    }, React.createElement("h1", {
      className: "font-bold tracking-tight text-[30px] leading-tight"
    }, "Ekibin"), React.createElement("p", {
      className: "text-label2 text-[16px] mt-1"
    }, "\xC7al\u0131\u015Fanlar giri\u015Fte adlar\u0131n\u0131 se\xE7er; yapt\u0131klar\u0131 i\u015Fler ve kulland\u0131klar\u0131 malzeme adlar\u0131yla raporlan\u0131r."), React.createElement(Card, {
      className: "mt-5 space-y-4"
    }, React.createElement("div", null, React.createElement("span", {
      className: "lbl"
    }, "\xC7al\u0131\u015Fanlar\u0131na ne diyorsun?"), React.createElement(Seg, {
      items: ['Usta', 'Çalışan', 'Personel', 'Teknisyen'].map(x => [x, x]),
      value: f.label,
      onChange: v => u('label', v)
    })), f.users.length > 0 && React.createElement("ul", {
      className: "divide-y divide-sep"
    }, f.users.map((n, i) => React.createElement("li", {
      key: i,
      className: "py-2 flex items-center gap-3"
    }, React.createElement("span", {
      className: "w-9 h-9 rounded-full bg-gradient-to-b from-[#a8aebb] to-[#80869a] text-white text-[14px] font-semibold grid place-items-center"
    }, initials(n)), React.createElement("span", {
      className: "flex-1 font-medium"
    }, n), React.createElement("button", {
      type: "button",
      "aria-label": n + ' çıkar',
      className: "w-9 h-9 grid place-items-center text-[#c7c7cc] hover:text-ired",
      onClick: () => u('users', f.users.filter((_, j) => j !== i))
    }, React.createElement(Ic, {
      n: "MinusCircle",
      s: 20
    }))))), React.createElement("form", {
      onSubmit: addU,
      className: "flex gap-2"
    }, React.createElement("input", {
      id: "su-user",
      className: "field flex-1",
      placeholder: `${f.label} adı (örn: Ali)`,
      value: nu,
      onChange: e => setNu(e.target.value)
    }), React.createElement("button", {
      type: "submit",
      className: "btn bg-fill text-tint",
      disabled: !nu.trim()
    }, "Ekle")), React.createElement("p", {
      className: "text-[13px] text-label2"
    }, "Tek ba\u015F\u0131na \xE7al\u0131\u015F\u0131yorsan bo\u015F b\u0131rakabilirsin; sonra da ekleyebilirsin."))), step === 3 && React.createElement("div", {
      className: "mt-8"
    }, React.createElement("h1", {
      className: "font-bold tracking-tight text-[30px] leading-tight"
    }, "Son ad\u0131m"), React.createElement("p", {
      className: "text-label2 text-[16px] mt-1"
    }, "\u0130\u015Fveren ekranlar\u0131 (rapor, bor\xE7 defteri, ayarlar) bu \u015Fifreyle a\xE7\u0131l\u0131r."), React.createElement(Card, {
      className: "mt-5 space-y-3"
    }, React.createElement(Field, {
      label: "\u0130\u015Fveren \u015Fifresi (4 rakam)"
    }, React.createElement("input", {
      id: "su-pin",
      className: "field tnum tracking-[.5em] text-[22px]",
      inputMode: "numeric",
      maxLength: 4,
      value: f.pin,
      onChange: e => u('pin', e.target.value.replace(/\D/g, '').slice(0, 4)),
      placeholder: "\u2022\u2022\u2022\u2022"
    })), React.createElement(Field, {
      label: "Tedarik\xE7i / toptanc\u0131 WhatsApp (iste\u011Fe ba\u011Fl\u0131)"
    }, React.createElement("input", {
      id: "su-sup",
      className: "field",
      inputMode: "tel",
      value: f.supplier,
      onChange: e => u('supplier', e.target.value),
      placeholder: "Sipari\u015F listeleri bu numaraya gider"
    })), f.sector === 'cam' && React.createElement("div", {
      className: "flex items-center gap-3 pt-1"
    }, React.createElement("button", {
      type: "button",
      role: "switch",
      "aria-checked": f.sample,
      className: "sw",
      onClick: () => u('sample', !f.sample),
      "aria-label": "\xD6rnek kay\u0131tlarla ba\u015Fla"
    }), React.createElement("span", {
      className: "font-medium"
    }, "\xD6rnek m\xFC\u015Fteri ve i\u015Flerle ba\u015Fla ", React.createElement("span", {
      className: "text-label2"
    }, "(denemek i\xE7in)"))))), React.createElement("div", {
      className: "mt-auto pt-8"
    }, React.createElement("button", {
      type: "button",
      className: "btn w-full bg-tint text-white",
      disabled: !can,
      onClick: next
    }, step < 3 ? 'Devam' : 'Kurulumu Bitir'), step === 0 && React.createElement("p", {
      className: "text-center text-[13px] text-label2 mt-3"
    }, "Veriler yaln\u0131zca bu cihazda saklan\u0131r."))));
  }
  function Login({
    db,
    onLogin
  }) {
    const lab = db.settings.workerLabel || 'Usta';
    const [mode, setMode] = useState(null);
    const [pin, setPin] = useState('');
    const [bad, setBad] = useState(false);
    const press = k => {
      if (k === 'del') {
        setPin(p => p.slice(0, -1));
        return;
      }
      setPin(p => {
        const n = (p + k).slice(0, 4);
        if (n.length === 4) {
          if (n === String(db.settings.pin || '1234')) {
            setTimeout(() => onLogin({
              role: 'isveren'
            }), 120);
          } else {
            setBad(true);
            setTimeout(() => {
              setBad(false);
              setPin('');
            }, 450);
          }
        }
        return n;
      });
    };
    useEffect(() => {
      if (mode !== 'isveren') return;
      const h = e => {
        if (/^[0-9]$/.test(e.key)) press(e.key);else if (e.key === 'Backspace') press('del');else if (e.key === 'Escape') setMode(null);
      };
      window.addEventListener('keydown', h);
      return () => window.removeEventListener('keydown', h);
    }, [mode]);
    const Back = ({
      onClick
    }) => React.createElement("button", {
      type: "button",
      className: "flex items-center gap-0.5 text-tint text-[17px] min-h-[44px] -ml-2 px-1",
      onClick: onClick
    }, React.createElement(Ic, {
      n: "ChevronLeft",
      s: 28
    }), "Geri");
    const Row = ({
      icon,
      tone,
      title,
      sub,
      onClick,
      last
    }) => React.createElement("button", {
      type: "button",
      className: "tile w-full text-left flex items-center gap-4 pl-4 bg-white active:bg-fill",
      onClick: onClick
    }, React.createElement("span", {
      className: 'w-12 h-12 rounded-[13px] text-white grid place-items-center flex-none ' + tone
    }, React.createElement(Ic, {
      n: icon,
      s: 26
    })), React.createElement("span", {
      className: 'flex-1 flex items-center gap-3 py-4 pr-4 ' + (last ? '' : 'border-b border-sep')
    }, React.createElement("span", {
      className: "flex-1"
    }, React.createElement("span", {
      className: "block font-semibold text-[19px] tracking-tight"
    }, title), React.createElement("span", {
      className: "block text-label2 text-[15px] leading-snug mt-0.5"
    }, sub)), React.createElement(Ic, {
      n: "ChevronRight",
      s: 20,
      className: "text-[#c7c7cc]"
    })));
    return React.createElement("div", {
      className: "min-h-screen gut",
      style: {
        paddingTop: 'max(24px,env(safe-area-inset-top,0px))',
        paddingBottom: 'max(28px,env(safe-area-inset-bottom,0px))'
      }
    }, React.createElement("div", {
      className: "max-w-[560px] mx-auto"
    }, !mode && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "flex flex-col items-center text-center pt-10"
    }, React.createElement(AppIcon, {
      s: 88
    }), React.createElement("p", {
      className: "font-semibold text-[17px] mt-4"
    }, db.settings.shop), React.createElement("p", {
      className: "text-label2 text-[15px]"
    }, GUN[new Date().getDay()], ", ", fDate(new Date()))), React.createElement("h1", {
      className: "font-bold tracking-tight text-[34px] leading-tight mt-10"
    }, "Kim giri\u015F yap\u0131yor?"), React.createElement("p", {
      className: "text-label2 text-[17px] mt-1"
    }, "Se\xE7ti\u011Fin role g\xF6re sadece senin i\u015Fine yarayan ekranlar a\xE7\u0131l\u0131r."), React.createElement("div", {
      className: "card overflow-hidden mt-6"
    }, React.createElement(Row, {
      icon: "Briefcase",
      tone: "bg-tint",
      title: "\u0130\u015Fveren",
      sub: "G\xFCnl\xFCk rapor, \xF6demeler, bor\xE7 defteri, \xFCr\xFCn a\xE7\u0131\u011F\u0131",
      onClick: () => setMode('isveren')
    }), React.createElement(Row, {
      icon: "Wrench",
      tone: "bg-iorange",
      title: lab === 'Usta' ? 'Usta / Çalışan' : lab,
      sub: "\u0130\u015Fler, hesaplama, stok ve sipari\u015Fler",
      onClick: () => setMode('usta'),
      last: true
    })), React.createElement("p", {
      className: "text-label2 text-[13px] mt-3 px-4"
    }, "\u0130\u015Fveren giri\u015Fi \u015Fifre ister. Ekip ad\u0131n\u0131 se\xE7erek girer.")), mode === 'isveren' && React.createElement("div", null, React.createElement(Back, {
      onClick: () => {
        setMode(null);
        setPin('');
      }
    }), React.createElement("div", {
      className: "flex flex-col items-center text-center mt-6"
    }, React.createElement("span", {
      className: "w-14 h-14 rounded-full bg-tint text-white grid place-items-center"
    }, React.createElement(Ic, {
      n: "Lock",
      s: 26
    })), React.createElement("h1", {
      className: "font-semibold text-[22px] mt-4"
    }, "\u0130\u015Fveren \u015Fifresini gir"), React.createElement("div", {
      className: 'flex gap-5 justify-center my-7 ' + (bad ? 'shake' : ''),
      "aria-live": "polite"
    }, [0, 1, 2, 3].map(i => React.createElement("span", {
      key: i,
      className: 'w-[14px] h-[14px] rounded-full border-[1.5px] ' + (bad ? 'border-ired bg-ired' : i < pin.length ? 'bg-label border-label' : 'border-label')
    }))), React.createElement("p", {
      className: 'text-ired text-[15px] h-5 -mt-3 mb-3 ' + (bad ? '' : 'invisible')
    }, "\u015Eifre yanl\u0131\u015F, tekrar dene")), React.createElement("div", {
      className: "grid grid-cols-3 gap-y-4 max-w-[300px] mx-auto"
    }, ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(k => React.createElement("button", {
      key: k,
      type: "button",
      className: "key",
      onClick: () => press(k)
    }, k)), React.createElement("span", null), React.createElement("button", {
      type: "button",
      className: "key",
      onClick: () => press('0')
    }, "0"), React.createElement("button", {
      type: "button",
      "aria-label": "Sil",
      className: "key !bg-transparent !shadow-none",
      onClick: () => press('del')
    }, React.createElement(Ic, {
      n: "Delete",
      s: 28
    }))), String(db.settings.pin || '1234') === '1234' && React.createElement("p", {
      className: "text-label2 text-center text-[15px] mt-6"
    }, "\u0130lk \u015Fifre ", React.createElement("b", {
      className: "text-label"
    }, "1234"), ". Ayarlar ekran\u0131ndan de\u011Fi\u015Ftir.")), mode === 'usta' && React.createElement("div", null, React.createElement(Back, {
      onClick: () => setMode(null)
    }), React.createElement("h1", {
      className: "font-bold tracking-tight text-[34px] leading-tight mt-3"
    }, "Ad\u0131n\u0131 se\xE7"), db.users.length ? React.createElement("div", {
      className: "card overflow-hidden mt-5"
    }, db.users.map((u, i) => React.createElement("button", {
      key: u.id,
      type: "button",
      className: "tile w-full text-left flex items-center gap-3 pl-4 bg-white active:bg-fill",
      onClick: () => onLogin({
        role: 'usta',
        uid: u.id
      })
    }, React.createElement("span", {
      className: "w-11 h-11 rounded-full bg-gradient-to-b from-[#a8aebb] to-[#80869a] text-white font-semibold text-[17px] grid place-items-center flex-none"
    }, initials(u.name)), React.createElement("span", {
      className: 'flex-1 flex items-center py-3.5 pr-4 ' + (i < db.users.length - 1 ? 'border-b border-sep' : '')
    }, React.createElement("span", {
      className: "flex-1 font-medium text-[18px]"
    }, u.name), React.createElement(Ic, {
      n: "ChevronRight",
      s: 20,
      className: "text-[#c7c7cc]"
    }))))) : React.createElement("p", {
      className: "mt-6 text-[17px] text-label2"
    }, "Hen\xFCz \xE7al\u0131\u015Fan eklenmemi\u015F. \u0130\u015Fveren, Ayarlar ekran\u0131ndan usta ekleyebilir."))));
  }
  const ListRow = ({
    icon,
    tone = 'bg-tint',
    title,
    sub,
    right,
    onClick,
    last,
    danger
  }) => React.createElement("button", {
    type: "button",
    className: "w-full text-left flex items-center gap-3 pl-4 bg-white active:bg-fill",
    onClick: onClick
  }, React.createElement("span", {
    className: 'w-9 h-9 rounded-[10px] text-white grid place-items-center flex-none ' + tone
  }, React.createElement(Ic, {
    n: icon,
    s: 20
  })), React.createElement("span", {
    className: 'flex-1 flex items-center gap-2 py-3 pr-3 min-h-[60px] ' + (last ? '' : 'border-b border-sep')
  }, React.createElement("span", {
    className: "flex-1"
  }, React.createElement("span", {
    className: 'block font-semibold text-[17px] leading-tight ' + (danger ? 'text-ired' : '')
  }, title), sub && React.createElement("span", {
    className: "block text-label2 text-[14px] leading-snug mt-0.5"
  }, sub)), right != null && React.createElement("span", {
    className: "text-label2 text-[16px] tnum nw"
  }, right), React.createElement(Ic, {
    n: "ChevronRight",
    s: 18,
    className: "text-[#c7c7cc] flex-none"
  })));
  const List = ({
    children
  }) => React.createElement("div", {
    className: "card overflow-hidden"
  }, children);
  const Fold = ({
    icon,
    tone = 'bg-tint',
    title,
    right,
    children
  }) => React.createElement("details", {
    className: "card group"
  }, React.createElement("summary", {
    className: "flex items-center gap-3 pl-4 pr-3 py-3 min-h-[60px]"
  }, React.createElement("span", {
    className: 'w-9 h-9 rounded-[10px] text-white grid place-items-center flex-none ' + tone
  }, React.createElement(Ic, {
    n: icon,
    s: 20
  })), React.createElement("span", {
    className: "flex-1 font-semibold text-[17px]"
  }, title), right != null && React.createElement("span", {
    className: "text-label2 text-[16px] tnum nw"
  }, right), React.createElement(Ic, {
    n: "ChevronRight",
    s: 18,
    className: "text-[#c7c7cc] transition-transform group-open:rotate-90"
  })), React.createElement("div", {
    className: "px-4 pb-4 border-t border-sep pt-3"
  }, children));
  const SecHead = ({
    children
  }) => React.createElement("p", {
    className: "text-[13px] font-semibold text-label2 uppercase tracking-wide px-4 pt-2 -mb-2"
  }, children);
  function DayReport({
    db,
    go
  }) {
    const [day, setDay] = useState(dKey(new Date()));
    const today = dKey(new Date());
    const isToday = day === today;
    const onDay = x => x && dKey(x) === day;
    const doneJobs = db.jobs.filter(j => j.done && onDay(j.doneAt)).sort((a, b) => new Date(a.doneAt) - new Date(b.doneAt));
    const logs = db.stockLogs.filter(l => onDay(l.date));
    const used = logs.filter(l => l.type !== 'giris');
    const inLogs = logs.filter(l => l.type === 'giris');
    const txs = db.transactions.filter(t => onDay(t.date)).sort((a, b) => new Date(b.date) - new Date(a.date));
    const paid = txs.filter(t => t.type === 'odeme').reduce((s, t) => s + t.amount, 0);
    const sold = txs.filter(t => t.type === 'borc').reduce((s, t) => s + t.amount, 0);
    const newJobs = db.jobs.filter(j => onDay(j.createdAt));
    const pending = db.orders.filter(o => o.status === 'bekliyor');
    const crit = db.materials.filter(m => tracks(m) && m.stock <= m.critical);
    const pendQ = mid => pending.reduce((s, o) => s + o.items.filter(i => i.mid === mid).reduce((a, i) => a + i.qty, 0), 0);
    const notOrdered = crit.filter(m => !pendQ(m.id));
    const gapCost = crit.reduce((s, m) => s + Math.max(0, m.max - m.stock - pendQ(m.id)) * m.price, 0);
    const open = db.jobs.filter(j => !j.done);
    const late = open.filter(j => dKey(j.due) < today);
    const dueToday = open.filter(j => dKey(j.due) === today);
    const debtors = db.customers.map(c => balanceOf(db.transactions, c.id)).filter(b => b > 0.005);
    const receivable = debtors.reduce((a, b) => a + b, 0);
    const people = [...db.users.map(u => u.id), 'isveren'].filter(id => id !== 'isveren' || doneJobs.some(j => j.doneBy === 'isveren') || used.some(l => l.by === 'isveren'));
    const vg = db.settings.vadeGun || 30;
    const od = db.customers.map(c => ({
      c,
      o: overdueOf(db.transactions, c.id)
    })).filter(x => x.o && x.o.days > vg);
    const waitQ = db.quotes.filter(q => q.status === 'gonderildi' && Date.now() - new Date(q.sentAt || q.createdAt) > 2 * 864e5);
    const bd = db.settings.lastBackup ? Math.floor((Date.now() - new Date(db.settings.lastBackup)) / 864e5) : null;
    const needBk = (db.customers.length || db.jobs.length) && (bd == null || bd >= 7);
    const outflow = db.expenses.filter(e => onDay(e.date)).reduce((s, e) => s + e.amount, 0) + db.supplierTx.filter(t => t.type === 'odeme' && onDay(t.date)).reduce((s, t) => s + t.amount, 0);
    const alerts = [late.length && {
      icon: 'AlertCircle',
      tone: 'bg-ired',
      title: `${late.length} iş gecikti`,
      sub: late.slice(0, 2).map(j => j.customer || 'İsimsiz').join(', '),
      go: 'isler'
    }, notOrdered.length && {
      icon: 'PackageX',
      tone: 'bg-iorange',
      title: `${notOrdered.length} ürün bitmek üzere`,
      sub: 'Siparişi verilmedi: ' + notOrdered.slice(0, 2).map(m => m.name).join(', ') + (notOrdered.length > 2 ? '…' : ''),
      go: 'stok'
    }, dueToday.length && {
      icon: 'CalendarCheck',
      tone: 'bg-tint',
      title: `${dueToday.length} iş bugün teslim edilecek`,
      go: 'isler'
    }, pending.length && {
      icon: 'Truck',
      tone: 'bg-[#ffcc00]',
      title: `${pending.length} sipariş yolda`,
      sub: 'Gelince "Geldi" deyip stoğa işleyin',
      go: 'stok',
      tab: 'siparis'
    }, od.length && {
      icon: 'Clock',
      tone: 'bg-ired',
      title: `${od.length} müşterinin ödemesi ${vg} günü geçti`,
      sub: od.slice(0, 2).map(x => x.c.name).join(', ') + ' · hatırlatma gönderebilirsin',
      go: 'borc'
    }, waitQ.length && {
      icon: 'FileText',
      tone: 'bg-tint',
      title: `${waitQ.length} teklif cevap bekliyor`,
      sub: 'Müşteriyi arayıp sorabilirsin',
      go: 'isler',
      tab: 'teklif'
    }, needBk && {
      icon: 'HardDriveDownload',
      tone: 'bg-[#5856d6]',
      title: bd == null ? 'Hiç yedek alınmadı' : `${bd} gündür yedek alınmadı`,
      sub: 'Telefon kaybolursa kayıtlar gider',
      go: 'ayarlar',
      page: 'yedek'
    }].filter(Boolean);
    return React.createElement("div", {
      className: "space-y-5"
    }, React.createElement("div", {
      className: "flex items-end justify-between gap-3 pt-2"
    }, React.createElement("div", null, React.createElement("h1", {
      className: "font-bold tracking-tight text-[34px] leading-[1.05]"
    }, isToday ? 'Bugün' : GUN[new Date(day + 'T12:00').getDay()]), React.createElement("p", {
      className: "text-label2 text-[15px] tnum"
    }, fDate(day + 'T12:00'))), React.createElement("div", {
      className: "flex items-center gap-1"
    }, React.createElement("button", {
      type: "button",
      "aria-label": "\xD6nceki g\xFCn",
      className: "w-11 h-11 grid place-items-center rounded-full bg-white text-tint",
      onClick: () => {
        const d = new Date(day + 'T12:00');
        d.setDate(d.getDate() - 1);
        setDay(dKey(d));
      }
    }, React.createElement(Ic, {
      n: "ChevronLeft",
      s: 22
    })), isToday ? React.createElement("span", {
      className: "w-11"
    }) : React.createElement("button", {
      type: "button",
      className: "chip !bg-white !text-tint",
      onClick: () => setDay(today)
    }, "Bug\xFCn"), React.createElement("button", {
      type: "button",
      "aria-label": "Sonraki g\xFCn",
      disabled: isToday,
      className: "w-11 h-11 grid place-items-center rounded-full bg-white text-tint disabled:opacity-30",
      onClick: () => {
        const d = new Date(day + 'T12:00');
        d.setDate(d.getDate() + 1);
        setDay(dKey(d));
      }
    }, React.createElement(Ic, {
      n: "ChevronRight",
      s: 22
    })))), React.createElement("section", {
      className: "card p-5"
    }, React.createElement("p", {
      className: "text-label2 font-medium"
    }, "Kasaya giren"), React.createElement("p", {
      className: "font-bold tracking-tight text-[44px] leading-none tnum text-igreenT mt-1"
    }, tl(paid)), React.createElement("div", {
      className: "grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-sep"
    }, React.createElement("div", null, React.createElement("p", {
      className: "text-label2 text-[13px]"
    }, "Biten i\u015F"), React.createElement("p", {
      className: "font-bold text-[22px] tnum leading-tight"
    }, doneJobs.length)), React.createElement("div", null, React.createElement("p", {
      className: "text-label2 text-[13px]"
    }, "Yaz\u0131lan i\u015F"), React.createElement("p", {
      className: "font-bold text-[18px] tnum leading-tight"
    }, tl(sold))), React.createElement("div", null, React.createElement("p", {
      className: "text-label2 text-[13px]"
    }, "Kasadan \xE7\u0131kan"), React.createElement("p", {
      className: 'font-bold text-[18px] tnum leading-tight ' + (outflow ? 'text-ired' : '')
    }, tl(outflow))))), isToday && React.createElement(React.Fragment, null, React.createElement(SecHead, null, "\u0130lgilenmen gerekenler"), alerts.length ? React.createElement(List, null, alerts.map((a, i) => React.createElement(ListRow, {
      key: i,
      icon: a.icon,
      tone: a.tone,
      title: a.title,
      sub: a.sub,
      onClick: () => go(a.go, a.tab ? {
        tab: a.tab
      } : a.page ? {
        page: a.page
      } : null),
      last: i === alerts.length - 1
    }))) : React.createElement("div", {
      className: "card p-4 flex items-center gap-3"
    }, React.createElement("span", {
      className: "w-9 h-9 rounded-[10px] bg-igreen text-white grid place-items-center"
    }, React.createElement(Ic, {
      n: "Check",
      s: 20
    })), React.createElement("span", {
      className: "font-semibold text-[17px]"
    }, "Acil bir \u015Fey yok")), receivable > 0 && React.createElement(List, null, React.createElement(ListRow, {
      icon: "BookOpen",
      tone: "bg-ired",
      title: "Alacaklar",
      sub: `${debtors.length} müşteride açık hesap`,
      right: tl(receivable),
      onClick: () => go('borc'),
      last: true
    }))), React.createElement(SecHead, null, "Ayr\u0131nt\u0131lar"), React.createElement("div", {
      className: "space-y-3"
    }, React.createElement(Fold, {
      icon: "Users",
      tone: "bg-[#5856d6]",
      title: "Ekip ne yapt\u0131",
      right: `${doneJobs.length} iş`
    }, React.createElement("div", {
      className: "space-y-4"
    }, people.map(pid => {
      const js = doneJobs.filter(j => j.doneBy === pid);
      const us = used.filter(l => l.by === pid);
      return React.createElement("div", {
        key: pid
      }, React.createElement("div", {
        className: "flex items-center gap-3"
      }, React.createElement("span", {
        className: "w-9 h-9 rounded-full bg-gradient-to-b from-[#a8aebb] to-[#80869a] text-white font-semibold text-[15px] grid place-items-center flex-none"
      }, initials(who(db, pid))), React.createElement("span", {
        className: "flex-1 font-semibold"
      }, who(db, pid)), React.createElement("span", {
        className: 'font-bold tnum ' + (js.length ? 'text-igreenT' : 'text-[#c7c7cc]')
      }, js.length, " i\u015F")), js.length > 0 && React.createElement("ul", {
        className: "mt-1.5 pl-12 space-y-1 text-[15px]"
      }, js.map(j => React.createElement("li", {
        key: j.id
      }, React.createElement("span", {
        className: "tnum text-label2"
      }, fTime(j.doneAt)), " ", j.customer, " \u2014 ", j.note))), us.length > 0 && React.createElement("ul", {
        className: "mt-1.5 pl-12 space-y-0.5 text-[14px] text-label2"
      }, us.map(l => {
        const m = matOf(db, l.mid);
        return m && React.createElement("li", {
          key: l.id
        }, l.type === 'fire' ? 'Fire: ' : '', m.name, " \xB7 ", qtyTxt(m, l.qty));
      })), !js.length && !us.length && React.createElement("p", {
        className: "pl-12 text-label2 text-[14px]"
      }, "Kay\u0131t yok"));
    }))), React.createElement(Fold, {
      icon: "Wallet",
      tone: "bg-igreen",
      title: "\xD6demeler ve yaz\u0131lan i\u015Fler",
      right: txs.length || '—'
    }, txs.length === 0 ? React.createElement(Empty, null, "Kay\u0131t yok.") : React.createElement("ul", {
      className: "divide-y divide-sep"
    }, txs.map(t => {
      const c = db.customers.find(x => x.id === t.cid);
      return React.createElement("li", {
        key: t.id,
        className: "py-2 flex justify-between gap-3"
      }, React.createElement("span", null, React.createElement("span", {
        className: "block font-medium"
      }, c ? c.name : 'Silinmiş müşteri'), React.createElement("span", {
        className: "block text-[13px] text-label2"
      }, fTime(t.date), " \xB7 ", who(db, t.by))), React.createElement("b", {
        className: 'tnum nw ' + (t.type === 'odeme' ? 'text-igreenT' : 'text-ired')
      }, t.type === 'odeme' ? '+' : '', tl(t.amount)));
    }))), React.createElement(Fold, {
      icon: "PackageCheck",
      tone: "bg-[#ff9500]",
      title: "Gelen mal",
      right: inLogs.length || '—'
    }, inLogs.length === 0 ? React.createElement(Empty, null, "Mal giri\u015Fi olmad\u0131.") : React.createElement("ul", {
      className: "divide-y divide-sep"
    }, inLogs.map(l => {
      const m = matOf(db, l.mid);
      return m && React.createElement("li", {
        key: l.id,
        className: "py-2 flex justify-between gap-3"
      }, React.createElement("span", null, React.createElement("span", {
        className: "block font-medium"
      }, m.name), React.createElement("span", {
        className: "block text-[13px] text-label2"
      }, fTime(l.date), " \xB7 ", who(db, l.by), " \xB7 ", l.note)), React.createElement("span", {
        className: "tnum nw text-igreenT font-semibold"
      }, "+", qtyTxt(m, l.qty)));
    }))), React.createElement(Fold, {
      icon: "PackageX",
      tone: "bg-iorange",
      title: "\xDCr\xFCn a\xE7\u0131\u011F\u0131",
      right: crit.length ? tl(gapCost) : '—'
    }, crit.length === 0 ? React.createElement(Empty, null, "Azalan \xFCr\xFCn yok.") : React.createElement(React.Fragment, null, React.createElement("ul", {
      className: "divide-y divide-sep"
    }, crit.map(m => {
      const o = pendQ(m.id);
      return React.createElement("li", {
        key: m.id,
        className: "py-2 flex justify-between gap-3"
      }, React.createElement("span", null, React.createElement("span", {
        className: "block font-medium"
      }, m.name), React.createElement("span", {
        className: "block text-[13px] text-label2"
      }, "Kalan ", qtyTxt(m, m.stock))), React.createElement("span", {
        className: 'text-[14px] font-semibold nw ' + (o ? 'text-igreenT' : 'text-ired')
      }, o ? 'Siparişte' : 'Sipariş yok'));
    })), React.createElement("p", {
      className: "text-[13px] text-label2 mt-2"
    }, "Tutar, sipari\u015Fte olmayan eksi\u011Fi raf kapasitesine tamamlaman\u0131n tahmini maliyetidir."))), React.createElement(Fold, {
      icon: "Inbox",
      tone: "bg-tint",
      title: "Yeni gelen i\u015Fler",
      right: newJobs.length || '—'
    }, newJobs.length === 0 ? React.createElement(Empty, null, "Yeni i\u015F gelmedi.") : React.createElement("ul", {
      className: "divide-y divide-sep"
    }, newJobs.map(j => React.createElement("li", {
      key: j.id,
      className: "py-2"
    }, React.createElement("span", {
      className: "block font-medium"
    }, j.customer || 'İsimsiz'), React.createElement("span", {
      className: "block text-[14px] text-label2"
    }, fTime(j.createdAt), " \xB7 ", j.note, " \xB7 ", who(db, j.createdBy), " ald\u0131")))))));
  }
  function JobsList({
    db,
    set,
    go,
    toast,
    actor,
    role
  }) {
    const today = dKey(new Date());
    const [filter, setFilter] = useState(role === 'usta' ? 'mine' : 'all');
    const [adding, setAdding] = useState(false);
    const visible = j => filter === 'all' ? true : filter === 'mine' ? j.assignedTo === actor || !j.assignedTo : filter === 'none' ? !j.assignedTo : j.assignedTo === filter;
    const open = db.jobs.filter(j => !j.done && visible(j)).sort((a, b) => new Date(a.due) - new Date(b.due));
    const late = open.filter(j => dKey(j.due) < today),
      tod = open.filter(j => dKey(j.due) === today),
      next = open.filter(j => dKey(j.due) > today);
    const done = db.jobs.filter(j => j.done && visible(j)).sort((a, b) => new Date(b.doneAt || 0) - new Date(a.doneAt || 0));
    const doneToday = done.filter(j => dKey(j.doneAt) === today);
    const toggle = id => {
      const j0 = db.jobs.find(j => j.id === id);
      set(d => ({
        ...d,
        jobs: d.jobs.map(j => j.id === id ? j.done ? {
          ...j,
          done: false,
          doneAt: null,
          doneBy: null
        } : {
          ...j,
          done: true,
          doneAt: new Date().toISOString(),
          doneBy: actor
        } : j)
      }));
      if (j0 && !j0.done) toast('İş bitti', {
        label: 'Malzeme hesapla',
        fn: () => go('hesap', {
          jobId: j0.id,
          name: j0.customer,
          note: j0.note
        })
      });
    };
    const del = id => set(d => ({
      ...d,
      jobs: d.jobs.filter(j => j.id !== id)
    }));
    const assign = (id, u) => set(d => ({
      ...d,
      jobs: d.jobs.map(j => j.id === id ? {
        ...j,
        assignedTo: u || null
      } : j)
    }));
    const dayLabel = k => {
      const t = new Date();
      t.setDate(t.getDate() + 1);
      if (k === dKey(t)) return 'Yarın';
      const d = new Date(k + 'T12:00');
      return `${GUN[d.getDay()]} ${fDate(d)}`;
    };
    const groups = {};
    next.forEach(j => {
      (groups[dKey(j.due)] = groups[dKey(j.due)] || []).push(j);
    });
    const cp = {
      db,
      set,
      toast,
      role,
      actor,
      onToggle: toggle,
      onDel: del,
      onAssign: assign
    };
    const filters = role === 'usta' ? [['mine', 'Benim işlerim'], ['all', 'Tüm işler']] : [['all', 'Tümü'], ...db.users.map(u => [u.id, u.name]), ['none', 'Atanmamış']];
    const DoneRow = ({
      j
    }) => React.createElement("div", {
      className: "border-t border-sep pt-3 first:border-0 first:pt-0"
    }, React.createElement("div", {
      className: "flex items-start gap-3"
    }, React.createElement("button", {
      type: "button",
      "aria-label": "Geri al",
      onClick: () => toggle(j.id),
      className: "check !bg-tint !border-tint text-white mt-0.5"
    }, React.createElement(Ic, {
      n: "Check",
      s: 16,
      strokeWidth: 3.2
    })), React.createElement("div", {
      className: "flex-1"
    }, React.createElement("p", {
      className: "font-semibold text-label2"
    }, j.customer), React.createElement("p", {
      className: "text-label2 line-through decoration-[#c7c7cc]"
    }, j.note), React.createElement("p", {
      className: "text-[13px] text-label2 mt-0.5"
    }, "Bitti ", fDT(j.doneAt || j.due), " \xB7 ", who(db, j.doneBy)))), React.createElement("div", {
      className: "flex flex-wrap items-center gap-2 mt-2.5 pl-10"
    }, React.createElement(Photos, {
      job: j,
      set: set,
      toast: toast
    }), React.createElement("button", {
      type: "button",
      className: "chip !bg-[#e5f0ff] !text-tint flex items-center gap-1.5",
      onClick: () => go('hesap', {
        jobId: j.id,
        name: j.customer,
        note: j.note
      })
    }, React.createElement(Ic, {
      n: "Ruler",
      s: 16
    }), "Malzeme / \xD6l\xE7\xFC Hesapla"), role === 'isveren' && React.createElement("button", {
      type: "button",
      className: "chip !bg-[#ffe9e7] !text-ired flex items-center gap-1.5",
      onClick: () => go('borc', {
        name: j.customer,
        phone: j.phone,
        desc: j.note
      })
    }, React.createElement(Ic, {
      n: "BookOpen",
      s: 16
    }), "Bor\xE7 Defterine Aktar")));
    const Sec = ({
      children,
      tone = ''
    }) => React.createElement("h3", {
      className: 'font-bold tracking-tight text-[20px] px-1 pt-1 ' + tone
    }, children);
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement("div", {
      className: "flex items-end justify-between gap-3 pt-2"
    }, React.createElement("div", null, React.createElement("h1", {
      className: "font-bold tracking-tight text-[34px] leading-[1.05]"
    }, role === 'usta' ? 'İşlerim' : 'İşler'), React.createElement("p", {
      className: "text-label2 text-[15px]"
    }, tod.length, " bug\xFCn", late.length ? ` · ${late.length} gecikmiş` : '')), !adding && React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white !min-h-[44px] !px-4",
      onClick: () => setAdding(true)
    }, React.createElement(Ic, {
      n: "Plus"
    }), "Yeni \u0130\u015F")), adding && React.createElement(QuickJob, {
      db: db,
      set: set,
      toast: toast,
      actor: actor,
      role: role,
      onClose: () => setAdding(false)
    }), role === 'usta' ? React.createElement(Seg, {
      items: filters,
      value: filter,
      onChange: setFilter
    }) : db.users.length > 0 && React.createElement("label", {
      className: "flex items-center gap-2 text-[15px] text-label2"
    }, "G\xF6ster:", React.createElement("select", {
      "aria-label": "Kimin i\u015Fleri",
      className: "field !w-auto !bg-white font-semibold text-label",
      value: filter,
      onChange: e => setFilter(e.target.value)
    }, filters.map(([k, l]) => React.createElement("option", {
      key: k,
      value: k
    }, k === 'all' ? 'Herkesin işleri' : l)))), late.length > 0 && React.createElement("div", {
      className: "space-y-2"
    }, React.createElement(Sec, {
      tone: "text-ired"
    }, "Geciken"), React.createElement("div", {
      className: "card overflow-hidden"
    }, late.map((j, i) => React.createElement(JobCard, _extends({
      key: j.id,
      j: j,
      late: true,
      first: i === 0
    }, cp))))), React.createElement("div", {
      className: "space-y-2"
    }, React.createElement(Sec, {
      tone: "text-tint"
    }, "Bug\xFCn"), tod.length ? React.createElement("div", {
      className: "card overflow-hidden"
    }, tod.map((j, i) => React.createElement(JobCard, _extends({
      key: j.id,
      j: j,
      hot: true,
      first: i === 0
    }, cp)))) : React.createElement(Card, null, React.createElement(Empty, null, "Bug\xFCn teslim edilecek i\u015F yok."))), next.length > 0 && React.createElement("div", {
      className: "space-y-2"
    }, React.createElement(Sec, null, "Yakla\u015Fan"), Object.keys(groups).sort().map(k => React.createElement("div", {
      key: k,
      className: "space-y-1.5"
    }, React.createElement("p", {
      className: "text-[13px] font-semibold text-label2 px-4 uppercase tracking-wide"
    }, dayLabel(k)), React.createElement("div", {
      className: "card overflow-hidden"
    }, groups[k].map((j, i) => React.createElement(JobCard, _extends({
      key: j.id,
      j: j,
      first: i === 0
    }, cp))))))), doneToday.length > 0 && React.createElement(Fold, {
      icon: "CheckCircle2",
      tone: "bg-igreen",
      title: "Bug\xFCn bitenler",
      right: doneToday.length
    }, React.createElement("div", {
      className: "space-y-3"
    }, doneToday.map(j => React.createElement(DoneRow, {
      key: j.id,
      j: j
    })))), done.length > doneToday.length && React.createElement(Fold, {
      icon: "History",
      tone: "bg-[#8e8e93]",
      title: "\xD6nceki tamamlananlar",
      right: done.length - doneToday.length
    }, React.createElement("div", {
      className: "space-y-3"
    }, done.filter(j => dKey(j.doneAt) !== today).slice(0, 40).map(j => React.createElement(DoneRow, {
      key: j.id,
      j: j
    })))));
  }
  function JobCard({
    j,
    hot,
    late,
    first,
    db,
    set,
    toast,
    role,
    actor,
    onToggle,
    onDel,
    onAssign
  }) {
    const [pop, setPop] = useState(false);
    const ring = j.urgent ? '!border-ired' : late ? '!border-ired' : '';
    return React.createElement("div", {
      className: 'flex items-start gap-3 pl-4 ' + (late ? 'bg-[#fff6f5]' : '')
    }, React.createElement("button", {
      type: "button",
      "aria-label": "\u0130\u015Fi bitti olarak i\u015Faretle",
      onClick: () => {
        setPop(true);
        setTimeout(() => onToggle(j.id), 220);
      },
      className: 'check mt-3.5 ' + ring + (pop ? ' !bg-tint !border-tint text-white' : '')
    }, pop && React.createElement(Ic, {
      n: "Check",
      s: 16,
      strokeWidth: 3.2
    })), React.createElement("div", {
      className: 'flex-1 py-3 pr-3 ' + (first ? '' : 'border-t border-sep')
    }, React.createElement("div", {
      className: "flex items-start gap-2"
    }, React.createElement("div", {
      className: "flex-1"
    }, React.createElement("p", {
      className: "font-semibold text-[17px] leading-snug"
    }, j.customer || 'İsimsiz müşteri'), React.createElement("p", {
      className: "text-[16px] leading-snug text-label mt-0.5"
    }, j.note), React.createElement("div", {
      className: "flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-[14px]"
    }, React.createElement("span", {
      className: 'font-semibold tnum nw flex items-center gap-1 ' + (late ? 'text-ired' : 'text-tint')
    }, React.createElement(Ic, {
      n: "Clock",
      s: 14
    }), late ? fDate(j.due) + ' ' : '', fTime(j.due)), j.urgent && React.createElement("span", {
      className: "font-bold text-ired nw flex items-center gap-1"
    }, React.createElement(Ic, {
      n: "AlertCircle",
      s: 14
    }), "Acil"), j.phone && React.createElement("a", {
      href: 'tel:' + j.phone.replace(/\s/g, ''),
      className: "text-tint nw flex items-center gap-1"
    }, React.createElement(Ic, {
      n: "Phone",
      s: 14
    }), j.phone)), React.createElement("div", {
      className: "mt-2 flex flex-wrap items-center gap-2"
    }, React.createElement(Photos, {
      job: j,
      set: set,
      toast: toast
    }), role === 'isveren' ? React.createElement("select", {
      "aria-label": "Ustaya ata",
      className: 'rounded-full pl-3 pr-2 py-1 text-[13px] font-semibold ' + (j.assignedTo ? 'bg-fill text-label' : 'bg-[#fff1dc] text-iorangeT'),
      value: j.assignedTo || '',
      onChange: e => onAssign(j.id, e.target.value)
    }, React.createElement("option", {
      value: ""
    }, "Atanmad\u0131"), db.users.map(u => React.createElement("option", {
      key: u.id,
      value: u.id
    }, u.name))) : j.assignedTo ? React.createElement(Who, {
      db: db,
      by: j.assignedTo
    }) : React.createElement("button", {
      type: "button",
      className: "chip !min-h-[32px] !bg-[#fff1dc] !text-iorangeT",
      onClick: () => onAssign(j.id, actor)
    }, "Bu i\u015Fi ben alay\u0131m"))), (role === 'isveren' || j.createdBy === actor) && React.createElement(Confirm, {
      className: "w-9 h-9 grid place-items-center text-[#c7c7cc] rounded-full hover:bg-fill hover:text-ired",
      icon: "Trash2",
      label: "",
      aria: "\u0130\u015Fi sil",
      ask: "Silinsin mi?",
      onYes: () => onDel(j.id)
    }))));
  }
  function QuickJob({
    db,
    set,
    toast,
    actor,
    role,
    onClose
  }) {
    const blank = () => ({
      customer: '',
      phone: '',
      note: '',
      date: dKey(new Date()),
      time: '18:00',
      urgent: false,
      quick: 'bugun',
      assignedTo: role === 'usta' ? actor : ''
    });
    const [f, setF] = useState(blank);
    const open = true;
    const setOpen = v => {
      if (!v) onClose();
    };
    const u = (k, v) => setF(s => ({
      ...s,
      [k]: v
    }));
    const quick = k => {
      const d = new Date();
      if (k === 'yarin') d.setDate(d.getDate() + 1);
      if (k === 'hafta') d.setDate(d.getDate() + (6 - d.getDay() + 7) % 7);
      setF(s => ({
        ...s,
        quick: k,
        date: dKey(d)
      }));
    };
    const submit = e => {
      e.preventDefault();
      if (!f.note.trim()) {
        toast('Yapılacak işi yaz');
        return;
      }
      const due = new Date(f.date + 'T' + (f.time || '18:00')).toISOString();
      set(d => ({
        ...d,
        jobs: [...d.jobs, {
          id: uid(),
          customer: f.customer.trim(),
          phone: f.phone.trim(),
          note: f.note.trim(),
          due,
          urgent: f.urgent,
          done: false,
          assignedTo: f.assignedTo || null,
          createdAt: new Date().toISOString(),
          createdBy: actor
        }]
      }));
      setF(blank());
      onClose();
      toast('İş eklendi');
    };
    return React.createElement(Card, null, React.createElement("form", {
      onSubmit: submit,
      className: "space-y-3"
    }, React.createElement(H2, {
      icon: "Plus"
    }, "Yeni i\u015F"), React.createElement(Field, {
      label: "Yap\u0131lacak i\u015F"
    }, React.createElement("textarea", {
      id: "job-note",
      rows: 3,
      autoFocus: true,
      className: "field",
      placeholder: "\xD6rn: Ahmet Bey \u2013 yerinde \xF6l\xE7\xFC al\u0131nacak, montaj dahil",
      value: f.note,
      onFocus: () => setOpen(true),
      onChange: e => u('note', e.target.value)
    })), !open ? React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white w-full",
      onClick: () => setOpen(true)
    }, React.createElement(Ic, {
      n: "Plus"
    }), "Yeni \u0130\u015F Ekle") : React.createElement(React.Fragment, null, React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: "M\xFC\u015Fteri ad\u0131"
    }, React.createElement("input", {
      id: "job-cust",
      className: "field",
      list: "cust-list",
      value: f.customer,
      onChange: e => u('customer', e.target.value),
      placeholder: "Ahmet Bey"
    })), React.createElement(Field, {
      label: "Telefon"
    }, React.createElement("input", {
      id: "job-phone",
      className: "field",
      inputMode: "tel",
      value: f.phone,
      onChange: e => u('phone', e.target.value),
      placeholder: "05xx"
    }))), React.createElement("datalist", {
      id: "cust-list"
    }, db.customers.map(c => React.createElement("option", {
      key: c.id,
      value: c.name
    }))), React.createElement("div", null, React.createElement("span", {
      className: "lbl"
    }, "Teslim"), React.createElement(Seg, {
      items: [['bugun', 'Bugün'], ['yarin', 'Yarın'], ['hafta', 'Bu Hafta']],
      value: f.quick,
      onChange: quick
    })), React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: "Tarih"
    }, React.createElement("input", {
      id: "job-date",
      type: "date",
      className: "field",
      value: f.date,
      onChange: e => setF(s => ({
        ...s,
        date: e.target.value,
        quick: ''
      }))
    })), React.createElement(Field, {
      label: "Saat"
    }, React.createElement("input", {
      id: "job-time",
      type: "time",
      className: "field",
      value: f.time,
      onChange: e => u('time', e.target.value)
    }))), React.createElement("div", {
      className: "grid grid-cols-2 gap-3 items-end"
    }, React.createElement("div", null, React.createElement("span", {
      className: "lbl"
    }, "Aciliyet"), React.createElement(Seg, {
      items: [['n', 'Normal'], ['a', 'Acil']],
      value: f.urgent ? 'a' : 'n',
      onChange: k => u('urgent', k === 'a')
    })), React.createElement(Field, {
      label: "Kim yapacak?"
    }, React.createElement("select", {
      id: "job-assign",
      className: "field",
      value: f.assignedTo,
      onChange: e => u('assignedTo', e.target.value)
    }, React.createElement("option", {
      value: ""
    }, "Atanmad\u0131"), db.users.map(x => React.createElement("option", {
      key: x.id,
      value: x.id
    }, x.name))))), React.createElement("div", {
      className: "flex gap-2"
    }, React.createElement("button", {
      type: "submit",
      className: "btn bg-tint text-white flex-1"
    }, React.createElement(Ic, {
      n: "Save"
    }), "\u0130\u015Fi Kaydet"), React.createElement("button", {
      type: "button",
      className: "btn bg-fill",
      onClick: () => setOpen(false)
    }, "Kapat")))));
  }
  function Calc({
    db,
    set,
    go,
    toast,
    intent,
    clearIntent,
    actor,
    role
  }) {
    const cats = db.categories.filter(c => db.materials.some(m => m.catId === c.id));
    const [cat, setCat] = useState(cats[0]?.id || '');
    const curCat = cats.find(c => c.id === cat) ? cat : cats[0]?.id || '';
    const mats = db.materials.filter(m => m.catId === curCat);
    const [mid, setMid] = useState('');
    const m = mats.find(x => x.id === mid) || mats[0];
    const [g, setG] = useState({
      en: '1200',
      boy: '800',
      kal: '18',
      unit: 'mm',
      adet: '1',
      qty: '1',
      fire: 0,
      fireM: '',
      isc: '0',
      min: false,
      kesim: '2400',
      pmode: 'm'
    });
    const u = (k, v) => setG(s => ({
      ...s,
      [k]: v
    }));
    const [saving, setSaving] = useState(false);
    useEffect(() => {
      setSaving(false);
    }, [curCat, m && m.id]);
    if (!m) return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement(Title, null, "Hesapla"), React.createElement(Card, null, React.createElement(Empty, null, "Hen\xFCz \xFCr\xFCn tan\u0131mlanmam\u0131\u015F. \u0130\u015Fveren, Ayarlar ekran\u0131ndan \xFCr\xFCn ve hizmet ekleyebilir.")));
    const U = m.unit,
      ul = unitOf(m),
      dims = ['m2', 'm3', 'm'].includes(U);
    const useFire = tracks(m) && U !== 'saat';
    const fire = useFire ? g.fire === 'm' ? pfi(g.fireM) : g.fire : 0;
    const k = g.unit === 'cm' ? 10 : 1;
    const adet = Math.max(0, Math.round(pfi(g.adet)));
    const isc = pfi(g.isc);
    let base = 0,
      raw = 0,
      lines = [],
      what = '';
    if (U === 'm2') {
      let piece = pfi(g.en) * k * pfi(g.boy) * k / 1e6;
      raw = piece;
      if (g.min && piece > 0) piece = Math.max(piece, .25);
      base = piece * adet;
      lines.push(['Parça alanı', `${numF(piece, 4)} m²${g.min && raw < .25 && raw > 0 ? ' (yuvarlandı)' : ''}`], [`Net alan (${adet} adet)`, `${numF(base, 4)} m²`]);
      what = `${adet} adet ${g.en}x${g.boy}${g.unit}`;
    } else if (U === 'm3') {
      const piece = pfi(g.en) * k * pfi(g.boy) * k * pfi(g.kal) * k / 1e9;
      base = piece * adet;
      lines.push(['Parça hacmi', `${numF(piece, 4)} m³`], [`Net hacim (${adet} adet)`, `${numF(base, 4)} m³`]);
      what = `${adet} adet ${g.en}x${g.boy}x${g.kal}${g.unit}`;
    } else if (U === 'm') {
      base = pfi(g.kesim) * k / 1000 * adet;
      lines.push([`Toplam uzunluk (${adet} adet)`, `${numF(base, 2)} m`]);
      what = `${adet} adet ${g.kesim}${g.unit}`;
    } else {
      base = pfi(g.qty);
      what = `${num(base)} ${ul}`;
    }
    const qtyF = base * (1 + fire / 100);
    const dec = U === 'm2' || U === 'm3' ? 4 : 2;
    if (fire > 0) lines.push([`Fire dahil (%${num(fire)})`, `${numF(qtyF, dec)} ${ul}`]);
    const kg = U === 'm' && m.kgm ? qtyF * m.kgm : null;
    const boys = U === 'm' && m.barLen ? Math.ceil(qtyF / m.barLen - 1e-9) : null;
    if (kg != null) lines.push(['Toplam ağırlık', `${numF(kg, 2)} kg`]);
    if (boys != null) lines.push([`Gereken tam boy (${num(m.barLen)} m)`, `${boys} boy`]);
    const byKg = g.pmode === 'kg' && kg != null && m.priceKg;
    const mal = byKg ? kg * m.priceKg : qtyF * m.price;
    lines.push([`${tracks(m) ? 'Malzeme' : 'Hizmet'} tutarı (${byKg ? '₺/kg' : '₺/' + ul})`, tl(mal)]);
    if (isc > 0) lines.push(['Ek işçilik', tl(isc)]);
    const desc = (dims ? `${what} ${m.name}` + (fire > 0 ? ` (%${num(fire)} fire dahil ${numF(qtyF, dec)} ${ul})` : ` (${numF(qtyF, dec)} ${ul})`) : `${num(qtyF)} ${ul} ${m.name}`) + (isc > 0 ? ` + işçilik ${tl(isc)}` : '');
    const cst = m.cost != null ? qtyF * m.cost : tracks(m) ? null : 0;
    const r = {
      total: mal + isc,
      qty: qtyF,
      desc,
      cost: cst
    };
    if (role === 'isveren' && cst != null) lines.push(['Maliyet (alış)', tl(cst)], ['Tahmini kâr', tl(mal + isc - cst)]);
    const tq = intent && intent.quoteId ? db.quotes.find(x => x.id === intent.quoteId && (x.status === 'taslak' || x.status === 'gonderildi')) : db.quotes.find(x => x.status === 'taslak' && x.by === actor);
    const addToQuote = () => {
      const line = {
        id: uid(),
        mid: m.id,
        name: r.desc,
        qty: Math.round(r.qty * 1000) / 1000,
        unit: ul,
        amount: Math.round(r.total * 100) / 100,
        cost: r.cost == null ? null : Math.round(r.cost * 100) / 100,
        track: tracks(m)
      };
      let qid = tq && tq.id;
      if (tq) set(d => ({
        ...d,
        quotes: d.quotes.map(x => x.id === tq.id ? {
          ...x,
          items: [...x.items, line]
        } : x)
      }));else qid = newDraft(set, db, actor, {
        items: [line],
        customer: intent && intent.name || ''
      });
      toast('Teklife eklendi', {
        label: 'Teklifi aç',
        fn: () => go('isler', {
          tab: 'teklif',
          quoteId: qid
        })
      });
    };
    const valid = r.total > 0;
    return React.createElement("div", {
      className: "space-y-4"
    }, role === 'isveren' && React.createElement("button", {
      type: "button",
      className: "flex items-center gap-0.5 text-tint text-[17px] min-h-[44px] -ml-2",
      onClick: () => go('isler')
    }, React.createElement(Ic, {
      n: "ChevronLeft",
      s: 26
    }), "\u0130\u015Fler"), React.createElement(Title, null, "Hesapla"), tq && React.createElement("button", {
      type: "button",
      className: "w-full card p-3 flex items-center gap-3 text-left",
      onClick: () => go('isler', {
        tab: 'teklif',
        quoteId: tq.id
      })
    }, React.createElement("span", {
      className: "w-9 h-9 rounded-[10px] bg-tint text-white grid place-items-center flex-none"
    }, React.createElement(Ic, {
      n: "FileText",
      s: 18
    })), React.createElement("span", {
      className: "flex-1"
    }, React.createElement("span", {
      className: "block font-semibold"
    }, "A\xE7\u0131k teklif ", qNo(tq), tq.customer ? ' · ' + tq.customer : ''), React.createElement("span", {
      className: "block text-[14px] text-label2"
    }, tq.items.length, " kalem \xB7 ", tl(quoteSum(tq).total))), React.createElement("span", {
      className: "text-tint font-semibold"
    }, "A\xE7")), intent && intent.note && React.createElement("div", {
      className: "rounded-xl bg-[#e8f1ff] p-3 flex gap-3 items-start"
    }, React.createElement(Ic, {
      n: "ClipboardList"
    }), React.createElement("div", {
      className: "flex-1"
    }, React.createElement("p", {
      className: "font-bold"
    }, intent.name || 'İş'), React.createElement("p", null, intent.note)), React.createElement("button", {
      type: "button",
      "aria-label": "Notu kapat",
      className: "w-10 h-10 grid place-items-center",
      onClick: clearIntent
    }, React.createElement(Ic, {
      n: "X"
    }))), React.createElement(Seg, {
      items: cats.map(c => [c.id, c.name]),
      value: curCat,
      onChange: c => {
        setCat(c);
        setMid('');
      }
    }), React.createElement(Card, {
      className: "space-y-3"
    }, React.createElement(Field, {
      label: "\xDCr\xFCn / hizmet"
    }, React.createElement("select", {
      id: "calc-mat",
      className: "field",
      value: m.id,
      onChange: e => setMid(e.target.value)
    }, mats.map(x => React.createElement("option", {
      key: x.id,
      value: x.id
    }, x.name, " \u2014 ", tl(x.price), "/", unitOf(x), x.priceKg ? ` · ${tl(x.priceKg)}/kg` : '')))), React.createElement("div", {
      className: "flex flex-wrap gap-2 text-[14px]"
    }, React.createElement("span", {
      className: "rounded-full bg-tint text-white px-3 py-1 font-semibold nw"
    }, tl(m.price), "/", ul), m.kgm && React.createElement("span", {
      className: "rounded-full bg-fill px-3 py-1 font-semibold nw"
    }, num(m.kgm), " kg/m", m.priceKg ? ` · ${tl(m.priceKg)}/kg` : ''), tracks(m) ? React.createElement("span", {
      className: 'rounded-full px-3 py-1 font-semibold nw ' + (m.stock <= m.critical ? 'bg-[#fff0d9] text-iorangeT' : 'bg-[#e3f6e8] text-igreenT')
    }, "Stok: ", qtyTxt(m, m.stock)) : React.createElement("span", {
      className: "rounded-full bg-fill px-3 py-1 font-semibold nw text-label2"
    }, "Hizmet \xB7 stok tutulmaz")), dims && React.createElement("div", null, React.createElement("span", {
      className: "lbl"
    }, "\xD6l\xE7\xFC birimi"), React.createElement(Seg, {
      items: [['mm', 'mm'], ['cm', 'cm']],
      value: g.unit,
      onChange: k2 => u('unit', k2)
    })), U === 'm2' && React.createElement("div", {
      className: "grid grid-cols-3 gap-3"
    }, React.createElement(Field, {
      label: `En (${g.unit})`
    }, React.createElement("input", {
      id: "calc-en",
      className: "field tnum",
      inputMode: "decimal",
      value: g.en,
      onChange: e => u('en', e.target.value)
    })), React.createElement(Field, {
      label: `Boy (${g.unit})`
    }, React.createElement("input", {
      id: "calc-boy",
      className: "field tnum",
      inputMode: "decimal",
      value: g.boy,
      onChange: e => u('boy', e.target.value)
    })), React.createElement(Field, {
      label: "Adet"
    }, React.createElement("input", {
      id: "calc-adet",
      className: "field tnum",
      inputMode: "numeric",
      value: g.adet,
      onChange: e => u('adet', e.target.value)
    }))), U === 'm3' && React.createElement("div", {
      className: "grid grid-cols-2 sm:grid-cols-4 gap-3"
    }, React.createElement(Field, {
      label: `En (${g.unit})`
    }, React.createElement("input", {
      id: "calc-en3",
      className: "field tnum",
      inputMode: "decimal",
      value: g.en,
      onChange: e => u('en', e.target.value)
    })), React.createElement(Field, {
      label: `Boy (${g.unit})`
    }, React.createElement("input", {
      id: "calc-boy3",
      className: "field tnum",
      inputMode: "decimal",
      value: g.boy,
      onChange: e => u('boy', e.target.value)
    })), React.createElement(Field, {
      label: `Kalınlık (${g.unit})`
    }, React.createElement("input", {
      id: "calc-kal",
      className: "field tnum",
      inputMode: "decimal",
      value: g.kal,
      onChange: e => u('kal', e.target.value)
    })), React.createElement(Field, {
      label: "Adet"
    }, React.createElement("input", {
      id: "calc-adet3",
      className: "field tnum",
      inputMode: "numeric",
      value: g.adet,
      onChange: e => u('adet', e.target.value)
    }))), U === 'm' && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: `Kesim boyu (${g.unit})`
    }, React.createElement("input", {
      id: "calc-kesim",
      className: "field tnum",
      inputMode: "decimal",
      value: g.kesim,
      onChange: e => u('kesim', e.target.value)
    })), React.createElement(Field, {
      label: "Adet"
    }, React.createElement("input", {
      id: "calc-adet2",
      className: "field tnum",
      inputMode: "numeric",
      value: g.adet,
      onChange: e => u('adet', e.target.value)
    }))), m.kgm && m.priceKg && React.createElement("div", null, React.createElement("span", {
      className: "lbl"
    }, "Fiyat t\xFCr\xFC"), React.createElement(Seg, {
      items: [['m', '₺/m Metretül'], ['kg', '₺/kg Kilogram']],
      value: g.pmode,
      onChange: k2 => u('pmode', k2)
    }))), !dims && React.createElement(Field, {
      label: U === 'saat' ? 'Süre (saat)' : `Miktar (${ul})`
    }, React.createElement("input", {
      id: "calc-qty",
      className: "field tnum text-[20px] font-semibold",
      inputMode: "decimal",
      value: g.qty,
      onChange: e => u('qty', e.target.value)
    })), useFire && React.createElement("div", null, React.createElement("span", {
      className: "lbl"
    }, "Fire pay\u0131"), React.createElement("div", {
      className: "flex flex-wrap gap-2"
    }, [0, 5, 10, 15].map(p => React.createElement("button", {
      key: p,
      type: "button",
      className: "chip",
      "aria-pressed": g.fire === p,
      onClick: () => u('fire', p)
    }, "%", p)), React.createElement("button", {
      type: "button",
      className: "chip",
      "aria-pressed": g.fire === 'm',
      onClick: () => u('fire', 'm')
    }, "Manuel"), g.fire === 'm' && React.createElement("input", {
      id: "calc-fire",
      className: "field tnum w-24",
      inputMode: "decimal",
      placeholder: "%",
      value: g.fireM,
      onChange: e => u('fireM', e.target.value),
      autoFocus: true
    }))), React.createElement(Field, {
      label: "Ek i\u015F\xE7ilik / hizmet tutar\u0131 (\u20BA)"
    }, React.createElement("input", {
      id: "calc-isc",
      className: "field tnum",
      inputMode: "decimal",
      value: g.isc,
      onChange: e => u('isc', e.target.value)
    })), U === 'm2' && React.createElement("div", {
      className: "flex items-center gap-3"
    }, React.createElement("button", {
      type: "button",
      role: "switch",
      "aria-checked": g.min,
      className: "sw",
      onClick: () => u('min', !g.min),
      "aria-label": "Minimum 0,25 m\xB2 yuvarlama"
    }), React.createElement("span", {
      className: "font-medium"
    }, "Minimum 0,25 m\xB2 yuvarlama ", React.createElement("span", {
      className: "text-label2"
    }, "(par\xE7a ba\u015F\u0131na)")))), React.createElement("section", {
      className: "rounded-2xl bg-[#1c1c1e] text-white p-4"
    }, React.createElement("div", {
      className: "grid grid-cols-2 gap-x-4 gap-y-1 text-[15px] tnum"
    }, lines.map(([a, b], i) => React.createElement(React.Fragment, {
      key: i
    }, React.createElement("span", {
      className: "text-[#aeaeb2]"
    }, a), React.createElement("span", {
      className: "text-right"
    }, b)))), React.createElement("div", {
      className: "flex items-end justify-between gap-3 mt-2 pt-2 border-t border-white/20"
    }, React.createElement("span", {
      className: "font-semibold"
    }, "Toplam"), React.createElement("span", {
      className: "font-bold tracking-tight text-[40px] leading-none tnum nw"
    }, tl(r.total))), tracks(m) && r.qty > m.stock && React.createElement("p", {
      className: "mt-2 text-[#ffb340] font-semibold"
    }, "Dikkat: stokta ", num(m.stock), " ", ul, " var, bu i\u015F ", num(r.qty), " ", ul, " istiyor."), React.createElement("div", {
      className: "grid grid-cols-2 gap-2 mt-3"
    }, React.createElement("button", {
      type: "button",
      disabled: !valid,
      className: "btn bg-white/15 text-white",
      onClick: addToQuote
    }, React.createElement(Ic, {
      n: "FilePlus"
    }), "Teklife Ekle"), React.createElement("button", {
      type: "button",
      disabled: !valid,
      className: "btn bg-tint text-white",
      onClick: () => setSaving(true)
    }, React.createElement(Ic, {
      n: "Save"
    }), "\u0130\u015Fe Kaydet"))), saving && React.createElement(SaveToCustomer, {
      db: db,
      set: set,
      r: r,
      m: m,
      intent: intent,
      actor: actor,
      role: role,
      onClose: () => setSaving(false),
      go: go,
      toast: toast
    }));
  }
  function SaveToCustomer({
    db,
    set,
    r,
    m,
    intent,
    actor,
    role,
    onClose,
    go,
    toast
  }) {
    const recent = db.jobs.filter(j => !j.done || Date.now() - new Date(j.doneAt) < 4 * 864e5).sort((a, b) => new Date(a.due) - new Date(b.due));
    const [jobId, setJobId] = useState(intent?.jobId || '');
    const job = db.jobs.find(j => j.id === jobId);
    const nameHint = job?.customer || intent?.name || '';
    const match = nameHint ? db.customers.find(c => c.name.toLocaleLowerCase('tr') === nameHint.toLocaleLowerCase('tr')) : null;
    const [cid, setCid] = useState(match?.id || (nameHint ? 'new' : db.customers[0]?.id || 'new'));
    const [nn, setNn] = useState({
      name: nameHint && !match ? nameHint : '',
      phone: job?.phone || ''
    });
    useEffect(() => {
      if (!job) return;
      const c = db.customers.find(x => x.name.toLocaleLowerCase('tr') === job.customer.toLocaleLowerCase('tr'));
      if (c) setCid(c.id);else {
        setCid('new');
        setNn({
          name: job.customer,
          phone: job.phone || ''
        });
      }
    }, [jobId]);
    const [desc, setDesc] = useState(r.desc);
    const [debt, setDebt] = useState(true);
    const [stock, setStock] = useState(tracks(m));
    const ok = () => {
      if (!debt && !stock) {
        toast('En az bir seçenek aç');
        return;
      }
      if (debt && cid === 'new' && !nn.name.trim()) {
        toast('Müşteri adı yaz');
        return;
      }
      const date = new Date().toISOString();
      let id = cid;
      let cname = '';
      set(d => {
        let customers = d.customers;
        if (debt && cid === 'new') {
          id = uid();
          customers = [...customers, {
            id,
            name: nn.name.trim(),
            phone: nn.phone.trim()
          }];
        }
        cname = debt ? customers.find(c => c.id === id)?.name || '' : job?.customer || '';
        return {
          ...d,
          customers,
          transactions: debt ? [...d.transactions, {
            id: uid(),
            cid: id,
            type: 'borc',
            amount: Math.round(r.total * 100) / 100,
            cost: r.cost == null ? null : Math.round(r.cost * 100) / 100,
            desc,
            date,
            by: actor,
            jobId: jobId || null
          }] : d.transactions,
          materials: stock ? d.materials.map(x => x.id === m.id ? {
            ...x,
            stock: Math.max(0, Math.round((x.stock - r.qty) * 1000) / 1000)
          } : x) : d.materials,
          stockLogs: stock ? [...d.stockLogs, {
            id: uid(),
            mid: m.id,
            type: 'cikis',
            qty: Math.round(r.qty * 1000) / 1000,
            note: ((cname ? cname + ' - ' : '') + desc).slice(0, 90),
            date,
            by: actor,
            jobId: jobId || null
          }] : d.stockLogs
        };
      });
      onClose();
      const msg = [debt && `${tl(r.total)} müşteriye yazıldı`, stock && `${num(r.qty)} ${unitOf(m)} stoktan düştü`].filter(Boolean).join(', ');
      toast(msg, role === 'isveren' && debt ? {
        label: 'Ekstreyi Aç',
        fn: () => go('borc', {
          openId: id
        })
      } : null);
    };
    return React.createElement(Card, {
      className: "space-y-3"
    }, React.createElement(H2, {
      icon: "Save",
      right: React.createElement("button", {
        type: "button",
        "aria-label": "Kapat",
        className: "w-10 h-10 grid place-items-center",
        onClick: onClose
      }, React.createElement(Ic, {
        n: "X"
      }))
    }, "\u0130\u015Fe Kaydet: ", tl(r.total)), React.createElement(Field, {
      label: "Hangi i\u015F i\xE7in?"
    }, React.createElement("select", {
      id: "save-job",
      className: "field",
      value: jobId,
      onChange: e => setJobId(e.target.value)
    }, React.createElement("option", {
      value: ""
    }, "\u0130\u015Fe ba\u011Flama"), recent.map(j => React.createElement("option", {
      key: j.id,
      value: j.id
    }, j.customer || 'İsimsiz', " \u2014 ", j.note.slice(0, 40), j.done ? ' (bitti)' : '')))), React.createElement("div", {
      className: "flex items-center gap-3"
    }, React.createElement("button", {
      type: "button",
      role: "switch",
      "aria-checked": debt,
      className: "sw",
      onClick: () => setDebt(!debt),
      "aria-label": "M\xFC\u015Fteri hesab\u0131na yaz"
    }), React.createElement("span", {
      className: "font-semibold"
    }, "M\xFC\u015Fteri hesab\u0131na (borca) yaz")), debt && React.createElement(React.Fragment, null, React.createElement(Field, {
      label: "M\xFC\u015Fteri"
    }, React.createElement("select", {
      id: "save-cust",
      className: "field",
      value: cid,
      onChange: e => setCid(e.target.value)
    }, db.customers.map(c => React.createElement("option", {
      key: c.id,
      value: c.id
    }, c.name, role === 'isveren' ? ` (Bakiye ${tl(balanceOf(db.transactions, c.id))})` : '')), React.createElement("option", {
      value: "new"
    }, "+ Yeni m\xFC\u015Fteri"))), cid === 'new' && React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: "Ad Soyad"
    }, React.createElement("input", {
      id: "save-name",
      className: "field",
      value: nn.name,
      onChange: e => setNn(s => ({
        ...s,
        name: e.target.value
      }))
    })), React.createElement(Field, {
      label: "Telefon"
    }, React.createElement("input", {
      id: "save-phone",
      className: "field",
      inputMode: "tel",
      value: nn.phone,
      onChange: e => setNn(s => ({
        ...s,
        phone: e.target.value
      }))
    })))), React.createElement(Field, {
      label: "A\xE7\u0131klama"
    }, React.createElement("textarea", {
      id: "save-desc",
      rows: 3,
      className: "field",
      value: desc,
      onChange: e => setDesc(e.target.value)
    })), tracks(m) && React.createElement("div", {
      className: "flex items-center gap-3"
    }, React.createElement("button", {
      type: "button",
      role: "switch",
      "aria-checked": stock,
      className: "sw",
      onClick: () => setStock(!stock),
      "aria-label": "Stoktan d\xFC\u015F"
    }), React.createElement("span", {
      className: "font-semibold"
    }, "Stoktan d\xFC\u015F: ", num(r.qty), " ", unitOf(m), " ", m.name)), React.createElement("p", {
      className: "text-[14px] text-label2"
    }, "Kay\u0131t ", React.createElement("b", null, who(db, actor)), " ad\u0131na tutulur; i\u015Fveren raporunda g\xF6r\xFCn\xFCr."), React.createElement("button", {
      type: "button",
      className: "btn w-full bg-tint text-white",
      onClick: ok
    }, React.createElement(Ic, {
      n: "Check"
    }), "Onayla ve Kaydet"));
  }
  function Ledger({
    db,
    set,
    toast,
    intent,
    clearIntent,
    actor
  }) {
    const [q, setQ] = useState('');
    const [sel, setSel] = useState(null);
    const [adding, setAdding] = useState(false);
    const [nc, setNc] = useState({
      name: '',
      phone: ''
    });
    const [pre, setPre] = useState(null);
    useEffect(() => {
      if (!intent) return;
      if (intent.openId) {
        setSel(intent.openId);
      } else if (intent.name !== undefined) {
        const c = db.customers.find(c => c.name.toLocaleLowerCase('tr') === String(intent.name).toLocaleLowerCase('tr'));
        if (c) {
          setSel(c.id);
          setPre({
            mode: 'borc',
            desc: intent.desc
          });
        } else {
          setAdding(true);
          setNc({
            name: intent.name || '',
            phone: intent.phone || ''
          });
          setPre({
            mode: 'borc',
            desc: intent.desc
          });
        }
      }
      clearIntent();
    }, [intent]);
    const list = db.customers.map(c => ({
      ...c,
      bal: balanceOf(db.transactions, c.id),
      last: Math.max(0, ...db.transactions.filter(t => t.cid === c.id).map(t => +new Date(t.date)))
    })).filter(c => (c.name + ' ' + c.phone).toLocaleLowerCase('tr').includes(q.toLocaleLowerCase('tr'))).sort((a, b) => b.bal - a.bal || b.last - a.last);
    const total = db.customers.reduce((s, c) => s + Math.max(0, balanceOf(db.transactions, c.id)), 0);
    const openCount = db.customers.filter(c => balanceOf(db.transactions, c.id) > 0.005).length;
    const addC = e => {
      e.preventDefault();
      if (!nc.name.trim()) {
        toast('Müşteri adı yaz');
        return;
      }
      const id = uid();
      set(d => ({
        ...d,
        customers: [...d.customers, {
          id,
          name: nc.name.trim(),
          phone: nc.phone.trim()
        }]
      }));
      setNc({
        name: '',
        phone: ''
      });
      setAdding(false);
      setSel(id);
      toast('Müşteri eklendi');
    };
    const c = db.customers.find(x => x.id === sel);
    if (c) return React.createElement(CustomerDetail, {
      c: c,
      db: db,
      set: set,
      toast: toast,
      actor: actor,
      back: () => {
        setSel(null);
        setPre(null);
      },
      pre: pre,
      clearPre: () => setPre(null)
    });
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement("p", {
      className: "text-label2 text-[15px] px-1"
    }, "M\xFC\u015Fterilerden toplam alacak ", React.createElement("b", {
      className: "text-ired tnum nw"
    }, tl(total)), " \xB7 ", openCount, " a\xE7\u0131k hesap"), React.createElement("div", {
      className: "flex gap-2"
    }, React.createElement("div", {
      className: "relative flex-1"
    }, React.createElement("span", {
      className: "absolute left-3 top-1/2 -translate-y-1/2 text-label2"
    }, React.createElement(Ic, {
      n: "Search"
    })), React.createElement("input", {
      id: "cust-search",
      className: "field pl-11",
      placeholder: "M\xFC\u015Fteri ara (ad veya telefon)",
      value: q,
      onChange: e => setQ(e.target.value)
    })), React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white",
      onClick: () => setAdding(!adding)
    }, React.createElement(Ic, {
      n: "UserPlus"
    }), React.createElement("span", {
      className: "hidden sm:inline"
    }, "Yeni M\xFC\u015Fteri"))), adding && React.createElement(Card, null, React.createElement("form", {
      onSubmit: addC,
      className: "space-y-3"
    }, React.createElement(H2, {
      icon: "UserPlus"
    }, "Yeni M\xFC\u015Fteri Ekle"), React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: "Ad Soyad / Firma"
    }, React.createElement("input", {
      id: "nc-name",
      className: "field",
      value: nc.name,
      onChange: e => setNc(s => ({
        ...s,
        name: e.target.value
      })),
      autoFocus: true
    })), React.createElement(Field, {
      label: "Telefon"
    }, React.createElement("input", {
      id: "nc-phone",
      className: "field",
      inputMode: "tel",
      value: nc.phone,
      onChange: e => setNc(s => ({
        ...s,
        phone: e.target.value
      }))
    }))), pre?.desc && React.createElement("p", {
      className: "text-[15px] text-label2"
    }, "Kay\u0131ttan sonra bor\xE7 formu \u015Fu i\u015Fle a\xE7\u0131lacak: ", React.createElement("i", null, pre.desc)), React.createElement("div", {
      className: "flex gap-2"
    }, React.createElement("button", {
      type: "submit",
      className: "btn bg-tint text-white flex-1"
    }, "Kaydet"), React.createElement("button", {
      type: "button",
      className: "btn bg-fill",
      onClick: () => {
        setAdding(false);
        setPre(null);
      }
    }, "\u0130ptal")))), React.createElement("div", {
      className: "space-y-2"
    }, list.length ? list.map(c => React.createElement("button", {
      type: "button",
      key: c.id,
      onClick: () => setSel(c.id),
      className: "w-full text-left bg-white rounded-2xl p-4 flex items-center gap-3"
    }, React.createElement("div", {
      className: "flex-1"
    }, React.createElement("p", {
      className: "font-bold text-[17px] leading-tight"
    }, c.name), c.phone && React.createElement("p", {
      className: "text-label2 flex items-center gap-1 text-[15px]"
    }, React.createElement(Ic, {
      n: "Phone",
      s: 15
    }), c.phone)), c.bal > 0.005 ? React.createElement("div", {
      className: "text-right"
    }, React.createElement("span", {
      className: "text-sm text-label2 block"
    }, (() => {
      const o = overdueOf(db.transactions, c.id);
      return o && o.days > (db.settings.vadeGun || 30) ? React.createElement("span", {
        className: "text-ired font-semibold"
      }, o.days, " g\xFCnd\xFCr") : 'Kalan borç';
    })()), React.createElement("b", {
      className: "text-ired text-[19px] tnum nw"
    }, tl(c.bal))) : c.bal < -0.005 ? React.createElement("span", {
      className: "rounded-lg bg-[#e1edff] text-tint px-3 py-1 font-bold nw"
    }, "Alacakl\u0131 ", tl(-c.bal)) : React.createElement("span", {
      className: "rounded-lg bg-[#e3f6e8] text-igreenT px-3 py-1 font-bold nw"
    }, "Hesap Kapal\u0131"), React.createElement(Ic, {
      n: "ChevronRight",
      className: "text-[#c7c7cc]"
    }))) : React.createElement(Card, null, React.createElement(Empty, null, "Aramaya uyan m\xFC\u015Fteri yok."))));
  }
  function CustomerDetail({
    c,
    db,
    set,
    toast,
    back,
    pre,
    clearPre,
    actor
  }) {
    const [mode, setMode] = useState(pre?.mode || null);
    const [f, setF] = useState({
      amount: '',
      desc: pre?.desc || '',
      pay: 'Nakit'
    });
    const [ed, setEd] = useState(false);
    const [info, setInfo] = useState({
      name: c.name,
      phone: c.phone
    });
    useEffect(() => {
      if (pre) clearPre();
    }, []);
    const txs = db.transactions.filter(t => t.cid === c.id).sort((a, b) => new Date(a.date) - new Date(b.date));
    let run = 0;
    const rows = txs.map(t => {
      run += t.type === 'borc' ? t.amount : -t.amount;
      return {
        ...t,
        bal: run
      };
    }).reverse();
    const bal = run;
    const submit = e => {
      e.preventDefault();
      const a = pfi(f.amount);
      if (a <= 0) {
        toast('Tutar gir');
        return;
      }
      const desc = mode === 'odeme' ? f.desc.trim() ? `${f.pay}: ${f.desc.trim()}` : `${f.pay} ödeme alındı` : f.desc.trim() || 'Borç eklendi';
      set(d => ({
        ...d,
        transactions: [...d.transactions, {
          id: uid(),
          cid: c.id,
          type: mode,
          amount: a,
          desc,
          date: new Date().toISOString(),
          by: actor
        }]
      }));
      toast(mode === 'borc' ? `${tl(a)} borç eklendi` : `${tl(a)} ödeme alındı, borçtan düşüldü`);
      setMode(null);
      setF({
        amount: '',
        desc: '',
        pay: 'Nakit'
      });
    };
    const delTx = id => {
      set(d => ({
        ...d,
        transactions: d.transactions.filter(t => t.id !== id)
      }));
      toast('İşlem silindi');
    };
    const saveInfo = () => {
      if (!info.name.trim()) return;
      set(d => ({
        ...d,
        customers: d.customers.map(x => x.id === c.id ? {
          ...x,
          name: info.name.trim(),
          phone: info.phone.trim()
        } : x)
      }));
      setEd(false);
    };
    const delCust = () => {
      set(d => ({
        ...d,
        customers: d.customers.filter(x => x.id !== c.id),
        transactions: d.transactions.filter(t => t.cid !== c.id)
      }));
      back();
      toast('Müşteri silindi');
    };
    const wa = `Sayın ${c.name},\n${db.settings.shop} hesap ekstreniz (${fDate(new Date())}):\n\n` + rows.slice(0, 12).reverse().map(t => `${fDate(t.date)} ${t.type === 'borc' ? 'Borç' : 'Ödeme'}: ${tl(t.amount)} - ${t.desc}`).join('\n') + `\n\nGÜNCEL KALAN BORÇ: ${tl(bal)}\nTeşekkür ederiz.`;
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement("button", {
      type: "button",
      className: "btn bg-white border border-sep -ml-1",
      onClick: back
    }, React.createElement(Ic, {
      n: "ArrowLeft"
    }), "M\xFC\u015Fteriler"), React.createElement(Card, null, ed ? React.createElement("div", {
      className: "space-y-3"
    }, React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: "Ad"
    }, React.createElement("input", {
      id: "ed-name",
      className: "field",
      value: info.name,
      onChange: e => setInfo(s => ({
        ...s,
        name: e.target.value
      }))
    })), React.createElement(Field, {
      label: "Telefon"
    }, React.createElement("input", {
      id: "ed-phone",
      className: "field",
      value: info.phone,
      onChange: e => setInfo(s => ({
        ...s,
        phone: e.target.value
      }))
    }))), React.createElement("div", {
      className: "flex flex-wrap gap-2"
    }, React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white",
      onClick: saveInfo
    }, "Kaydet"), React.createElement("button", {
      type: "button",
      className: "btn bg-fill",
      onClick: () => setEd(false)
    }, "\u0130ptal"), React.createElement(Confirm, {
      className: "btn bg-fill text-ired",
      label: "M\xFC\u015Fteriyi Sil",
      ask: "T\xFCm hareketleriyle silinsin mi?",
      onYes: delCust
    }))) : React.createElement("div", {
      className: "flex items-start gap-3"
    }, React.createElement("div", {
      className: "flex-1"
    }, React.createElement("h1", {
      className: "font-bold tracking-tight text-[30px] leading-tight"
    }, c.name), c.phone && React.createElement("a", {
      href: 'tel:' + c.phone.replace(/\s/g, ''),
      className: "inline-flex items-center gap-1 text-tint font-semibold text-[17px]"
    }, React.createElement(Ic, {
      n: "Phone",
      s: 17
    }), c.phone)), React.createElement("button", {
      type: "button",
      "aria-label": "M\xFC\u015Fteri bilgisini d\xFCzenle",
      className: "w-11 h-11 rounded-lg grid place-items-center bg-fill",
      onClick: () => setEd(true)
    }, React.createElement(Ic, {
      n: "Pencil",
      s: 18
    }))), React.createElement("div", {
      className: "mt-3 pt-3 border-t border-sep"
    }, React.createElement("p", {
      className: "text-label2 font-semibold"
    }, "G\xFCncel kalan bor\xE7"), React.createElement("p", {
      className: 'font-bold tracking-tight text-[54px] leading-none tnum ' + (bal > 0.005 ? 'text-ired' : 'text-igreenT')
    }, tl(Math.abs(bal))), bal <= 0.005 && React.createElement("span", {
      className: "inline-block mt-2 rounded-lg bg-[#e3f6e8] text-igreenT px-3 py-1 font-bold"
    }, bal < -0.005 ? 'Müşteri alacaklı' : 'Hesap Kapalı'))), (() => {
      const o = overdueOf(db.transactions, c.id);
      if (!o) return null;
      const late = o.days > (db.settings.vadeGun || 30);
      const msg = `Merhaba ${c.name}, ${db.settings.shop} olarak hatırlatmak isteriz: ${fDate(o.since)} tarihinden itibaren ${tl(bal)} bakiyeniz bulunmaktadır. Uygun olduğunuzda ödemenizi bekliyoruz. İyi çalışmalar dileriz.`;
      return React.createElement("div", {
        className: 'card p-4 ' + (late ? 'ring-2 ring-ired/40' : '')
      }, React.createElement("p", {
        className: 'font-semibold ' + (late ? 'text-ired' : '')
      }, late ? `Ödeme ${o.days} gündür bekliyor` : `En eski borç ${o.days} günlük`), React.createElement("p", {
        className: "text-label2 text-[14px]"
      }, fDate(o.since), " tarihinden kalan ", tl(o.amount)), c.phone && late && React.createElement("a", {
        href: waLink(c.phone, msg),
        target: "_blank",
        rel: "noopener",
        className: "btn w-full mt-3 bg-fill text-igreenT"
      }, React.createElement(Ic, {
        n: "MessageCircle"
      }), "Kibarca Hat\u0131rlat (WhatsApp)"));
    })(), React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement("button", {
      type: "button",
      className: "btn bg-ired text-white text-[17px] h-14",
      onClick: () => setMode(mode === 'borc' ? null : 'borc')
    }, React.createElement(Ic, {
      n: "Plus"
    }), "Bor\xE7 / \u0130\u015F Ekle"), React.createElement("button", {
      type: "button",
      className: "btn bg-igreen text-white text-[17px] h-14",
      onClick: () => {
        setMode(mode === 'odeme' ? null : 'odeme');
        setF(s => ({
          ...s,
          desc: ''
        }));
      }
    }, React.createElement(Ic, {
      n: "Minus"
    }), "\xD6deme Al")), mode && React.createElement(Card, null, React.createElement("form", {
      onSubmit: submit,
      className: "space-y-3"
    }, React.createElement(H2, null, mode === 'borc' ? 'Borç / İş Ekle' : 'Ödeme Al / Borç Düş'), React.createElement(Field, {
      label: "Tutar (\u20BA)"
    }, React.createElement("input", {
      id: "tx-amount",
      className: "field tnum text-[20px] font-bold",
      inputMode: "decimal",
      value: f.amount,
      onChange: e => setF(s => ({
        ...s,
        amount: e.target.value
      })),
      autoFocus: true,
      placeholder: "0,00"
    })), mode === 'odeme' && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "flex flex-wrap gap-2"
    }, ['Nakit', 'Havale/EFT', 'Kredi Kartı', 'Çek'].map(p => React.createElement("button", {
      key: p,
      type: "button",
      className: "chip",
      "aria-pressed": f.pay === p,
      onClick: () => setF(s => ({
        ...s,
        pay: p
      }))
    }, p))), bal > 0 && React.createElement("button", {
      type: "button",
      className: "text-tint font-semibold underline",
      onClick: () => setF(s => ({
        ...s,
        amount: numF(bal, 2)
      }))
    }, "Borcun tamam\u0131: ", tl(bal))), React.createElement(Field, {
      label: mode === 'borc' ? 'Malzeme / iş açıklaması' : 'Not (isteğe bağlı)'
    }, React.createElement("textarea", {
      id: "tx-desc",
      rows: 2,
      className: "field",
      value: f.desc,
      onChange: e => setF(s => ({
        ...s,
        desc: e.target.value
      })),
      placeholder: mode === 'borc' ? 'Örn: 2 adet 1200x800mm 4mm Düz Cam' : 'Kısmi ödeme vb.'
    })), mode === 'odeme' && pfi(f.amount) > 0 && React.createElement("p", {
      className: "font-semibold tnum"
    }, "\xD6deme sonras\u0131 kalan: ", tl(bal - pfi(f.amount))), React.createElement("button", {
      type: "submit",
      className: 'btn w-full text-white ' + (mode === 'borc' ? 'bg-red-700' : 'bg-green-700')
    }, React.createElement(Ic, {
      n: "Check"
    }), "Kaydet"))), React.createElement(Card, null, React.createElement(H2, {
      icon: "ScrollText",
      tone: "bg-[#8e8e93]",
      right: c.phone && rows.length ? React.createElement("a", {
        href: waLink(c.phone, wa),
        target: "_blank",
        rel: "noopener",
        className: "btn bg-igreen text-white text-[15px]"
      }, React.createElement(Ic, {
        n: "MessageCircle"
      }), "WhatsApp'tan G\xF6nder") : null
    }, "Hesap Ekstresi"), rows.length === 0 ? React.createElement(Empty, null, "Hen\xFCz i\u015Flem yok.") : React.createElement("div", {
      className: "divide-y divide-sep"
    }, rows.map(t => React.createElement("div", {
      key: t.id,
      className: "py-3 grid grid-cols-[1fr_auto] gap-x-3 gap-y-1"
    }, React.createElement("div", null, React.createElement("span", {
      className: "text-sm text-label2 tnum nw"
    }, fDT(t.date)), t.by && React.createElement("span", {
      className: "text-sm text-label2"
    }, " \xB7 ", who(db, t.by)), React.createElement("span", {
      className: 'block font-bold ' + (t.type === 'borc' ? 'text-ired' : 'text-igreenT')
    }, t.type === 'borc' ? 'Borç Eklendi' : 'Ödeme Alındı - Borç Düşüldü'), React.createElement("p", {
      className: "text-[15px] leading-snug"
    }, t.desc)), React.createElement("div", {
      className: "text-right tnum"
    }, React.createElement("b", {
      className: 'nw text-[17px] ' + (t.type === 'borc' ? 'text-ired' : 'text-igreenT')
    }, t.type === 'borc' ? '+' : '−', tl(t.amount)), React.createElement("span", {
      className: "block text-sm text-label2 nw"
    }, "Bakiye ", tl(t.bal)), React.createElement(Confirm, {
      className: "mt-1 text-label2 inline-flex w-9 h-9 items-center justify-center rounded-lg hover:bg-fill",
      icon: "Trash2",
      label: "",
      aria: "\u0130\u015Flemi sil",
      ask: "Sil?",
      onYes: () => delTx(t.id)
    }))))), c.phone && rows.length > 0 && React.createElement("p", {
      className: "text-sm text-label2 mt-2"
    }, "WhatsApp numaras\u0131: ", c.phone)));
  }
  function Stock({
    db,
    set,
    toast,
    actor,
    role,
    intent,
    clearIntent
  }) {
    const now = new Date();
    const [cat, setCat] = useState('all');
    const [act, setAct] = useState(null);
    const [f, setF] = useState({
      qty: '',
      note: '',
      kind: 'fire'
    });
    const [draft, setDraft] = useState(null);
    const [addMid, setAddMid] = useState('');
    const [ym, setYm] = useState([now.getFullYear(), now.getMonth()]);
    const crit = db.materials.filter(m => tracks(m) && m.stock <= m.critical);
    const pending = db.orders.filter(o => o.status === 'bekliyor').sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const past = db.orders.filter(o => o.status !== 'bekliyor').sort((a, b) => new Date(b.arrivedAt || b.createdAt) - new Date(a.arrivedAt || a.createdAt));
    const sNo = o => 'S-' + String(o.no).padStart(3, '0');
    const orderText = o => `Merhaba, ${db.settings.shop} sipariş ${sNo(o)} (${fDate(o.createdAt)}):\n\n` + o.items.map(i => {
      const m = matOf(db, i.mid);
      return m ? `- ${m.name}: ${m.barLen ? num(i.qty / m.barLen, 1) + ' boy (' + num(m.barLen) + ' m)' : num(i.qty) + ' ' + unitOf(m)}` : '';
    }).join('\n') + '\n\nTeşekkürler.';
    const suggest = m => m.barLen ? Math.max(1, Math.ceil((m.max - m.stock) / m.barLen)) * m.barLen : Math.max(1, Math.ceil(m.max - m.stock));
    const startDraft = () => {
      const inOrder = new Set(pending.flatMap(o => o.items.map(i => i.mid)));
      setDraft(crit.filter(m => !inOrder.has(m.id)).map(m => ({
        mid: m.id,
        v: String(m.barLen ? suggest(m) / m.barLen : suggest(m))
      })));
    };
    const saveDraft = () => {
      const items = draft.map(i => {
        const m = matOf(db, i.mid);
        const q = pfi(i.v);
        return m && q > 0 ? {
          mid: i.mid,
          qty: m.barLen ? q * m.barLen : q
        } : null;
      }).filter(Boolean);
      if (!items.length) {
        toast('Siparişe en az bir ürün ekle');
        return;
      }
      const no = db.orders.reduce((s, o) => Math.max(s, o.no || 0), 0) + 1;
      set(d => ({
        ...d,
        orders: [...d.orders, {
          id: uid(),
          no,
          items,
          status: 'bekliyor',
          sid: dsid || db.suppliers[0] && db.suppliers[0].id || null,
          createdAt: new Date().toISOString(),
          createdBy: actor
        }]
      }));
      setDraft(null);
      toast(`Sipariş S-${String(no).padStart(3, '0')} oluşturuldu. WhatsApp'tan gönderebilirsin.`);
    };
    const arrive = (o, amt) => {
      const date = new Date().toISOString();
      const sid = o.sid || db.suppliers[0] && db.suppliers[0].id;
      set(d => ({
        ...d,
        supplierTx: amt > 0 && sid ? [...d.supplierTx, {
          id: uid(),
          sid,
          type: 'alis',
          amount: amt,
          desc: `Sipariş ${sNo(o)} faturası`,
          date,
          by: actor
        }] : d.supplierTx,
        orders: d.orders.map(x => x.id === o.id ? {
          ...x,
          status: 'geldi',
          arrivedAt: date,
          arrivedBy: actor,
          invoice: amt || null
        } : x),
        materials: d.materials.map(m => {
          const it = o.items.find(i => i.mid === m.id);
          return it ? {
            ...m,
            stock: Math.round((m.stock + it.qty) * 1000) / 1000
          } : m;
        }),
        stockLogs: [...d.stockLogs, ...o.items.map(i => ({
          id: uid(),
          mid: i.mid,
          type: 'giris',
          qty: i.qty,
          note: `Sipariş ${sNo(o)} geldi`,
          date,
          by: actor
        }))]
      }));
      toast(`${sNo(o)} stoğa işlendi`);
    };
    const cancel = o => set(d => ({
      ...d,
      orders: d.orders.map(x => x.id === o.id ? {
        ...x,
        status: 'iptal',
        arrivedAt: new Date().toISOString(),
        arrivedBy: actor
      } : x)
    }));
    const list = db.materials.filter(m => tracks(m) && (cat === 'all' || m.catId === cat));
    const doAct = m => {
      const q = pfi(f.qty);
      if (q <= 0) {
        toast('Miktar gir');
        return;
      }
      const type = act.t === 'in' ? 'giris' : f.kind;
      set(d => ({
        ...d,
        materials: d.materials.map(x => x.id === m.id ? {
          ...x,
          stock: Math.max(0, Math.round((x.stock + (act.t === 'in' ? q : -q)) * 1000) / 1000)
        } : x),
        stockLogs: [...d.stockLogs, {
          id: uid(),
          mid: m.id,
          type,
          qty: q,
          note: f.note.trim() || (type === 'giris' ? 'Mal alındı' : type === 'fire' ? 'Fire' : 'Manuel çıkış'),
          date: new Date().toISOString(),
          by: actor
        }]
      }));
      toast(`${m.name}: ${act.t === 'in' ? '+' : '−'}${num(q)} ${unitOf(m)}`);
      setAct(null);
      setF({
        qty: '',
        note: '',
        kind: 'fire'
      });
    };
    const logs = db.stockLogs.filter(l => {
      const d = new Date(l.date);
      return d.getFullYear() === ym[0] && d.getMonth() === ym[1];
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
    const sum = {};
    logs.forEach(l => {
      const s = sum[l.mid] = sum[l.mid] || {
        in: 0,
        out: 0
      };
      if (l.type === 'giris') s.in += l.qty;else s.out += l.qty;
    });
    const shift = k => setYm(([y, mm]) => {
      mm += k;
      if (mm < 0) {
        mm = 11;
        y--;
      }
      if (mm > 11) {
        mm = 0;
        y++;
      }
      return [y, mm];
    });
    const TYPE = {
      giris: ['Alındı', 'text-igreenT'],
      cikis: ['İşte kullanıldı', 'text-ired'],
      fire: ['Fire', 'text-iorangeT'],
      manuel: ['Manuel çıkış', 'text-ired']
    };
    const [tab, setTab] = useState(intent && intent.tab ? intent.tab : 'stok');
    const [arr, setArr] = useState(null);
    const [inv, setInv] = useState('');
    const [dsid, setDsid] = useState('');
    const supOf = o => db.suppliers.find(x => x.id === o.sid) || db.suppliers[0] || null;
    const [openId, setOpenId] = useState(null);
    useEffect(() => {
      if (intent && intent.tab) {
        setTab(intent.tab);
        clearIntent && clearIntent();
      }
    }, [intent]);
    const goOrder = () => {
      setTab('siparis');
      if (!draft) startDraft();
    };
    const tabs = [['stok', 'Stok'], ['siparis', 'Siparişler' + (pending.length ? ` (${pending.length})` : '')], ...(role === 'isveren' ? [['hareket', 'Hareketler']] : [])];
    const stockCats = db.categories.filter(c => db.materials.some(m => m.catId === c.id && tracks(m)));
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement(Title, null, "Stok"), React.createElement(Seg, {
      items: tabs,
      value: tab,
      onChange: t => {
        setTab(t);
        setOpenId(null);
        setAct(null);
      }
    }), tab === 'stok' && React.createElement(React.Fragment, null, crit.length > 0 && React.createElement("button", {
      type: "button",
      onClick: goOrder,
      className: "w-full card p-3.5 flex items-center gap-3 text-left active:bg-fill"
    }, React.createElement("span", {
      className: "w-9 h-9 rounded-[10px] bg-iorange text-white grid place-items-center flex-none"
    }, React.createElement(Ic, {
      n: "PackageX",
      s: 20
    })), React.createElement("span", {
      className: "flex-1"
    }, React.createElement("span", {
      className: "block font-semibold text-[17px]"
    }, crit.length, " \xFCr\xFCn azald\u0131"), React.createElement("span", {
      className: "block text-[14px] text-label2"
    }, "Sipari\u015F listesini haz\u0131rla")), React.createElement(Ic, {
      n: "ChevronRight",
      s: 18,
      className: "text-[#c7c7cc]"
    })), stockCats.length > 1 && React.createElement(Seg, {
      items: [['all', 'Tümü'], ...stockCats.map(c => [c.id, c.name])],
      value: cat,
      onChange: setCat
    }), list.length === 0 ? React.createElement(Card, null, React.createElement(Empty, null, "Sto\u011Fu takip edilen \xFCr\xFCn yok. \xDCr\xFCnleri Ayarlar'dan ekleyebilirsin.")) : React.createElement("div", {
      className: "card overflow-hidden"
    }, list.map((m, i) => {
      const pct = Math.min(100, m.stock / m.max * 100);
      const low = m.stock <= m.critical;
      const isOpen = openId === m.id;
      return React.createElement("div", {
        key: m.id,
        className: i ? 'border-t border-sep' : ''
      }, React.createElement("button", {
        type: "button",
        className: "w-full text-left px-4 py-3 active:bg-fill",
        onClick: () => {
          setOpenId(isOpen ? null : m.id);
          setAct(null);
          setF({
            qty: '',
            note: '',
            kind: 'fire'
          });
        },
        "aria-expanded": isOpen
      }, React.createElement("div", {
        className: "flex items-baseline justify-between gap-3"
      }, React.createElement("span", {
        className: "font-medium text-[16px] leading-tight"
      }, m.name, low && React.createElement("span", {
        className: "ml-2 text-[12px] font-bold text-iorangeT nw"
      }, "AZALDI")), React.createElement("span", {
        className: 'tnum nw font-semibold text-[17px] ' + (low ? 'text-iorangeT' : '')
      }, num(m.stock), " ", React.createElement("span", {
        className: "text-label2 font-normal text-[14px]"
      }, unitOf(m)))), React.createElement("div", {
        className: "mt-2 h-1.5 rounded-full bg-fill overflow-hidden"
      }, React.createElement("div", {
        className: 'h-full rounded-full ' + (low ? 'bg-iorange' : 'bg-tint'),
        style: {
          width: pct + '%'
        }
      }))), isOpen && React.createElement("div", {
        className: "px-4 pb-4 space-y-2 bg-[#fafafa]"
      }, React.createElement("p", {
        className: "text-[13px] text-label2 pt-2"
      }, m.barLen ? `≈ ${num(m.stock / m.barLen, 1)} boy · ` : '', "Kritik e\u015Fik ", num(m.critical), " \xB7 Kapasite ", num(m.max), " ", unitOf(m)), !act ? React.createElement("div", {
        className: "grid grid-cols-2 gap-2"
      }, React.createElement("button", {
        type: "button",
        className: "btn bg-igreen text-white",
        onClick: () => setAct({
          id: m.id,
          t: 'in'
        })
      }, React.createElement(Ic, {
        n: "Plus"
      }), "Mal Geldi"), React.createElement("button", {
        type: "button",
        className: "btn bg-fill text-ired",
        onClick: () => setAct({
          id: m.id,
          t: 'out'
        })
      }, React.createElement(Ic, {
        n: "Minus"
      }), "Fire / \xC7\u0131k\u0131\u015F")) : React.createElement("div", {
        className: "space-y-2"
      }, act.t === 'out' && React.createElement(Seg, {
        items: [['fire', 'Fire'], ['manuel', 'Manuel çıkış']],
        value: f.kind,
        onChange: k => setF(s => ({
          ...s,
          kind: k
        }))
      }), React.createElement("div", {
        className: "grid grid-cols-[8rem_1fr] gap-2"
      }, React.createElement(Field, {
        label: `Miktar (${unitOf(m)})`
      }, React.createElement("input", {
        id: 'sq-' + m.id,
        className: "field tnum !bg-white",
        inputMode: "decimal",
        value: f.qty,
        onChange: e => setF(s => ({
          ...s,
          qty: e.target.value
        })),
        autoFocus: true
      })), React.createElement(Field, {
        label: "Not (iste\u011Fe ba\u011Fl\u0131)"
      }, React.createElement("input", {
        id: 'sn-' + m.id,
        className: "field !bg-white",
        value: f.note,
        onChange: e => setF(s => ({
          ...s,
          note: e.target.value
        }))
      }))), m.barLen && React.createElement("div", {
        className: "flex gap-2 flex-wrap"
      }, [1, 5, 10].map(b => React.createElement("button", {
        key: b,
        type: "button",
        className: "chip",
        onClick: () => setF(s => ({
          ...s,
          qty: String(b * m.barLen)
        }))
      }, b, " boy"))), React.createElement("div", {
        className: "flex gap-2"
      }, React.createElement("button", {
        type: "button",
        className: 'btn flex-1 text-white ' + (act.t === 'in' ? 'bg-igreen' : 'bg-ired'),
        onClick: () => doAct(m)
      }, React.createElement(Ic, {
        n: "Check"
      }), "Kaydet"), React.createElement("button", {
        type: "button",
        className: "btn bg-fill",
        onClick: () => setAct(null)
      }, "Vazge\xE7")))));
    }))), tab === 'siparis' && React.createElement(React.Fragment, null, !draft && React.createElement("button", {
      type: "button",
      className: "btn w-full bg-tint text-white",
      onClick: startDraft
    }, React.createElement(Ic, {
      n: "ShoppingCart"
    }), "Yeni Sipari\u015F Haz\u0131rla"), draft && React.createElement(Card, {
      className: "space-y-3"
    }, React.createElement(H2, {
      icon: "ShoppingCart",
      tone: "bg-iorange",
      right: React.createElement("button", {
        type: "button",
        "aria-label": "Kapat",
        className: "w-10 h-10 grid place-items-center text-label2",
        onClick: () => setDraft(null)
      }, React.createElement(Ic, {
        n: "X"
      }))
    }, "Sipari\u015F Listesi"), draft.length === 0 && React.createElement(Empty, null, "Azalan \xFCr\xFCn yok; listeye \xFCr\xFCn ekle."), draft.map((i, k) => {
      const m = matOf(db, i.mid);
      return m && React.createElement("div", {
        key: i.mid,
        className: "flex items-center gap-2"
      }, React.createElement("span", {
        className: "flex-1 font-medium"
      }, m.name), React.createElement("input", {
        "aria-label": m.name + ' miktar',
        className: "field tnum !w-24 text-right",
        inputMode: "decimal",
        value: i.v,
        onChange: e => setDraft(dr => dr.map((x, j) => j === k ? {
          ...x,
          v: e.target.value
        } : x))
      }), React.createElement("span", {
        className: "w-12 text-label2 text-[14px]"
      }, m.barLen ? 'boy' : unitOf(m)), React.createElement("button", {
        type: "button",
        "aria-label": "Listeden \xE7\u0131kar",
        className: "w-9 h-9 grid place-items-center text-[#c7c7cc] hover:text-ired",
        onClick: () => setDraft(dr => dr.filter((_, j) => j !== k))
      }, React.createElement(Ic, {
        n: "MinusCircle",
        s: 20
      })));
    }), React.createElement("div", {
      className: "flex gap-2"
    }, React.createElement("select", {
      "aria-label": "\xDCr\xFCn ekle",
      className: "field flex-1",
      value: addMid,
      onChange: e => setAddMid(e.target.value)
    }, React.createElement("option", {
      value: ""
    }, "+ \xDCr\xFCn ekle\u2026"), db.materials.filter(m => tracks(m) && !draft.some(i => i.mid === m.id)).map(m => React.createElement("option", {
      key: m.id,
      value: m.id
    }, m.name))), React.createElement("button", {
      type: "button",
      className: "btn bg-fill text-tint",
      disabled: !addMid,
      onClick: () => {
        const m = matOf(db, addMid);
        if (m) setDraft(dr => [...dr, {
          mid: m.id,
          v: m.barLen ? '1' : '10'
        }]);
        setAddMid('');
      }
    }, "Ekle")), db.suppliers.length > 1 && React.createElement(Field, {
      label: "Hangi toptanc\u0131ya?"
    }, React.createElement("select", {
      className: "field",
      value: dsid || db.suppliers[0].id,
      onChange: e => setDsid(e.target.value)
    }, db.suppliers.map(x => React.createElement("option", {
      key: x.id,
      value: x.id
    }, x.name)))), React.createElement("button", {
      type: "button",
      className: "btn w-full bg-iorange text-white",
      onClick: saveDraft
    }, React.createElement(Ic, {
      n: "Check"
    }), "Sipari\u015Fi Olu\u015Ftur")), pending.length > 0 && React.createElement(SecHead, null, "Yolda"), pending.map(o => React.createElement(Card, {
      key: o.id,
      className: "space-y-2"
    }, React.createElement("div", {
      className: "flex items-baseline justify-between gap-2"
    }, React.createElement("b", {
      className: "text-[18px]"
    }, sNo(o)), React.createElement("span", {
      className: "text-[13px] text-label2"
    }, supOf(o) ? supOf(o).name + ' · ' : '', fDate(o.createdAt))), React.createElement("ul", {
      className: "text-[15px] divide-y divide-sep"
    }, o.items.map((i, k) => {
      const m = matOf(db, i.mid);
      return m && React.createElement("li", {
        key: k,
        className: "flex justify-between gap-3 py-1.5"
      }, React.createElement("span", null, m.name), React.createElement("span", {
        className: "tnum nw font-semibold"
      }, qtyTxt(m, i.qty)));
    })), React.createElement("div", {
      className: "grid grid-cols-2 gap-2 pt-1"
    }, React.createElement("a", {
      href: waLink((supOf(o) || {}).phone || db.settings.supplier, orderText(o)),
      target: "_blank",
      rel: "noopener",
      className: "btn bg-fill text-igreenT"
    }, React.createElement(Ic, {
      n: "MessageCircle"
    }), "WhatsApp"), React.createElement("button", {
      type: "button",
      className: "btn bg-igreen text-white",
      onClick: () => {
        if (role === 'isveren') {
          setArr(o.id);
          setInv('');
        } else arrive(o, 0);
      }
    }, React.createElement(Ic, {
      n: "PackageCheck"
    }), "Geldi")), arr === o.id && React.createElement("div", {
      className: "space-y-2 pt-1"
    }, React.createElement(Field, {
      label: 'Fatura tutarı (₺) — ' + ((supOf(o) || {}).name || 'toptancı') + ' borcuna yazılır, boş bırakılabilir'
    }, React.createElement("input", {
      className: "field tnum",
      inputMode: "decimal",
      autoFocus: true,
      value: inv,
      onChange: e => setInv(e.target.value)
    })), React.createElement("div", {
      className: "flex gap-2"
    }, React.createElement("button", {
      type: "button",
      className: "btn flex-1 bg-igreen text-white",
      onClick: () => {
        arrive(o, pfi(inv));
        setArr(null);
      }
    }, React.createElement(Ic, {
      n: "Check"
    }), "Sto\u011Fa \u0130\u015Fle"), React.createElement("button", {
      type: "button",
      className: "btn bg-fill",
      onClick: () => setArr(null)
    }, "Vazge\xE7"))), role === 'isveren' && React.createElement("div", {
      className: "text-center"
    }, React.createElement(Confirm, {
      className: "text-ired text-[15px] min-h-[36px]",
      label: "Sipari\u015Fi iptal et",
      ask: "\u0130ptal edilsin mi?",
      onYes: () => cancel(o)
    })))), !pending.length && !draft && React.createElement("p", {
      className: "text-center text-label2 text-[15px]"
    }, "Yolda sipari\u015F yok."), past.length > 0 && React.createElement(Fold, {
      icon: "History",
      tone: "bg-[#8e8e93]",
      title: "Ge\xE7mi\u015F sipari\u015Fler",
      right: past.length
    }, React.createElement("ul", {
      className: "divide-y divide-sep"
    }, past.slice(0, 20).map(o => React.createElement("li", {
      key: o.id,
      className: "py-2 text-[15px]"
    }, React.createElement("b", null, sNo(o)), " \xB7 ", o.status === 'geldi' ? React.createElement("span", {
      className: "text-igreenT"
    }, "Geldi ", fDate(o.arrivedAt), " (", who(db, o.arrivedBy), ")") : React.createElement("span", {
      className: "text-ired"
    }, "\u0130ptal"), React.createElement("span", {
      className: "block text-label2 text-[14px]"
    }, o.items.map(i => {
      const m = matOf(db, i.mid);
      return m ? `${m.name} ${qtyTxt(m, i.qty)}` : '';
    }).join(' · ')))))), React.createElement("p", {
      className: "text-[13px] text-label2 text-center"
    }, db.suppliers.length ? 'Toptancı: ' + db.suppliers.map(x => x.name).join(', ') : 'Toptancı eklenmemiş' + (role === 'isveren' ? ' (Hesaplar › Toptancılar)' : ''))), tab === 'hareket' && React.createElement(Card, null, React.createElement("div", {
      className: "flex items-center justify-between gap-2 mb-3"
    }, React.createElement("button", {
      type: "button",
      "aria-label": "\xD6nceki ay",
      className: "w-11 h-11 grid place-items-center rounded-full text-tint hover:bg-fill",
      onClick: () => shift(-1)
    }, React.createElement(Ic, {
      n: "ChevronLeft",
      s: 22
    })), React.createElement("span", {
      className: "font-semibold text-[17px] nw"
    }, AY[ym[1]], " ", ym[0]), React.createElement("button", {
      type: "button",
      "aria-label": "Sonraki ay",
      className: "w-11 h-11 grid place-items-center rounded-full text-tint hover:bg-fill",
      onClick: () => shift(1)
    }, React.createElement(Ic, {
      n: "ChevronRight",
      s: 22
    }))), Object.keys(sum).length === 0 ? React.createElement(Empty, null, "Bu ay stok hareketi yok.") : React.createElement("ul", {
      className: "divide-y divide-sep"
    }, Object.entries(sum).map(([id, s]) => {
      const m = matOf(db, id);
      if (!m) return null;
      return React.createElement("li", {
        key: id,
        className: "py-2 flex justify-between gap-3"
      }, React.createElement("span", {
        className: "font-medium"
      }, m.name), React.createElement("span", {
        className: "text-right tnum nw text-[15px]"
      }, s.in ? React.createElement("span", {
        className: "text-igreenT"
      }, "+", num(s.in), " ") : null, s.out ? React.createElement("span", {
        className: "text-ired"
      }, "\u2212", num(s.out), " ") : null, React.createElement("span", {
        className: "text-label2"
      }, unitOf(m))));
    })), logs.length > 0 && React.createElement("details", {
      className: "mt-3"
    }, React.createElement("summary", {
      className: "text-tint font-semibold py-2"
    }, "T\xFCm hareketler (", logs.length, ")"), React.createElement("ul", {
      className: "divide-y divide-sep"
    }, logs.slice(0, 80).map(l => {
      const m = matOf(db, l.mid);
      const t = TYPE[l.type] || TYPE.cikis;
      return React.createElement("li", {
        key: l.id,
        className: "py-2 flex justify-between gap-3"
      }, React.createElement("span", null, React.createElement("span", {
        className: "block font-medium"
      }, m ? m.name : 'Silinmiş ürün'), React.createElement("span", {
        className: "block text-[13px] text-label2"
      }, fDT(l.date), " \xB7 ", who(db, l.by), " \xB7 ", l.note)), React.createElement("span", {
        className: 'text-right font-semibold tnum nw ' + t[1]
      }, l.type === 'giris' ? '+' : '−', num(l.qty), " ", m ? unitOf(m) : ''));
    })))));
  }
  function PriceBoard({
    db,
    set,
    toast
  }) {
    const cats = db.categories.filter(c => db.materials.some(m => m.catId === c.id));
    const [cat, setCat] = useState(cats[0]?.id || '');
    const [ed, setEd] = useState(null);
    const [v, setV] = useState({
      p: '',
      k: ''
    });
    const cur = cats.find(c => c.id === cat) ? cat : cats[0]?.id || '';
    const rows = db.materials.filter(m => m.catId === cur);
    const start = m => {
      setEd(m.id);
      setV({
        p: numF(m.price, 2),
        k: m.priceKg ? numF(m.priceKg, 2) : ''
      });
    };
    const ok = m => {
      const p = pfi(v.p);
      if (p <= 0) {
        toast('Geçerli fiyat gir');
        return;
      }
      set(d => ({
        ...d,
        materials: d.materials.map(x => x.id === m.id ? {
          ...x,
          price: p,
          ...(x.priceKg ? {
            priceKg: pfi(v.k) || x.priceKg
          } : {})
        } : x)
      }));
      setEd(null);
      toast(m.name + ' fiyatı güncellendi');
    };
    if (!cats.length) return null;
    return React.createElement(Card, null, React.createElement(H2, {
      icon: "Tags",
      tone: "bg-[#ff2d55]"
    }, "Fiyat Listesi"), React.createElement(Seg, {
      items: cats.map(c => [c.id, c.name]),
      value: cur,
      onChange: k => {
        setCat(k);
        setEd(null);
      }
    }), React.createElement("ul", {
      className: "mt-3 divide-y divide-sep"
    }, rows.map(m => React.createElement("li", {
      key: m.id,
      className: "py-2.5"
    }, ed === m.id ? React.createElement("div", {
      className: "space-y-2"
    }, React.createElement("p", {
      className: "font-semibold"
    }, m.name), React.createElement("div", {
      className: "flex flex-wrap gap-2 items-end"
    }, React.createElement(Field, {
      label: '₺/' + unitOf(m),
      className: "w-32"
    }, React.createElement("input", {
      id: 'p-' + m.id,
      className: "field tnum",
      inputMode: "decimal",
      value: v.p,
      onChange: e => setV(s => ({
        ...s,
        p: e.target.value
      })),
      autoFocus: true
    })), m.priceKg && React.createElement(Field, {
      label: "\u20BA/kg",
      className: "w-32"
    }, React.createElement("input", {
      id: 'pk-' + m.id,
      className: "field tnum",
      inputMode: "decimal",
      value: v.k,
      onChange: e => setV(s => ({
        ...s,
        k: e.target.value
      }))
    })), React.createElement("button", {
      type: "button",
      className: "btn bg-igreen text-white",
      onClick: () => ok(m)
    }, React.createElement(Ic, {
      n: "Check"
    }), "Kaydet"), React.createElement("button", {
      type: "button",
      className: "btn bg-fill",
      onClick: () => setEd(null)
    }, "\u0130ptal"))) : React.createElement("div", {
      className: "flex items-center gap-3"
    }, React.createElement("span", {
      className: "flex-1 font-medium text-[16px] leading-tight"
    }, m.name, (m.kgm || m.barLen || !tracks(m)) && React.createElement("span", {
      className: "block text-[13px] font-normal text-label2"
    }, [m.kgm && num(m.kgm) + ' kg/m', m.barLen && num(m.barLen) + ' m boy', !tracks(m) && 'hizmet'].filter(Boolean).join(' · '))), React.createElement("span", {
      className: "text-right tnum"
    }, React.createElement("b", {
      className: "nw text-[17px]"
    }, tl(m.price)), React.createElement("span", {
      className: "text-label2 text-sm"
    }, "/", unitOf(m)), m.priceKg && React.createElement("span", {
      className: "block text-sm text-label2 nw"
    }, tl(m.priceKg), "/kg")), React.createElement("button", {
      type: "button",
      "aria-label": m.name + ' fiyatını düzenle',
      className: "w-10 h-10 rounded-full grid place-items-center text-tint hover:bg-fill flex-none",
      onClick: () => start(m)
    }, React.createElement(Ic, {
      n: "Pencil",
      s: 18
    })))))));
  }
  function ItemForm({
    db,
    init,
    onSave,
    onCancel
  }) {
    const sv = x => x == null || x === '' ? '' : String(x).replace('.', ',');
    const [f, setF] = useState(() => init ? {
      catId: init.catId,
      name: init.name,
      unit: init.unit,
      price: sv(init.price),
      cost: sv(init.cost),
      priceKg: sv(init.priceKg),
      kgm: sv(init.kgm),
      barLen: sv(init.barLen),
      track: tracks(init),
      stock: sv(init.stock),
      critical: sv(init.critical),
      max: sv(init.max)
    } : {
      catId: db.categories[0]?.id || '',
      name: '',
      unit: 'adet',
      price: '',
      cost: '',
      priceKg: '',
      kgm: '',
      barLen: '',
      track: true,
      stock: '0',
      critical: '5',
      max: '50'
    });
    const u = (k, v) => setF(s => ({
      ...s,
      [k]: v
    }));
    const submit = e => {
      e.preventDefault();
      if (!f.name.trim() || pfi(f.price) <= 0 || !f.catId) {
        onSave(null, 'Kategori, ad ve fiyat gerekli');
        return;
      }
      const o = {
        id: init?.id || 'm' + uid(),
        catId: f.catId,
        name: f.name.trim(),
        unit: f.unit,
        price: pfi(f.price),
        track: f.track,
        stock: init ? init.stock : f.track ? pfi(f.stock) : 0,
        critical: f.track ? pfi(f.critical) : 0,
        max: f.track ? Math.max(1, pfi(f.max)) : 1
      };
      if (pfi(f.cost)) o.cost = pfi(f.cost);
      if (f.unit === 'm') {
        if (pfi(f.barLen)) o.barLen = pfi(f.barLen);
        if (pfi(f.kgm)) o.kgm = pfi(f.kgm);
        if (pfi(f.kgm) && pfi(f.priceKg)) o.priceKg = pfi(f.priceKg);
      }
      onSave(o);
    };
    const ul = (UNITS[f.unit] || [''])[0];
    return React.createElement("form", {
      onSubmit: submit,
      className: "space-y-3"
    }, React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: "Kategori"
    }, React.createElement("select", {
      className: "field",
      value: f.catId,
      onChange: e => u('catId', e.target.value)
    }, db.categories.map(c => React.createElement("option", {
      key: c.id,
      value: c.id
    }, c.name)))), React.createElement(Field, {
      label: "Birim / hesap t\xFCr\xFC"
    }, React.createElement("select", {
      className: "field",
      value: f.unit,
      onChange: e => {
        const v = e.target.value;
        setF(s => ({
          ...s,
          unit: v,
          track: v === 'saat' ? false : s.track
        }));
      }
    }, Object.entries(UNITS).map(([k, [l, n]]) => React.createElement("option", {
      key: k,
      value: k
    }, n))))), React.createElement(Field, {
      label: "\xDCr\xFCn / hizmet ad\u0131"
    }, React.createElement("input", {
      className: "field",
      value: f.name,
      onChange: e => u('name', e.target.value),
      placeholder: "\xD6rn: 18mm MDF Lam, Priz, Montaj i\u015F\xE7ili\u011Fi"
    })), React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: `Satış fiyatı (₺/${ul})`
    }, React.createElement("input", {
      className: "field tnum",
      inputMode: "decimal",
      value: f.price,
      onChange: e => u('price', e.target.value)
    })), React.createElement(Field, {
      label: `Alış fiyatı (₺/${ul}) – kâr için`
    }, React.createElement("input", {
      className: "field tnum",
      inputMode: "decimal",
      placeholder: "iste\u011Fe ba\u011Fl\u0131",
      value: f.cost,
      onChange: e => u('cost', e.target.value)
    }))), f.unit === 'm' && React.createElement("div", {
      className: "grid grid-cols-3 gap-3"
    }, React.createElement(Field, {
      label: "Standart boy (m)"
    }, React.createElement("input", {
      className: "field tnum",
      inputMode: "decimal",
      placeholder: "\xF6rn 6",
      value: f.barLen,
      onChange: e => u('barLen', e.target.value)
    })), React.createElement(Field, {
      label: "A\u011F\u0131rl\u0131k (kg/m)"
    }, React.createElement("input", {
      className: "field tnum",
      inputMode: "decimal",
      placeholder: "iste\u011Fe ba\u011Fl\u0131",
      value: f.kgm,
      onChange: e => u('kgm', e.target.value)
    })), React.createElement(Field, {
      label: "Fiyat (\u20BA/kg)"
    }, React.createElement("input", {
      className: "field tnum",
      inputMode: "decimal",
      placeholder: "iste\u011Fe ba\u011Fl\u0131",
      value: f.priceKg,
      onChange: e => u('priceKg', e.target.value)
    }))), React.createElement("div", {
      className: "flex items-center gap-3"
    }, React.createElement("button", {
      type: "button",
      role: "switch",
      "aria-checked": f.track,
      className: "sw",
      onClick: () => u('track', !f.track),
      "aria-label": "Stok takibi"
    }), React.createElement("span", {
      className: "font-medium"
    }, "Sto\u011Funu takip et ", React.createElement("span", {
      className: "text-label2"
    }, "(hizmet ve i\u015F\xE7ilikte kapal\u0131)"))), f.track && React.createElement("div", {
      className: "grid grid-cols-3 gap-3"
    }, !init && React.createElement(Field, {
      label: `Mevcut stok (${ul})`
    }, React.createElement("input", {
      className: "field tnum",
      inputMode: "decimal",
      value: f.stock,
      onChange: e => u('stock', e.target.value)
    })), React.createElement(Field, {
      label: "Kritik e\u015Fik"
    }, React.createElement("input", {
      className: "field tnum",
      inputMode: "decimal",
      value: f.critical,
      onChange: e => u('critical', e.target.value)
    })), React.createElement(Field, {
      label: "Raf kapasitesi"
    }, React.createElement("input", {
      className: "field tnum",
      inputMode: "decimal",
      value: f.max,
      onChange: e => u('max', e.target.value)
    }))), init && f.track && React.createElement("p", {
      className: "text-[13px] text-label2"
    }, "Stok miktar\u0131 Stok ekran\u0131ndan \"Mal Al\u0131nd\u0131 / Fire\" ile de\u011Fi\u015Fir."), React.createElement("div", {
      className: "flex gap-2"
    }, React.createElement("button", {
      type: "submit",
      className: "btn bg-tint text-white flex-1"
    }, React.createElement(Ic, {
      n: "Check"
    }), init ? 'Kaydet' : 'Ekle'), onCancel && React.createElement("button", {
      type: "button",
      className: "btn bg-fill",
      onClick: onCancel
    }, "Vazge\xE7")));
  }
  function Catalog({
    db,
    set,
    toast
  }) {
    const [adding, setAdding] = useState(false);
    const [ed, setEd] = useState(null);
    const [newCat, setNewCat] = useState('');
    const [tpl, setTpl] = useState('');
    const saveItem = (o, err) => {
      if (!o) {
        toast(err);
        return;
      }
      const exists = db.materials.some(m => m.id === o.id);
      set(d => ({
        ...d,
        materials: exists ? d.materials.map(m => m.id === o.id ? o : m) : [...d.materials, o]
      }));
      toast(o.name + (exists ? ' güncellendi' : ' eklendi'));
      setAdding(false);
      setEd(null);
    };
    const addCat = e => {
      e.preventDefault();
      const n = newCat.trim();
      if (!n) return;
      if (db.categories.some(c => c.name.toLocaleLowerCase('tr') === n.toLocaleLowerCase('tr'))) {
        toast('Bu kategori zaten var');
        return;
      }
      set(d => ({
        ...d,
        categories: [...d.categories, {
          id: 'k' + uid(),
          name: n
        }]
      }));
      setNewCat('');
      toast(n + ' kategorisi eklendi');
    };
    const importTpl = () => {
      const t = TPL.find(x => x.id === tpl);
      if (!t) return;
      let added = 0;
      set(d => {
        const cats = [...d.categories];
        const map = t.cats.map(([, name]) => {
          let c = cats.find(x => x.name.toLocaleLowerCase('tr') === name.toLocaleLowerCase('tr'));
          if (!c) {
            c = {
              id: 'k' + uid(),
              name
            };
            cats.push(c);
          }
          return c;
        });
        const mats = [...d.materials];
        t.items.forEach(r => {
          if (mats.some(m => m.name.toLocaleLowerCase('tr') === r[1].toLocaleLowerCase('tr'))) return;
          mats.push(mkItem(r, map, 'm' + uid()));
          added++;
        });
        return {
          ...d,
          categories: cats,
          materials: mats
        };
      });
      setTimeout(() => toast(`${t.name} şablonundan ${added} kalem eklendi`), 0);
      setTpl('');
    };
    return React.createElement(Card, {
      className: "space-y-4"
    }, React.createElement(H2, {
      icon: "Package",
      tone: "bg-igreen",
      right: !adding && React.createElement("button", {
        type: "button",
        className: "chip !bg-tint !text-white flex items-center gap-1",
        onClick: () => {
          setAdding(true);
          setEd(null);
        }
      }, React.createElement(Ic, {
        n: "Plus",
        s: 16
      }), "\xDCr\xFCn / Hizmet")
    }, "\xDCr\xFCnler & Hizmetler"), adding && React.createElement("div", {
      className: "rounded-xl bg-grouped p-3"
    }, React.createElement(ItemForm, {
      db: db,
      onSave: saveItem,
      onCancel: () => setAdding(false)
    })), db.categories.map(c => {
      const items = db.materials.filter(m => m.catId === c.id);
      return React.createElement("div", {
        key: c.id
      }, React.createElement("div", {
        className: "flex items-center gap-2 mb-1"
      }, React.createElement("input", {
        "aria-label": "Kategori ad\u0131",
        className: "field !bg-transparent !px-1 !min-h-[36px] font-bold text-[17px] flex-1",
        defaultValue: c.name,
        onBlur: e => {
          const v = e.target.value.trim();
          if (v && v !== c.name) set(d => ({
            ...d,
            categories: d.categories.map(x => x.id === c.id ? {
              ...x,
              name: v
            } : x)
          }));
        }
      }), React.createElement("span", {
        className: "text-[13px] text-label2 nw"
      }, items.length, " kalem"), items.length === 0 && React.createElement(Confirm, {
        className: "w-9 h-9 grid place-items-center text-[#c7c7cc] hover:text-ired",
        icon: "Trash2",
        label: "",
        aria: c.name + ' kategorisini sil',
        ask: "Silinsin mi?",
        onYes: () => set(d => ({
          ...d,
          categories: d.categories.filter(x => x.id !== c.id)
        }))
      })), items.length > 0 && React.createElement("ul", {
        className: "rounded-xl bg-grouped divide-y divide-sep"
      }, items.map(m => React.createElement("li", {
        key: m.id,
        className: "px-3 py-2"
      }, ed === m.id ? React.createElement("div", {
        className: "py-1"
      }, React.createElement(ItemForm, {
        db: db,
        init: m,
        onSave: saveItem,
        onCancel: () => setEd(null)
      }), React.createElement("div", {
        className: "mt-2 text-right"
      }, React.createElement(Confirm, {
        className: "text-ired font-semibold text-[15px]",
        label: "Bu kalemi sil",
        ask: "Silinsin mi?",
        onYes: () => {
          set(d => ({
            ...d,
            materials: d.materials.filter(x => x.id !== m.id)
          }));
          setEd(null);
          toast(m.name + ' silindi');
        }
      }))) : React.createElement("button", {
        type: "button",
        className: "w-full text-left flex items-center gap-3 min-h-[40px]",
        onClick: () => {
          setEd(m.id);
          setAdding(false);
        }
      }, React.createElement("span", {
        className: "flex-1"
      }, React.createElement("span", {
        className: "block font-medium"
      }, m.name), React.createElement("span", {
        className: "block text-[13px] text-label2"
      }, tl(m.price), "/", unitOf(m), m.cost ? ' · alış ' + tl(m.cost) : '', tracks(m) ? ` · stok ${qtyTxt(m, m.stock)} · eşik ${num(m.critical)}` : ' · hizmet')), React.createElement(Ic, {
        n: "ChevronRight",
        s: 18,
        className: "text-[#c7c7cc]"
      }))))));
    }), React.createElement("form", {
      onSubmit: addCat,
      className: "flex gap-2 pt-2 border-t border-sep"
    }, React.createElement("input", {
      id: "new-cat",
      className: "field flex-1",
      placeholder: "Yeni kategori ad\u0131 (\xF6rn: Kap\u0131 Kollar\u0131)",
      value: newCat,
      onChange: e => setNewCat(e.target.value)
    }), React.createElement("button", {
      type: "submit",
      className: "btn bg-fill text-tint"
    }, "Kategori Ekle")), React.createElement("div", {
      className: "flex gap-2"
    }, React.createElement("select", {
      "aria-label": "Sekt\xF6r \u015Fablonu",
      className: "field flex-1",
      value: tpl,
      onChange: e => setTpl(e.target.value)
    }, React.createElement("option", {
      value: ""
    }, "Haz\u0131r \u015Fablondan \xFCr\xFCn ekle\u2026"), TPL.filter(t => t.items.length).map(t => React.createElement("option", {
      key: t.id,
      value: t.id
    }, t.name, " (", t.items.length, " kalem)"))), React.createElement("button", {
      type: "button",
      className: "btn bg-fill text-tint",
      disabled: !tpl,
      onClick: importTpl
    }, "Ekle")), React.createElement("p", {
      className: "text-[13px] text-label2"
    }, "\u015Eablon fiyatlar\u0131 \xF6rnektir; kendi fiyatlar\u0131nla g\xFCncelle. Ayn\u0131 adl\u0131 kalemler tekrar eklenmez."));
  }
  function Settings({
    db,
    set,
    setAll,
    toast,
    intent,
    clearIntent
  }) {
    const [page, setPage] = useState(intent && intent.page || null);
    useEffect(() => {
      if (intent && intent.page) {
        setPage(intent.page);
        clearIntent();
      }
    }, [intent]);
    const markBk = () => set(d => ({
      ...d,
      settings: {
        ...d.settings,
        lastBackup: new Date().toISOString()
      }
    }));
    const [s, setS] = useState(db.settings);
    const [pin, setPin] = useState('');
    const [newU, setNewU] = useState('');
    const [showJson, setShowJson] = useState(false);
    const [paste, setPaste] = useState('');
    const [pending, setPending] = useState(null);
    const json = useMemo(() => JSON.stringify({
      app: 'atolye-defteri',
      version: 3,
      exportedAt: new Date().toISOString(),
      ...db
    }, null, 1), [db, showJson]);
    const fname = `${(db.settings.shop || 'atolye').replace(/[^\wçğıöşüÇĞİÖŞÜ-]+/g, '-').slice(0, 40)}-yedek-${dKey(new Date())}.json`;
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(json);
        toast('Yedek panoya kopyalandı');
        markBk();
      } catch (e) {
        toast('Kopyalanamadı; metni seçip elle kopyala');
      }
    };
    const dl = async () => {
      let dn = null;
      try {
        dn = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
      } catch (e) {}
      if (dn) {
        try {
          await dn.save({
            filename: fname,
            data: json
          });
          toast('Yedek dosyası kaydedildi');
          markBk();
        } catch (e) {
          toast(e && e.code === 'declined' ? 'İndirme iptal edildi' : 'İndirilemedi; "Yedeği Göster" ile kopyala');
        }
        return;
      }
      try {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([json], {
          type: 'application/json'
        }));
        a.download = fname;
        document.body.appendChild(a);
        a.click();
        a.remove();
        toast('Yedek dosyası indirildi');
        markBk();
      } catch (e) {
        toast('İndirilemedi; "Yedeği Göster" ile kopyala');
      }
    };
    const parse = txt => {
      try {
        const d = JSON.parse(txt);
        if (!d || !Array.isArray(d.materials) || !Array.isArray(d.customers)) throw 0;
        setPending(migrate(d));
      } catch (e) {
        toast('Geçersiz yedek dosyası');
      }
    };
    const file = e => {
      const fl = e.target.files[0];
      if (!fl) return;
      const r = new FileReader();
      r.onload = () => parse(String(r.result));
      r.readAsText(fl);
      e.target.value = '';
    };
    const addUser = e => {
      e.preventDefault();
      if (!newU.trim()) return;
      set(d => ({
        ...d,
        users: [...d.users, {
          id: 'u' + uid(),
          name: newU.trim()
        }]
      }));
      toast(newU.trim() + ' eklendi');
      setNewU('');
    };
    const lab = db.settings.workerLabel || 'Usta';
    const tracked = db.materials.filter(tracks).length;
    const MENU = [['isletme', 'Store', 'bg-[#8e8e93]', 'İşletme bilgileri', db.settings.shop], ['ekip', 'Users', 'bg-[#5856d6]', 'Ekip', `${db.users.length} kişi`], ['urunler', 'Package', 'bg-igreen', 'Ürünler ve hizmetler', `${db.materials.length} kalem`], ['fiyat', 'Tags', 'bg-[#ff2d55]', 'Fiyat listesi', null], ['sifre', 'Lock', 'bg-[#636366]', 'İşveren şifresi', null], ['yedek', 'HardDriveDownload', 'bg-tint', 'Yedek al / geri yükle', null], ['sifirla', 'RotateCcw', 'bg-ired', 'Sıfırla', null]];
    const cur = MENU.find(x => x[0] === page);
    if (!cur) return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement(Title, null, "Ayarlar"), React.createElement(List, null, MENU.slice(0, 4).map((x, i) => React.createElement(ListRow, {
      key: x[0],
      icon: x[1],
      tone: x[2],
      title: x[3],
      right: x[4],
      onClick: () => setPage(x[0]),
      last: i === 3
    }))), React.createElement(List, null, MENU.slice(4).map((x, i) => React.createElement(ListRow, {
      key: x[0],
      icon: x[1],
      tone: x[2],
      title: x[3],
      onClick: () => setPage(x[0]),
      last: i === 2
    }))), React.createElement("p", {
      className: "text-center text-[13px] text-label2"
    }, tracked, " \xFCr\xFCn\xFCn sto\u011Fu takip ediliyor \xB7 veriler bu cihazda saklan\u0131r"));
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement("button", {
      type: "button",
      className: "flex items-center gap-0.5 text-tint text-[17px] min-h-[44px] -ml-2",
      onClick: () => setPage(null)
    }, React.createElement(Ic, {
      n: "ChevronLeft",
      s: 26
    }), "Ayarlar"), React.createElement(Title, null, cur[3].charAt(0).toLocaleUpperCase('tr') + cur[3].slice(1)), page === 'isletme' && React.createElement(Card, {
      className: "space-y-3"
    }, React.createElement(Field, {
      label: "\u0130\u015Fletme ad\u0131 (ekstre ve sipari\u015Flerde g\xF6r\xFCn\xFCr)"
    }, React.createElement("input", {
      id: "set-shop",
      className: "field",
      value: s.shop,
      onChange: e => setS(x => ({
        ...x,
        shop: e.target.value
      }))
    })), React.createElement(Field, {
      label: "\u0130\u015Fletme telefonu"
    }, React.createElement("input", {
      id: "set-phone",
      className: "field",
      inputMode: "tel",
      value: s.phone || '',
      onChange: e => setS(x => ({
        ...x,
        phone: e.target.value
      }))
    })), React.createElement(Field, {
      label: "\xD6deme vadesi (g\xFCn) \u2014 ge\xE7en alacaklar i\xE7in uyar\u0131 verilir"
    }, React.createElement("input", {
      id: "set-vade",
      className: "field tnum",
      inputMode: "numeric",
      value: s.vadeGun ?? 30,
      onChange: e => setS(x => ({
        ...x,
        vadeGun: e.target.value.replace(/\D/g, '')
      }))
    })), React.createElement("div", null, React.createElement("span", {
      className: "lbl"
    }, "\xC7al\u0131\u015Fanlara ne deniyor?"), React.createElement(Seg, {
      items: ['Usta', 'Çalışan', 'Personel', 'Teknisyen'].map(x => [x, x]),
      value: s.workerLabel || 'Usta',
      onChange: v => setS(x => ({
        ...x,
        workerLabel: v
      }))
    })), React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white w-full",
      onClick: () => {
        set(d => ({
          ...d,
          settings: {
            ...d.settings,
            shop: s.shop.trim() || d.settings.shop,
            phone: s.phone || '',
            vadeGun: Math.max(1, parseInt(s.vadeGun) || 30),
            workerLabel: s.workerLabel || 'Usta'
          }
        }));
        toast('Kaydedildi');
        setPage(null);
      }
    }, "Kaydet")), page === 'ekip' && React.createElement(Card, {
      className: "space-y-3"
    }, React.createElement("p", {
      className: "text-[15px] text-label2"
    }, "Giri\u015Fte bu isimler g\xF6r\xFCn\xFCr. Her kay\u0131t, yapan ki\u015Finin ad\u0131yla tutulur."), db.users.length > 0 && React.createElement("ul", {
      className: "divide-y divide-sep"
    }, db.users.map(x => React.createElement("li", {
      key: x.id,
      className: "py-2 flex items-center gap-3"
    }, React.createElement("span", {
      className: "w-10 h-10 rounded-full bg-gradient-to-b from-[#a8aebb] to-[#80869a] text-white font-semibold grid place-items-center flex-none"
    }, initials(x.name)), React.createElement("input", {
      "aria-label": "\xC7al\u0131\u015Fan ad\u0131",
      className: "field flex-1",
      defaultValue: x.name,
      onBlur: e => {
        const v = e.target.value.trim();
        if (v && v !== x.name) set(d => ({
          ...d,
          users: d.users.map(y => y.id === x.id ? {
            ...y,
            name: v
          } : y)
        }));
      }
    }), React.createElement(Confirm, {
      className: "w-10 h-10 grid place-items-center text-[#c7c7cc] hover:text-ired",
      icon: "Trash2",
      label: "",
      aria: x.name + ' sil',
      ask: "Silinsin mi?",
      onYes: () => set(d => ({
        ...d,
        users: d.users.filter(y => y.id !== x.id),
        jobs: d.jobs.map(j => j.assignedTo === x.id ? {
          ...j,
          assignedTo: null
        } : j)
      }))
    })))), React.createElement("form", {
      onSubmit: addUser,
      className: "flex gap-2"
    }, React.createElement("input", {
      id: "new-user",
      className: "field flex-1",
      placeholder: `Yeni ${lab.toLocaleLowerCase('tr')} adı`,
      value: newU,
      onChange: e => setNewU(e.target.value)
    }), React.createElement("button", {
      type: "submit",
      className: "btn bg-tint text-white"
    }, React.createElement(Ic, {
      n: "UserPlus"
    }), "Ekle"))), page === 'urunler' && React.createElement(Catalog, {
      db: db,
      set: set,
      toast: toast
    }), page === 'fiyat' && (db.materials.length ? React.createElement(PriceBoard, {
      db: db,
      set: set,
      toast: toast
    }) : React.createElement(Card, null, React.createElement(Empty, null, "\xD6nce \xFCr\xFCn ekle."))), page === 'sifre' && React.createElement(Card, {
      className: "space-y-3"
    }, React.createElement(Field, {
      label: "Yeni \u015Fifre (4 rakam)"
    }, React.createElement("input", {
      id: "set-pin",
      className: "field tnum tracking-[.5em] text-[22px]",
      inputMode: "numeric",
      maxLength: 4,
      value: pin,
      onChange: e => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))
    })), React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white w-full",
      disabled: pin.length !== 4,
      onClick: () => {
        set(d => ({
          ...d,
          settings: {
            ...d.settings,
            pin
          }
        }));
        setPin('');
        toast('Şifre değiştirildi');
        setPage(null);
      }
    }, "\u015Eifreyi De\u011Fi\u015Ftir"), React.createElement("p", {
      className: "text-[13px] text-label2"
    }, "\u015Eifre, \xE7al\u0131\u015Fanlar\u0131n i\u015Fveren ekranlar\u0131na yanl\u0131\u015Fl\u0131kla girmesini \xF6nler; veriler bu cihazda tutuldu\u011Fu i\xE7in ger\xE7ek bir g\xFCvenlik kilidi de\u011Fildir.")), page === 'yedek' && React.createElement(React.Fragment, null, React.createElement(Card, {
      className: "space-y-3"
    }, React.createElement("p", {
      className: "text-[15px] text-label2"
    }, "Veriler yaln\u0131zca bu cihazda saklan\u0131r. Haftada bir yedek al; ba\u015Fka cihaza ta\u015F\u0131mak i\xE7in de yede\u011Fi kullan. ", db.settings.lastBackup ? `Son yedek: ${fDT(db.settings.lastBackup)}.` : 'Henüz yedek alınmadı.', " \u0130\u015F foto\u011Fraflar\u0131 yede\u011Fe dahil de\u011Fildir."), React.createElement("button", {
      type: "button",
      className: "btn w-full bg-tint text-white",
      onClick: dl
    }, React.createElement(Ic, {
      n: "Download"
    }), "Yedek Dosyas\u0131 \u0130ndir"), React.createElement("button", {
      type: "button",
      className: "btn w-full bg-fill",
      onClick: () => setShowJson(!showJson)
    }, React.createElement(Ic, {
      n: "FileJson"
    }), showJson ? 'Yedek Metnini Gizle' : 'Yedek Metnini Göster'), showJson && React.createElement(React.Fragment, null, React.createElement("textarea", {
      id: "json-out",
      readOnly: true,
      rows: 6,
      className: "field font-mono text-[13px]",
      value: json,
      onFocus: e => e.target.select()
    }), React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white w-full",
      onClick: copy
    }, React.createElement(Ic, {
      n: "Copy"
    }), "Panoya Kopyala"))), React.createElement(Card, {
      className: "space-y-2"
    }, React.createElement("p", {
      className: "font-semibold"
    }, "Yedekten geri y\xFCkle"), React.createElement("input", {
      id: "json-file",
      type: "file",
      accept: ".json,application/json",
      onChange: file,
      className: "block w-full text-[15px]"
    }), React.createElement("textarea", {
      id: "json-in",
      rows: 3,
      className: "field font-mono text-[13px]",
      placeholder: "\u2026veya yedek metnini buraya yap\u0131\u015Ft\u0131r",
      value: paste,
      onChange: e => setPaste(e.target.value)
    }), paste.trim() && React.createElement("button", {
      type: "button",
      className: "btn bg-fill w-full",
      onClick: () => parse(paste)
    }, "Yap\u0131\u015Ft\u0131r\u0131lan Yede\u011Fi Kontrol Et"), pending && React.createElement("div", {
      className: "rounded-xl bg-[#fff8e1] p-3 space-y-2"
    }, React.createElement("p", {
      className: "font-semibold"
    }, "Yedek okundu: ", pending.settings.shop || 'İsimsiz işletme', " \xB7 ", pending.users.length, " \xE7al\u0131\u015Fan, ", pending.customers.length, " m\xFC\u015Fteri, ", pending.materials.length, " \xFCr\xFCn, ", pending.jobs.length, " i\u015F. Mevcut verilerin yerine ge\xE7ecek."), React.createElement("div", {
      className: "flex gap-2"
    }, React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white flex-1",
      onClick: () => {
        setAll(pending);
        setS(pending.settings);
        setPending(null);
        setPaste('');
        toast('Yedek geri yüklendi');
        setPage(null);
      }
    }, "Geri Y\xFCkle"), React.createElement("button", {
      type: "button",
      className: "btn bg-fill",
      onClick: () => setPending(null)
    }, "Vazge\xE7"))))), page === 'sifirla' && React.createElement(Card, {
      className: "space-y-3"
    }, React.createElement("p", {
      className: "text-[15px] text-label2"
    }, "Bu i\u015Flemler geri al\u0131namaz. \xD6nce yedek alman\u0131 \xF6neririz."), React.createElement(Confirm, {
      className: "btn w-full bg-fill text-ired",
      icon: "Trash2",
      label: "Kay\u0131tlar\u0131 Temizle (\xFCr\xFCnler ve ekip kals\u0131n)",
      ask: "M\xFC\u015Fteri, i\u015F, sipari\u015F ve hareketler silinsin mi?",
      onYes: () => {
        setAll({
          ...db,
          customers: [],
          transactions: [],
          jobs: [],
          stockLogs: [],
          orders: [],
          quotes: [],
          suppliers: [],
          supplierTx: [],
          expenses: []
        });
        toast('Kayıtlar temizlendi');
      }
    }), React.createElement(Confirm, {
      className: "btn w-full bg-fill text-ired",
      icon: "Wand2",
      label: "Kurulumu Ba\u015Ftan Yap",
      ask: "Her \u015Fey silinip kurulum a\xE7\u0131ls\u0131n m\u0131?",
      onYes: () => setAll(emptyDb())
    }), React.createElement(Confirm, {
      className: "btn w-full bg-fill text-tint",
      icon: "Eye",
      label: "\xD6rnek Veriyle Dene (cam at\xF6lyesi)",
      ask: "T\xFCm veriler silinip \xF6rnek veri y\xFCklensin mi?",
      onYes: () => {
        const d = demo();
        setAll(d);
        setS(d.settings);
        toast('Örnek veriler yüklendi');
        setPage(null);
      }
    })));
  }
  const overdueOf = (txs, cid) => {
    const q = [];
    txs.filter(t => t.cid === cid).sort((a, b) => new Date(a.date) - new Date(b.date)).forEach(t => {
      if (t.type === 'borc') q.push({
        a: t.amount,
        d: t.date
      });else {
        let p = t.amount;
        while (p > 0.005 && q.length) {
          const x = q[0];
          const u = Math.min(p, x.a);
          x.a -= u;
          p -= u;
          if (x.a <= 0.005) q.shift();
        }
      }
    });
    const rest = q.reduce((s, x) => s + x.a, 0);
    if (rest <= 0.005) return null;
    return {
      amount: rest,
      since: q[0].d,
      days: Math.floor((Date.now() - new Date(q[0].d)) / 864e5)
    };
  };
  const supBal = (db, sid) => db.supplierTx.filter(t => t.sid === sid).reduce((s, t) => s + (t.type === 'alis' ? t.amount : -t.amount), 0);
  const EXP_CATS = ['Kira', 'Elektrik / Su', 'Yakıt', 'Yevmiye / Maaş', 'Avans', 'Vergi / SGK', 'Diğer'];
  const qNo = q => 'T-' + String(q.no).padStart(3, '0');
  const quoteSum = q => {
    const sub = q.items.reduce((s, i) => s + i.amount, 0);
    return {
      sub,
      total: Math.max(0, sub - (q.discount || 0)),
      cost: q.items.reduce((s, i) => s + (i.cost || 0), 0),
      costKnown: q.items.length > 0 && q.items.every(i => i.cost != null)
    };
  };
  const QST = {
    taslak: ['Taslak', 'bg-[#8e8e93]'],
    gonderildi: ['Gönderildi', 'bg-tint'],
    onaylandi: ['Onaylandı', 'bg-igreen'],
    reddedildi: ['Reddedildi', 'bg-ired']
  };
  const newDraft = (set, db, actor, extra = {}) => {
    const id = 'q' + uid();
    const no = db.quotes.reduce((s, x) => Math.max(s, x.no || 0), 0) + 1;
    set(d => ({
      ...d,
      quotes: [...d.quotes, {
        id,
        no,
        status: 'taslak',
        customer: '',
        phone: '',
        items: [],
        discount: 0,
        createdAt: new Date().toISOString(),
        by: actor,
        ...extra
      }]
    }));
    return id;
  };
  const PDB = {
    p: null,
    open() {
      if (!window.indexedDB) return Promise.reject('yok');
      if (!this.p) this.p = new Promise((res, rej) => {
        const r = indexedDB.open('atolye-foto', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('f');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
      return this.p;
    },
    async put(id, v) {
      const d = await this.open();
      return new Promise((res, rej) => {
        const t = d.transaction('f', 'readwrite');
        t.objectStore('f').put(v, id);
        t.oncomplete = res;
        t.onerror = () => rej(t.error);
      });
    },
    async get(id) {
      const d = await this.open();
      return new Promise((res, rej) => {
        const r = d.transaction('f').objectStore('f').get(id);
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
    },
    async del(id) {
      const d = await this.open();
      return new Promise(res => {
        const t = d.transaction('f', 'readwrite');
        t.objectStore('f').delete(id);
        t.oncomplete = res;
        t.onerror = res;
      });
    }
  };
  const shrink = file => new Promise((res, rej) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1280 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      res(c.toDataURL('image/jpeg', .72));
    };
    img.onerror = rej;
    img.src = url;
  });
  function Photos({
    job,
    set,
    toast
  }) {
    const ids = job.photos || [];
    const [urls, setUrls] = useState({});
    const [view, setView] = useState(null);
    useEffect(() => {
      let live = true;
      ids.forEach(id => {
        if (!urls[id]) PDB.get(id).then(v => {
          if (live && v) setUrls(u => ({
            ...u,
            [id]: v
          }));
        }).catch(() => {});
      });
      return () => {
        live = false;
      };
    }, [ids.join()]);
    if (!window.indexedDB) return null;
    const add = async e => {
      const fl = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!fl) return;
      try {
        const data = await shrink(fl);
        const id = 'f' + uid();
        await PDB.put(id, data);
        setUrls(u => ({
          ...u,
          [id]: data
        }));
        set(d => ({
          ...d,
          jobs: d.jobs.map(j => j.id === job.id ? {
            ...j,
            photos: [...(j.photos || []), id]
          } : j)
        }));
        toast('Fotoğraf eklendi');
      } catch (err) {
        toast('Fotoğraf eklenemedi');
      }
    };
    const del = id => {
      PDB.del(id).catch(() => {});
      set(d => ({
        ...d,
        jobs: d.jobs.map(j => j.id === job.id ? {
          ...j,
          photos: (j.photos || []).filter(x => x !== id)
        } : j)
      }));
      setView(null);
    };
    return React.createElement(React.Fragment, null, ids.map(id => React.createElement("button", {
      key: id,
      type: "button",
      "aria-label": "Foto\u011Fraf\u0131 b\xFCy\xFCt",
      className: "w-10 h-10 rounded-lg overflow-hidden bg-fill flex-none",
      onClick: () => setView(id)
    }, urls[id] && React.createElement("img", {
      src: urls[id],
      alt: "",
      className: "w-full h-full object-cover"
    }))), React.createElement("label", {
      className: "chip !min-h-[32px] !px-2.5 flex items-center gap-1 cursor-pointer !bg-[#e5f0ff] !text-tint text-[13px]"
    }, React.createElement(Ic, {
      n: "Camera",
      s: 15
    }), ids.length ? '' : 'Fotoğraf', React.createElement("input", {
      type: "file",
      accept: "image/*",
      capture: "environment",
      className: "hidden",
      onChange: add
    })), view && React.createElement("div", {
      className: "fixed inset-0 z-50 bg-black/90 flex flex-col",
      onClick: () => setView(null)
    }, React.createElement("div", {
      className: "flex justify-between gap-2 p-3",
      style: {
        paddingTop: 'max(12px,env(safe-area-inset-top,0px))'
      },
      onClick: e => e.stopPropagation()
    }, React.createElement(Confirm, {
      className: "btn bg-white/15 text-white !min-h-[40px]",
      icon: "Trash2",
      label: "Sil",
      ask: "Silinsin mi?",
      onYes: () => del(view)
    }), React.createElement("button", {
      type: "button",
      className: "btn bg-white/15 text-white !min-h-[40px]",
      onClick: () => setView(null)
    }, "Kapat")), React.createElement("div", {
      className: "flex-1 grid place-items-center p-3 min-h-0"
    }, urls[view] && React.createElement("img", {
      src: urls[view],
      alt: "\u0130\u015F foto\u011Fraf\u0131",
      className: "max-w-full max-h-full rounded-lg"
    }))));
  }
  function Jobs(p) {
    const {
      db,
      intent,
      clearIntent,
      role
    } = p;
    const [view, setView] = useState(intent && intent.tab === 'teklif' ? 'teklif' : 'is');
    const [qid, setQid] = useState(intent && intent.quoteId || null);
    const [rk, setRk] = useState(0);
    useEffect(() => {
      if (intent && intent.tab === 'teklif') {
        setView('teklif');
        setQid(intent.quoteId || null);
        clearIntent();
      }
    }, [intent]);
    const n = db.quotes.filter(q => q.status === 'taslak' || q.status === 'gonderildi').length;
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement(Seg, {
      items: [['is', role === 'usta' ? 'İşlerim' : 'İşler'], ['teklif', 'Teklifler' + (n ? ` (${n})` : '')]],
      value: view,
      onChange: v => {
        setView(v);
        setQid(null);
        setRk(x => x + 1);
      }
    }), view === 'is' ? React.createElement(JobsList, p) : React.createElement(Quotes, _extends({
      key: (qid || 'liste') + rk
    }, p, {
      openId: qid
    })));
  }
  function Quotes({
    db,
    set,
    go,
    toast,
    actor,
    role,
    openId
  }) {
    const [sel, setSel] = useState(openId || null);
    const q = db.quotes.find(x => x.id === sel);
    if (q) return React.createElement(QuoteDetail, {
      q: q,
      db: db,
      set: set,
      go: go,
      toast: toast,
      actor: actor,
      role: role,
      back: () => setSel(null)
    });
    const all = [...db.quotes].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const openQ = all.filter(x => x.status === 'taslak' || x.status === 'gonderildi');
    const closed = all.filter(x => x.status === 'onaylandi' || x.status === 'reddedildi');
    const row = (x, i, arr) => React.createElement(ListRow, {
      key: x.id,
      icon: "FileText",
      tone: QST[x.status][1],
      title: `${qNo(x)} · ${x.customer || 'Müşteri yazılmadı'}`,
      sub: `${QST[x.status][0]} · ${x.items.length} kalem · ${fDate(x.createdAt)}`,
      right: tl(quoteSum(x).total),
      onClick: () => setSel(x.id),
      last: i === arr.length - 1
    });
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement("div", {
      className: "flex items-end justify-between gap-3 pt-2"
    }, React.createElement("div", null, React.createElement("h1", {
      className: "font-bold tracking-tight text-[34px] leading-[1.05]"
    }, "Teklifler"), React.createElement("p", {
      className: "text-label2 text-[15px]"
    }, openQ.length, " a\xE7\u0131k teklif")), React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white !min-h-[44px] !px-4",
      onClick: () => setSel(newDraft(set, db, actor))
    }, React.createElement(Ic, {
      n: "Plus"
    }), "Yeni Teklif")), openQ.length ? React.createElement(List, null, openQ.map(row)) : React.createElement(Card, null, React.createElement(Empty, null, "A\xE7\u0131k teklif yok. Hesapla ekran\u0131nda \"Teklife Ekle\" ile birden \xE7ok kalemi tek teklifte toplayabilir, WhatsApp'tan m\xFC\u015Fteriye g\xF6nderebilirsin.")), closed.length > 0 && React.createElement(Fold, {
      icon: "History",
      tone: "bg-[#8e8e93]",
      title: "Sonu\xE7lanan teklifler",
      right: closed.length
    }, React.createElement("div", {
      className: "-mx-4 -mb-4"
    }, closed.map(row))));
  }
  function QuoteDetail({
    q,
    db,
    set,
    go,
    toast,
    actor,
    role,
    back
  }) {
    const upd = patch => set(d => ({
      ...d,
      quotes: d.quotes.map(x => x.id === q.id ? {
        ...x,
        ...patch
      } : x)
    }));
    const {
      sub,
      total,
      cost,
      costKnown
    } = quoteSum(q);
    const [free, setFree] = useState({
      name: '',
      amount: ''
    });
    const editable = q.status === 'taslak' || q.status === 'gonderildi';
    const text = `Sayın ${q.customer || 'Müşterimiz'},\n${db.settings.shop} fiyat teklifi ${qNo(q)} (${fDate(q.createdAt)}):\n\n` + q.items.map((i, k) => `${k + 1}) ${i.name}: ${tl(i.amount)}`).join('\n') + (q.discount ? `\n\nAra toplam: ${tl(sub)}\nİndirim: -${tl(q.discount)}` : '') + `\n\nTOPLAM: ${tl(total)}\nTeklif 15 gün geçerlidir.` + (db.settings.phone ? `\n${db.settings.shop} · ${db.settings.phone}` : '');
    const addFree = e => {
      e.preventDefault();
      const a = pfi(free.amount);
      if (!free.name.trim() || a <= 0) {
        toast('Açıklama ve tutar yaz');
        return;
      }
      upd({
        items: [...q.items, {
          id: uid(),
          free: true,
          name: free.name.trim(),
          amount: a,
          cost: 0
        }]
      });
      setFree({
        name: '',
        amount: ''
      });
    };
    const approve = () => {
      if (!q.customer.trim()) {
        toast('Önce müşteri adını yaz');
        return;
      }
      if (!q.items.length) {
        toast('Teklifte kalem yok');
        return;
      }
      const date = new Date().toISOString();
      const jobId = 'j' + uid();
      const cname = q.customer.trim();
      set(d => {
        let customers = d.customers;
        let c = customers.find(x => x.name.toLocaleLowerCase('tr') === cname.toLocaleLowerCase('tr'));
        if (!c) {
          c = {
            id: uid(),
            name: cname,
            phone: q.phone || ''
          };
          customers = [...customers, c];
        }
        const qty = {};
        q.items.forEach(i => {
          if (i.mid && i.track) qty[i.mid] = (qty[i.mid] || 0) + i.qty;
        });
        const due = new Date();
        due.setDate(due.getDate() + 1);
        due.setHours(18, 0, 0, 0);
        const summary = q.items.map(i => i.name).join(' + ');
        return {
          ...d,
          customers,
          transactions: [...d.transactions, {
            id: uid(),
            cid: c.id,
            type: 'borc',
            amount: Math.round(total * 100) / 100,
            cost: costKnown ? Math.round(cost * 100) / 100 : null,
            desc: `Teklif ${qNo(q)}: ${summary}`.slice(0, 240) + (q.discount ? ` (indirim ${tl(q.discount)})` : ''),
            date,
            by: actor,
            jobId
          }],
          materials: d.materials.map(m => qty[m.id] ? {
            ...m,
            stock: Math.max(0, Math.round((m.stock - qty[m.id]) * 1000) / 1000)
          } : m),
          stockLogs: [...d.stockLogs, ...Object.entries(qty).map(([mid, v]) => ({
            id: uid(),
            mid,
            type: 'cikis',
            qty: Math.round(v * 1000) / 1000,
            note: `${cname} - teklif ${qNo(q)}`,
            date,
            by: actor,
            jobId
          }))],
          jobs: [...d.jobs, {
            id: jobId,
            customer: cname,
            phone: q.phone || '',
            note: `Teklif ${qNo(q)}: ${summary}`.slice(0, 200),
            due: due.toISOString(),
            urgent: false,
            done: false,
            assignedTo: null,
            createdAt: date,
            createdBy: actor
          }],
          quotes: d.quotes.map(x => x.id === q.id ? {
            ...x,
            status: 'onaylandi',
            closedAt: date,
            jobId
          } : x)
        };
      });
      toast(`${qNo(q)} onaylandı: iş açıldı, ${tl(total)} borca yazıldı`);
    };
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement("button", {
      type: "button",
      className: "flex items-center gap-0.5 text-tint text-[17px] min-h-[44px] -ml-2",
      onClick: back
    }, React.createElement(Ic, {
      n: "ChevronLeft",
      s: 26
    }), "Teklifler"), React.createElement("div", {
      className: "flex items-center gap-3"
    }, React.createElement("h1", {
      className: "font-bold tracking-tight text-[30px] leading-tight flex-1"
    }, "Teklif ", qNo(q)), React.createElement("span", {
      className: 'rounded-full px-3 py-1 text-white text-[13px] font-semibold ' + QST[q.status][1]
    }, QST[q.status][0])), React.createElement(Card, {
      className: "space-y-3"
    }, React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: "M\xFC\u015Fteri"
    }, React.createElement("input", {
      className: "field",
      list: "q-cust",
      disabled: !editable,
      value: q.customer,
      placeholder: "Ad Soyad / Firma",
      onChange: e => upd({
        customer: e.target.value
      }),
      onBlur: e => {
        const c = db.customers.find(x => x.name.toLocaleLowerCase('tr') === e.target.value.trim().toLocaleLowerCase('tr'));
        if (c && !q.phone && c.phone) upd({
          phone: c.phone
        });
      }
    })), React.createElement(Field, {
      label: "Telefon"
    }, React.createElement("input", {
      className: "field",
      inputMode: "tel",
      disabled: !editable,
      value: q.phone,
      placeholder: "WhatsApp i\xE7in",
      onChange: e => upd({
        phone: e.target.value
      })
    }))), React.createElement("datalist", {
      id: "q-cust"
    }, db.customers.map(c => React.createElement("option", {
      key: c.id,
      value: c.name
    })))), React.createElement(Card, null, q.items.length === 0 && React.createElement(Empty, null, "Hen\xFCz kalem yok."), React.createElement("ul", {
      className: "divide-y divide-sep"
    }, q.items.map(i => React.createElement("li", {
      key: i.id,
      className: "py-2.5 flex items-start gap-3"
    }, React.createElement("span", {
      className: "flex-1 text-[15px] leading-snug"
    }, i.name), React.createElement("b", {
      className: "tnum nw"
    }, tl(i.amount)), editable && React.createElement("button", {
      type: "button",
      "aria-label": "Kalemi \xE7\u0131kar",
      className: "w-8 h-8 grid place-items-center text-[#c7c7cc] hover:text-ired -mt-1",
      onClick: () => upd({
        items: q.items.filter(x => x.id !== i.id)
      })
    }, React.createElement(Ic, {
      n: "MinusCircle",
      s: 20
    }))))), editable && React.createElement(React.Fragment, null, React.createElement("button", {
      type: "button",
      className: "btn w-full bg-fill text-tint mt-2",
      onClick: () => go('hesap', {
        quoteId: q.id,
        name: q.customer
      })
    }, React.createElement(Ic, {
      n: "Calculator"
    }), "\xD6l\xE7\xFCyle Kalem Ekle"), React.createElement("form", {
      onSubmit: addFree,
      className: "flex gap-2 mt-2"
    }, React.createElement("input", {
      className: "field flex-1",
      placeholder: "Serbest kalem (nakliye, montaj\u2026)",
      value: free.name,
      onChange: e => setFree(s => ({
        ...s,
        name: e.target.value
      }))
    }), React.createElement("input", {
      className: "field tnum !w-28",
      inputMode: "decimal",
      placeholder: "\u20BA",
      value: free.amount,
      onChange: e => setFree(s => ({
        ...s,
        amount: e.target.value
      }))
    }), React.createElement("button", {
      type: "submit",
      className: "btn bg-fill text-tint !px-3",
      "aria-label": "Serbest kalem ekle"
    }, React.createElement(Ic, {
      n: "Plus"
    })))), React.createElement("div", {
      className: "mt-3 pt-3 border-t border-sep space-y-1 tnum"
    }, (q.discount > 0 || editable) && React.createElement("div", {
      className: "flex justify-between text-label2"
    }, React.createElement("span", null, "Ara toplam"), React.createElement("span", null, tl(sub))), editable ? React.createElement("div", {
      className: "flex items-center justify-between gap-3 text-label2"
    }, React.createElement("span", null, "\u0130ndirim (\u20BA)"), React.createElement("input", {
      "aria-label": "\u0130ndirim",
      className: "field tnum !w-32 text-right !min-h-[38px]",
      inputMode: "decimal",
      defaultValue: q.discount ? numF(q.discount, 2) : '',
      onBlur: e => upd({
        discount: pfi(e.target.value)
      })
    })) : q.discount > 0 && React.createElement("div", {
      className: "flex justify-between text-label2"
    }, React.createElement("span", null, "\u0130ndirim"), React.createElement("span", null, "\u2212", tl(q.discount))), React.createElement("div", {
      className: "flex justify-between items-end pt-1"
    }, React.createElement("span", {
      className: "font-semibold"
    }, "Toplam"), React.createElement("span", {
      className: "font-bold text-[32px] leading-none tracking-tight"
    }, tl(total))), role === 'isveren' && q.items.length > 0 && React.createElement("p", {
      className: "text-[14px] text-label2 text-right"
    }, costKnown ? React.createElement(React.Fragment, null, "Tahmini k\xE2r ", React.createElement("b", {
      className: "text-igreenT"
    }, tl(total - cost))) : 'Kâr için ürünlere alış fiyatı gir'))), editable && React.createElement("div", {
      className: "space-y-2"
    }, q.phone ? React.createElement("a", {
      href: waLink(q.phone, text),
      target: "_blank",
      rel: "noopener",
      className: "btn w-full bg-igreen text-white",
      onClick: () => {
        if (q.status === 'taslak') upd({
          status: 'gonderildi',
          sentAt: new Date().toISOString()
        });
      }
    }, React.createElement(Ic, {
      n: "MessageCircle"
    }), "WhatsApp'tan M\xFC\u015Fteriye G\xF6nder") : React.createElement("p", {
      className: "text-center text-[14px] text-label2"
    }, "WhatsApp'tan g\xF6ndermek i\xE7in telefon yaz."), q.status === 'taslak' && q.phone && React.createElement("p", {
      className: "text-center text-[13px] text-label2"
    }, "G\xF6nderince teklif \"G\xF6nderildi\" olarak i\u015Faretlenir."), React.createElement(Confirm, {
      className: "btn w-full bg-tint text-white",
      icon: "CheckCircle2",
      label: "M\xFC\u015Fteri Onaylad\u0131 \u2013 \u0130\u015Fe D\xF6n\xFC\u015Ft\xFCr",
      ask: "\u0130\u015F a\xE7\u0131ls\u0131n, borca yaz\u0131ls\u0131n, stok d\xFC\u015F\xFCls\xFCn m\xFC?",
      onYes: approve
    }), React.createElement("div", {
      className: "flex justify-center gap-6 pt-1"
    }, q.status === 'gonderildi' && React.createElement(Confirm, {
      className: "text-ired text-[15px] min-h-[40px]",
      label: "Reddedildi",
      ask: "Reddedildi mi?",
      onYes: () => upd({
        status: 'reddedildi',
        closedAt: new Date().toISOString()
      })
    }), React.createElement(Confirm, {
      className: "text-ired text-[15px] min-h-[40px]",
      label: "Teklifi sil",
      ask: "Silinsin mi?",
      onYes: () => {
        set(d => ({
          ...d,
          quotes: d.quotes.filter(x => x.id !== q.id)
        }));
        back();
      }
    }))), q.status === 'onaylandi' && React.createElement(Card, null, React.createElement("p", {
      className: "font-semibold text-igreenT flex items-center gap-2"
    }, React.createElement(Ic, {
      n: "CheckCircle2"
    }), "Onayland\u0131 \xB7 ", fDate(q.closedAt)), React.createElement("p", {
      className: "text-label2 text-[15px] mt-1"
    }, "\u0130\u015F a\xE7\u0131ld\u0131, tutar m\xFC\u015Fterinin borcuna yaz\u0131ld\u0131 ve malzeme stoktan d\xFC\u015F\xFCld\xFC.")), q.status === 'reddedildi' && React.createElement(Card, {
      className: "space-y-2"
    }, React.createElement("p", {
      className: "font-semibold text-ired"
    }, "Reddedildi \xB7 ", fDate(q.closedAt)), React.createElement(Confirm, {
      className: "text-ired text-[15px]",
      label: "Teklifi sil",
      ask: "Silinsin mi?",
      onYes: () => {
        set(d => ({
          ...d,
          quotes: d.quotes.filter(x => x.id !== q.id)
        }));
        back();
      }
    })));
  }
  function Accounts(p) {
    const {
      intent
    } = p;
    const [tab, setTab] = useState(intent && intent.tab ? intent.tab : 'musteri');
    useEffect(() => {
      if (intent && intent.tab) setTab(intent.tab);
    }, [intent]);
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement(Seg, {
      items: [['musteri', 'Müşteriler'], ['toptanci', 'Toptancılar'], ['gider', 'Giderler']],
      value: tab,
      onChange: setTab
    }), tab === 'musteri' && React.createElement(Ledger, p), tab === 'toptanci' && React.createElement(Suppliers, p), tab === 'gider' && React.createElement(Expenses, p));
  }
  function Suppliers({
    db,
    set,
    toast,
    actor
  }) {
    const [sel, setSel] = useState(null);
    const [adding, setAdding] = useState(false);
    const [nf, setNf] = useState({
      name: '',
      phone: ''
    });
    const [mode, setMode] = useState(null);
    const [f, setF] = useState({
      amount: '',
      desc: '',
      pay: 'Nakit'
    });
    const total = db.suppliers.reduce((s, x) => s + Math.max(0, supBal(db, x.id)), 0);
    const addS = e => {
      e.preventDefault();
      if (!nf.name.trim()) {
        toast('Toptancı adı yaz');
        return;
      }
      const id = 't' + uid();
      set(d => ({
        ...d,
        suppliers: [...d.suppliers, {
          id,
          name: nf.name.trim(),
          phone: nf.phone.trim()
        }]
      }));
      setNf({
        name: '',
        phone: ''
      });
      setAdding(false);
      setSel(id);
    };
    const s = db.suppliers.find(x => x.id === sel);
    if (s) {
      const bal = supBal(db, s.id);
      const txs = db.supplierTx.filter(t => t.sid === s.id).sort((a, b) => new Date(b.date) - new Date(a.date));
      const submit = e => {
        e.preventDefault();
        const a = pfi(f.amount);
        if (a <= 0) {
          toast('Tutar gir');
          return;
        }
        set(d => ({
          ...d,
          supplierTx: [...d.supplierTx, {
            id: uid(),
            sid: s.id,
            type: mode,
            amount: a,
            desc: mode === 'odeme' ? f.pay + (f.desc.trim() ? ': ' + f.desc.trim() : ' ödeme') : f.desc.trim() || 'Mal alımı',
            date: new Date().toISOString(),
            by: actor
          }]
        }));
        toast(mode === 'alis' ? `${tl(a)} toptancı borcuna eklendi` : `${tl(a)} ödeme kaydedildi`);
        setMode(null);
        setF({
          amount: '',
          desc: '',
          pay: 'Nakit'
        });
      };
      return React.createElement("div", {
        className: "space-y-4"
      }, React.createElement("button", {
        type: "button",
        className: "flex items-center gap-0.5 text-tint text-[17px] min-h-[44px] -ml-2",
        onClick: () => {
          setSel(null);
          setMode(null);
        }
      }, React.createElement(Ic, {
        n: "ChevronLeft",
        s: 26
      }), "Toptanc\u0131lar"), React.createElement(Card, null, React.createElement("h1", {
        className: "font-bold tracking-tight text-[28px] leading-tight"
      }, s.name), s.phone && React.createElement("p", {
        className: "text-label2"
      }, s.phone), React.createElement("div", {
        className: "mt-3 pt-3 border-t border-sep"
      }, React.createElement("p", {
        className: "text-label2 font-medium"
      }, bal > 0.005 ? 'Toptancıya borcun' : 'Borcun yok'), React.createElement("p", {
        className: 'font-bold tracking-tight text-[44px] leading-none tnum ' + (bal > 0.005 ? 'text-ired' : 'text-igreenT')
      }, tl(Math.abs(bal))))), React.createElement("div", {
        className: "grid grid-cols-2 gap-3"
      }, React.createElement("button", {
        type: "button",
        className: "btn bg-ired text-white",
        onClick: () => setMode(mode === 'alis' ? null : 'alis')
      }, React.createElement(Ic, {
        n: "Plus"
      }), "Fatura / Al\u0131m"), React.createElement("button", {
        type: "button",
        className: "btn bg-igreen text-white",
        onClick: () => setMode(mode === 'odeme' ? null : 'odeme')
      }, React.createElement(Ic, {
        n: "Minus"
      }), "\xD6deme Yapt\u0131m")), mode && React.createElement(Card, null, React.createElement("form", {
        onSubmit: submit,
        className: "space-y-3"
      }, React.createElement(Field, {
        label: "Tutar (\u20BA)"
      }, React.createElement("input", {
        className: "field tnum text-[20px] font-semibold",
        inputMode: "decimal",
        autoFocus: true,
        value: f.amount,
        onChange: e => setF(x => ({
          ...x,
          amount: e.target.value
        }))
      })), mode === 'odeme' && React.createElement("div", {
        className: "flex flex-wrap gap-2"
      }, ['Nakit', 'Havale/EFT', 'Kredi Kartı', 'Çek'].map(p => React.createElement("button", {
        key: p,
        type: "button",
        className: "chip",
        "aria-pressed": f.pay === p,
        onClick: () => setF(x => ({
          ...x,
          pay: p
        }))
      }, p))), React.createElement(Field, {
        label: "Not"
      }, React.createElement("input", {
        className: "field",
        value: f.desc,
        onChange: e => setF(x => ({
          ...x,
          desc: e.target.value
        })),
        placeholder: mode === 'alis' ? 'Fatura no / ne alındı' : 'İsteğe bağlı'
      })), React.createElement("button", {
        type: "submit",
        className: 'btn w-full text-white ' + (mode === 'alis' ? 'bg-ired' : 'bg-igreen')
      }, React.createElement(Ic, {
        n: "Check"
      }), "Kaydet"))), React.createElement(Card, null, React.createElement(H2, {
        icon: "ScrollText",
        tone: "bg-[#8e8e93]"
      }, "Hareketler"), txs.length === 0 ? React.createElement(Empty, null, "Hen\xFCz kay\u0131t yok. Sipari\u015F \"Geldi\" denirken fatura tutar\u0131 girilirse buraya otomatik d\xFC\u015Fer.") : React.createElement("ul", {
        className: "divide-y divide-sep"
      }, txs.map(t => React.createElement("li", {
        key: t.id,
        className: "py-2 flex justify-between gap-3"
      }, React.createElement("span", null, React.createElement("span", {
        className: "block font-medium"
      }, t.desc), React.createElement("span", {
        className: "block text-[13px] text-label2"
      }, fDT(t.date), " \xB7 ", who(db, t.by))), React.createElement("span", {
        className: "text-right"
      }, React.createElement("b", {
        className: 'tnum nw ' + (t.type === 'alis' ? 'text-ired' : 'text-igreenT')
      }, t.type === 'alis' ? '+' : '−', tl(t.amount)), React.createElement("br", null), React.createElement(Confirm, {
        className: "text-[#c7c7cc] hover:text-ired inline-flex w-8 h-8 items-center justify-center",
        icon: "Trash2",
        label: "",
        aria: "Kayd\u0131 sil",
        ask: "Sil?",
        onYes: () => set(d => ({
          ...d,
          supplierTx: d.supplierTx.filter(x => x.id !== t.id)
        }))
      })))))), React.createElement("div", {
        className: "text-center"
      }, React.createElement(Confirm, {
        className: "text-ired text-[15px]",
        label: "Toptanc\u0131y\u0131 sil",
        ask: "Kay\u0131tlar\u0131yla silinsin mi?",
        onYes: () => {
          set(d => ({
            ...d,
            suppliers: d.suppliers.filter(x => x.id !== s.id),
            supplierTx: d.supplierTx.filter(t => t.sid !== s.id)
          }));
          setSel(null);
        }
      })));
    }
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement("div", {
      className: "flex items-end justify-between gap-3"
    }, React.createElement("p", {
      className: "text-label2 text-[15px] px-1"
    }, "Toptanc\u0131lara toplam borcun ", React.createElement("b", {
      className: "text-ired tnum nw"
    }, tl(total))), React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white !min-h-[44px] !px-4",
      onClick: () => setAdding(!adding)
    }, React.createElement(Ic, {
      n: "Plus"
    }), "Toptanc\u0131")), adding && React.createElement(Card, null, React.createElement("form", {
      onSubmit: addS,
      className: "space-y-3"
    }, React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: "Toptanc\u0131 ad\u0131"
    }, React.createElement("input", {
      className: "field",
      autoFocus: true,
      value: nf.name,
      onChange: e => setNf(x => ({
        ...x,
        name: e.target.value
      }))
    })), React.createElement(Field, {
      label: "WhatsApp / telefon"
    }, React.createElement("input", {
      className: "field",
      inputMode: "tel",
      value: nf.phone,
      onChange: e => setNf(x => ({
        ...x,
        phone: e.target.value
      }))
    }))), React.createElement("button", {
      type: "submit",
      className: "btn w-full bg-tint text-white"
    }, "Kaydet"))), db.suppliers.length ? React.createElement(List, null, db.suppliers.map((x, i) => {
      const b = supBal(db, x.id);
      return React.createElement(ListRow, {
        key: x.id,
        icon: "Truck",
        tone: "bg-iorange",
        title: x.name,
        sub: x.phone || 'Telefon yok',
        right: b > 0.005 ? tl(b) : 'Borç yok',
        onClick: () => setSel(x.id),
        last: i === db.suppliers.length - 1
      });
    })) : React.createElement(Card, null, React.createElement(Empty, null, "Hen\xFCz toptanc\u0131 eklenmedi. Toptanc\u0131 eklersen sipari\u015Fler ona gider ve ona olan borcunu takip edebilirsin.")));
  }
  function Expenses({
    db,
    set,
    toast,
    actor
  }) {
    const now = new Date();
    const [ym, setYm] = useState([now.getFullYear(), now.getMonth()]);
    const [adding, setAdding] = useState(false);
    const [f, setF] = useState({
      cat: 'Kira',
      amount: '',
      note: '',
      uid: '',
      date: dKey(now)
    });
    const inM = x => {
      const d = new Date(x);
      return d.getFullYear() === ym[0] && d.getMonth() === ym[1];
    };
    const list = db.expenses.filter(e => inM(e.date)).sort((a, b) => new Date(b.date) - new Date(a.date));
    const total = list.reduce((s, e) => s + e.amount, 0);
    const supPay = db.supplierTx.filter(t => t.type === 'odeme' && inM(t.date)).reduce((s, t) => s + t.amount, 0);
    const byCat = {};
    list.forEach(e => {
      byCat[e.cat] = (byCat[e.cat] || 0) + e.amount;
    });
    const shift = k => setYm(([y, m]) => {
      m += k;
      if (m < 0) {
        m = 11;
        y--;
      }
      if (m > 11) {
        m = 0;
        y++;
      }
      return [y, m];
    });
    const submit = e => {
      e.preventDefault();
      const a = pfi(f.amount);
      if (a <= 0) {
        toast('Tutar gir');
        return;
      }
      if (f.cat === 'Avans' && !f.uid) {
        toast('Avans kime verildi?');
        return;
      }
      const dt = new Date(f.date + 'T' + (f.date === dKey(new Date()) ? fTime(new Date()) : '12:00'));
      set(d => ({
        ...d,
        expenses: [...d.expenses, {
          id: uid(),
          cat: f.cat,
          amount: a,
          note: f.note.trim(),
          uid: f.cat === 'Avans' ? f.uid : null,
          date: dt.toISOString(),
          by: actor
        }]
      }));
      toast(`${f.cat}: ${tl(a)} gider yazıldı`);
      setAdding(false);
      setF({
        cat: 'Kira',
        amount: '',
        note: '',
        uid: '',
        date: dKey(new Date())
      });
    };
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement("div", {
      className: "flex items-center justify-between gap-2"
    }, React.createElement("div", {
      className: "flex items-center"
    }, React.createElement("button", {
      type: "button",
      "aria-label": "\xD6nceki ay",
      className: "w-10 h-10 grid place-items-center rounded-full text-tint",
      onClick: () => shift(-1)
    }, React.createElement(Ic, {
      n: "ChevronLeft",
      s: 22
    })), React.createElement("span", {
      className: "font-semibold text-[17px] nw"
    }, AY[ym[1]], " ", ym[0]), React.createElement("button", {
      type: "button",
      "aria-label": "Sonraki ay",
      className: "w-10 h-10 grid place-items-center rounded-full text-tint",
      onClick: () => shift(1)
    }, React.createElement(Ic, {
      n: "ChevronRight",
      s: 22
    }))), !adding && React.createElement("button", {
      type: "button",
      className: "btn bg-tint text-white !min-h-[44px] !px-4",
      onClick: () => setAdding(true)
    }, React.createElement(Ic, {
      n: "Plus"
    }), "Gider")), adding && React.createElement(Card, null, React.createElement("form", {
      onSubmit: submit,
      className: "space-y-3"
    }, React.createElement(H2, {
      icon: "Receipt",
      tone: "bg-ired",
      right: React.createElement("button", {
        type: "button",
        "aria-label": "Kapat",
        className: "w-9 h-9 grid place-items-center text-label2",
        onClick: () => setAdding(false)
      }, React.createElement(Ic, {
        n: "X"
      }))
    }, "Gider ekle"), React.createElement("div", {
      className: "flex flex-wrap gap-2"
    }, EXP_CATS.map(c => React.createElement("button", {
      key: c,
      type: "button",
      className: "chip",
      "aria-pressed": f.cat === c,
      onClick: () => setF(x => ({
        ...x,
        cat: c
      }))
    }, c))), f.cat === 'Avans' && React.createElement(Field, {
      label: "Kime verildi?"
    }, React.createElement("select", {
      className: "field",
      value: f.uid,
      onChange: e => setF(x => ({
        ...x,
        uid: e.target.value
      }))
    }, React.createElement("option", {
      value: ""
    }, "Se\xE7\u2026"), db.users.map(u => React.createElement("option", {
      key: u.id,
      value: u.id
    }, u.name)))), React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, React.createElement(Field, {
      label: "Tutar (\u20BA)"
    }, React.createElement("input", {
      className: "field tnum text-[20px] font-semibold",
      inputMode: "decimal",
      autoFocus: true,
      value: f.amount,
      onChange: e => setF(x => ({
        ...x,
        amount: e.target.value
      }))
    })), React.createElement(Field, {
      label: "Tarih"
    }, React.createElement("input", {
      type: "date",
      className: "field",
      value: f.date,
      onChange: e => setF(x => ({
        ...x,
        date: e.target.value
      }))
    }))), React.createElement(Field, {
      label: "Not"
    }, React.createElement("input", {
      className: "field",
      value: f.note,
      onChange: e => setF(x => ({
        ...x,
        note: e.target.value
      })),
      placeholder: "\u0130ste\u011Fe ba\u011Fl\u0131"
    })), React.createElement("button", {
      type: "submit",
      className: "btn w-full bg-ired text-white"
    }, React.createElement(Ic, {
      n: "Check"
    }), "Kaydet"))), React.createElement("section", {
      className: "card p-5"
    }, React.createElement("p", {
      className: "text-label2 font-medium"
    }, "Bu ay giderler"), React.createElement("p", {
      className: "font-bold tracking-tight text-[40px] leading-none tnum text-ired mt-1"
    }, tl(total)), supPay > 0 && React.createElement("p", {
      className: "text-label2 text-[14px] mt-2"
    }, "Ayr\u0131ca toptanc\u0131lara \xF6denen: ", React.createElement("b", {
      className: "text-label"
    }, tl(supPay))), Object.keys(byCat).length > 0 && React.createElement("div", {
      className: "flex flex-wrap gap-2 mt-3"
    }, Object.entries(byCat).sort((a, b) => b[1] - a[1]).map(([c, v]) => React.createElement("span", {
      key: c,
      className: "rounded-full bg-fill px-3 py-1 text-[13px]"
    }, React.createElement("b", null, c), " ", tl(v))))), list.length === 0 ? React.createElement("p", {
      className: "text-center text-label2"
    }, "Bu ay gider kayd\u0131 yok.") : React.createElement("div", {
      className: "card overflow-hidden"
    }, list.map((e, i) => React.createElement("div", {
      key: e.id,
      className: 'px-4 py-3 flex items-center gap-3 ' + (i ? 'border-t border-sep' : '')
    }, React.createElement("span", {
      className: "flex-1"
    }, React.createElement("span", {
      className: "block font-medium"
    }, e.cat, e.uid ? ' · ' + who(db, e.uid) : ''), React.createElement("span", {
      className: "block text-[13px] text-label2"
    }, fDate(e.date), e.note ? ' · ' + e.note : '')), React.createElement("b", {
      className: "tnum nw"
    }, tl(e.amount)), React.createElement(Confirm, {
      className: "w-8 h-8 grid place-items-center text-[#c7c7cc] hover:text-ired",
      icon: "Trash2",
      label: "",
      aria: "Gideri sil",
      ask: "Sil?",
      onYes: () => set(d => ({
        ...d,
        expenses: d.expenses.filter(x => x.id !== e.id)
      }))
    })))));
  }
  function Report(p) {
    const [mode, setMode] = useState('gun');
    return React.createElement("div", {
      className: "space-y-4"
    }, React.createElement(Seg, {
      items: [['gun', 'Günlük'], ['ay', 'Aylık']],
      value: mode,
      onChange: setMode
    }), mode === 'gun' ? React.createElement(DayReport, p) : React.createElement(MonthReport, p));
  }
  function MonthReport({
    db,
    go
  }) {
    const now = new Date();
    const [ym, setYm] = useState([now.getFullYear(), now.getMonth()]);
    const inM = x => {
      if (!x) return false;
      const d = new Date(x);
      return d.getFullYear() === ym[0] && d.getMonth() === ym[1];
    };
    const shift = k => setYm(([y, m]) => {
      m += k;
      if (m < 0) {
        m = 11;
        y--;
      }
      if (m > 11) {
        m = 0;
        y++;
      }
      return [y, m];
    });
    const txs = db.transactions.filter(t => inM(t.date));
    const sales = txs.filter(t => t.type === 'borc');
    const ciro = sales.reduce((s, t) => s + t.amount, 0),
      tah = txs.filter(t => t.type === 'odeme').reduce((s, t) => s + t.amount, 0);
    const withCost = sales.filter(t => t.cost != null);
    const kar = withCost.reduce((s, t) => s + t.amount - t.cost, 0);
    const exp = db.expenses.filter(e => inM(e.date));
    const expSum = exp.reduce((s, e) => s + e.amount, 0);
    const supPay = db.supplierTx.filter(t => t.type === 'odeme' && inM(t.date)).reduce((s, t) => s + t.amount, 0);
    const net = tah - expSum - supPay;
    const done = db.jobs.filter(j => j.done && inM(j.doneAt));
    const per = {};
    done.forEach(j => {
      per[j.doneBy] = (per[j.doneBy] || 0) + 1;
    });
    const usedV = {};
    db.stockLogs.filter(l => l.type !== 'giris' && inM(l.date)).forEach(l => {
      const m = matOf(db, l.mid);
      if (m) {
        const o = usedV[l.mid] = usedV[l.mid] || {
          m,
          q: 0,
          v: 0
        };
        o.q += l.qty;
        o.v += l.qty * m.price;
      }
    });
    const topUsed = Object.values(usedV).sort((a, b) => b.v - a.v).slice(0, 5);
    const byCat = {};
    exp.forEach(e => {
      byCat[e.cat] = (byCat[e.cat] || 0) + e.amount;
    });
    const debt = db.customers.map(c => ({
      c,
      b: balanceOf(db.transactions, c.id)
    })).filter(x => x.b > 0.005).sort((a, b) => b.b - a.b).slice(0, 5);
    const Stat = ({
      l,
      v,
      tone = ''
    }) => React.createElement("div", null, React.createElement("p", {
      className: "text-label2 text-[14px]"
    }, l), React.createElement("p", {
      className: 'font-bold text-[21px] tnum leading-tight nw ' + tone
    }, v));
    return React.createElement("div", {
      className: "space-y-5"
    }, React.createElement("div", {
      className: "flex items-end justify-between gap-3"
    }, React.createElement("div", null, React.createElement("h1", {
      className: "font-bold tracking-tight text-[34px] leading-[1.05]"
    }, AY[ym[1]]), React.createElement("p", {
      className: "text-label2 text-[15px]"
    }, ym[0])), React.createElement("div", {
      className: "flex items-center gap-1"
    }, React.createElement("button", {
      type: "button",
      "aria-label": "\xD6nceki ay",
      className: "w-11 h-11 grid place-items-center rounded-full bg-white text-tint",
      onClick: () => shift(-1)
    }, React.createElement(Ic, {
      n: "ChevronLeft",
      s: 22
    })), React.createElement("button", {
      type: "button",
      "aria-label": "Sonraki ay",
      className: "w-11 h-11 grid place-items-center rounded-full bg-white text-tint",
      onClick: () => shift(1)
    }, React.createElement(Ic, {
      n: "ChevronRight",
      s: 22
    })))), React.createElement("section", {
      className: "card p-5"
    }, React.createElement("p", {
      className: "text-label2 font-medium"
    }, "Yaz\u0131lan i\u015F (ciro)"), React.createElement("p", {
      className: "font-bold tracking-tight text-[40px] leading-none tnum mt-1"
    }, tl(ciro)), React.createElement("div", {
      className: "grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-sep"
    }, React.createElement(Stat, {
      l: "Tahsilat",
      v: tl(tah),
      tone: "text-igreenT"
    }), React.createElement(Stat, {
      l: "Giderler",
      v: tl(expSum),
      tone: "text-ired"
    }), React.createElement(Stat, {
      l: "Toptanc\u0131ya \xF6denen",
      v: tl(supPay)
    }), React.createElement(Stat, {
      l: "Kasa fark\u0131",
      v: tl(net),
      tone: net >= 0 ? 'text-igreenT' : 'text-ired'
    }))), React.createElement("section", {
      className: "card p-5"
    }, React.createElement("p", {
      className: "text-label2 font-medium"
    }, "Tahmini k\xE2r"), withCost.length ? React.createElement(React.Fragment, null, React.createElement("p", {
      className: "font-bold tracking-tight text-[34px] leading-none tnum text-igreenT mt-1"
    }, tl(kar)), React.createElement("p", {
      className: "text-[13px] text-label2 mt-2"
    }, "Al\u0131\u015F fiyat\u0131 bilinen ", withCost.length, " / ", sales.length, " i\u015F \xFCzerinden; giderler d\xFC\u015F\xFClmeden. Giderler d\xFC\u015F\xFCl\xFCnce: ", React.createElement("b", {
      className: kar - expSum >= 0 ? 'text-igreenT' : 'text-ired'
    }, tl(kar - expSum)))) : React.createElement(React.Fragment, null, React.createElement("p", {
      className: "text-[15px] mt-1"
    }, "Bu ay maliyeti bilinen i\u015F yok."), React.createElement("button", {
      type: "button",
      className: "text-tint font-semibold mt-1",
      onClick: () => go('ayarlar', {
        page: 'urunler'
      })
    }, "\xDCr\xFCnlere al\u0131\u015F fiyat\u0131 gir \u2192"))), React.createElement("div", {
      className: "space-y-3"
    }, React.createElement(Fold, {
      icon: "Users",
      tone: "bg-[#5856d6]",
      title: "Ekip: biten i\u015Fler",
      right: done.length
    }, Object.keys(per).length ? React.createElement("ul", {
      className: "divide-y divide-sep"
    }, Object.entries(per).sort((a, b) => b[1] - a[1]).map(([id, n]) => React.createElement("li", {
      key: id,
      className: "py-2 flex justify-between"
    }, React.createElement("span", null, who(db, id)), React.createElement("b", {
      className: "tnum"
    }, n, " i\u015F")))) : React.createElement(Empty, null, "Bu ay biten i\u015F yok.")), React.createElement(Fold, {
      icon: "Package",
      tone: "bg-igreen",
      title: "En \xE7ok kullan\u0131lan malzeme",
      right: topUsed.length || '—'
    }, topUsed.length ? React.createElement("ul", {
      className: "divide-y divide-sep"
    }, topUsed.map(x => React.createElement("li", {
      key: x.m.id,
      className: "py-2 flex justify-between gap-3"
    }, React.createElement("span", null, React.createElement("span", {
      className: "block"
    }, x.m.name), React.createElement("span", {
      className: "block text-[13px] text-label2"
    }, qtyTxt(x.m, x.q))), React.createElement("b", {
      className: "tnum nw"
    }, tl(x.v))))) : React.createElement(Empty, null, "Kay\u0131t yok.")), React.createElement(Fold, {
      icon: "Receipt",
      tone: "bg-ired",
      title: "Giderler",
      right: tl(expSum)
    }, Object.keys(byCat).length ? React.createElement("ul", {
      className: "divide-y divide-sep"
    }, Object.entries(byCat).sort((a, b) => b[1] - a[1]).map(([c, v]) => React.createElement("li", {
      key: c,
      className: "py-2 flex justify-between"
    }, React.createElement("span", null, c), React.createElement("b", {
      className: "tnum"
    }, tl(v))))) : React.createElement(Empty, null, "Gider kayd\u0131 yok."), React.createElement("button", {
      type: "button",
      className: "text-tint font-semibold mt-2",
      onClick: () => go('borc', {
        tab: 'gider'
      })
    }, "Gider ekle \u2192")), React.createElement(Fold, {
      icon: "BookOpen",
      tone: "bg-iorange",
      title: "En \xE7ok borcu olanlar",
      right: debt.length || '—'
    }, debt.length ? React.createElement("ul", {
      className: "divide-y divide-sep"
    }, debt.map(x => React.createElement("li", {
      key: x.c.id,
      className: "py-2 flex justify-between gap-3"
    }, React.createElement("span", null, x.c.name), React.createElement("b", {
      className: "tnum nw text-ired"
    }, tl(x.b))))) : React.createElement(Empty, null, "A\xE7\u0131k hesap yok."))));
  }
  const TABS = {
    isveren: [['rapor', 'Özet', 'LayoutDashboard'], ['isler', 'İşler', 'ClipboardList'], ['borc', 'Hesaplar', 'Wallet'], ['stok', 'Stok', 'Boxes'], ['ayarlar', 'Ayarlar', 'Settings']],
    usta: [['isler', 'İşlerim', 'ClipboardList'], ['hesap', 'Hesapla', 'Calculator'], ['stok', 'Stok', 'Boxes']]
  };
  function App() {
    const [db, setDb] = useState(load);
    const [session, setSession] = useState(null);
    const [tab, setTab] = useState('');
    const [intent, setIntent] = useState(null);
    const [t, setT] = useState(null);
    const tm = useRef();
    useEffect(() => save(db), [db]);
    useEffect(() => {
      if (session && session.role === 'usta' && !db.users.some(u => u.id === session.uid)) setSession(null);
    }, [db.users]);
    const toast = (msg, action) => {
      clearTimeout(tm.current);
      setT({
        msg,
        action
      });
      tm.current = setTimeout(() => setT(null), action ? 6000 : 2800);
    };
    const go = (k, it) => {
      setIntent(it || null);
      setTab(k);
      window.scrollTo(0, 0);
    };
    if (!db.settings.setupDone) return React.createElement(Setup, {
      onDone: d => {
        setDb(d);
        setSession(null);
        window.scrollTo(0, 0);
      }
    });
    if (!session) return React.createElement(Login, {
      db: db,
      onLogin: s => {
        setSession(s);
        setTab(s.role === 'isveren' ? 'rapor' : 'isler');
        setIntent(null);
        window.scrollTo(0, 0);
      }
    });
    const role = session.role;
    const actor = role === 'isveren' ? 'isveren' : session.uid;
    const tabs = TABS[role];
    const crit = db.materials.filter(m => tracks(m) && m.stock <= m.critical).length;
    const p = {
      db,
      set: setDb,
      go,
      toast,
      intent,
      clearIntent: () => setIntent(null),
      actor,
      role
    };
    const allowed = role === 'isveren' ? ['rapor', 'isler', 'borc', 'stok', 'ayarlar', 'hesap'] : ['isler', 'hesap', 'stok'];
    const cur = allowed.includes(tab) ? tab : tabs[0][0];
    return React.createElement("div", {
      className: "min-h-screen pb-[100px]"
    }, React.createElement("header", {
      className: "glass gut sticky top-0 z-20 border-b border-black/10",
      style: {
        paddingTop: 'max(8px,env(safe-area-inset-top,0px))'
      }
    }, React.createElement("div", {
      className: "max-w-[760px] mx-auto flex items-center gap-3 min-h-[48px]"
    }, React.createElement(AppIcon, {
      s: 30
    }), React.createElement("div", {
      className: "flex-1"
    }, React.createElement("p", {
      className: "font-semibold text-[16px] leading-tight truncate"
    }, db.settings.shop), React.createElement("p", {
      className: "text-[12px] text-label2 flex items-center gap-1.5 truncate"
    }, React.createElement("span", {
      className: 'rounded-full px-1.5 py-px text-[11px] font-bold text-white ' + (role === 'isveren' ? 'bg-tint' : 'bg-iorange')
    }, role === 'isveren' ? 'İşveren' : db.settings.workerLabel || 'Usta'), role === 'usta' ? who(db, actor) + ' · ' : '', fDate(new Date()))), React.createElement("button", {
      type: "button",
      className: "text-tint text-[17px] min-h-[44px] px-1 flex items-center gap-1",
      onClick: () => {
        setSession(null);
        setIntent(null);
      }
    }, "\xC7\u0131k\u0131\u015F", React.createElement(Ic, {
      n: "LogOut",
      s: 18
    })))), React.createElement("main", {
      className: "gut pt-2"
    }, React.createElement("div", {
      className: "max-w-[760px] mx-auto"
    }, cur === 'rapor' && React.createElement(Report, p), cur === 'isler' && React.createElement(Jobs, p), cur === 'hesap' && React.createElement(Calc, p), cur === 'borc' && React.createElement(Accounts, p), cur === 'stok' && React.createElement(Stock, p), cur === 'ayarlar' && React.createElement(Settings, _extends({}, p, {
      setAll: setDb
    })))), t && React.createElement("div", {
      className: "fixed left-0 right-0 bottom-[100px] z-40 gut pointer-events-none",
      role: "status"
    }, React.createElement("div", {
      className: "max-w-[480px] mx-auto bg-[#1c1c1e]/90 text-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl pointer-events-auto",
      style: {
        WebkitBackdropFilter: 'blur(20px)',
        backdropFilter: 'blur(20px)'
      }
    }, React.createElement(Ic, {
      n: "CheckCircle2",
      s: 20,
      className: "text-igreen flex-none"
    }), React.createElement("span", {
      className: "flex-1 font-medium text-[15px]"
    }, t.msg), t.action && React.createElement("button", {
      type: "button",
      className: "font-semibold text-[#4da3ff] nw",
      onClick: () => {
        t.action.fn();
        setT(null);
      }
    }, t.action.label))), React.createElement("nav", {
      className: "nav glass fixed bottom-0 left-0 right-0 border-t border-black/10 z-30",
      "aria-label": "Ana men\xFC"
    }, React.createElement("div", {
      className: "max-w-[760px] mx-auto grid",
      style: {
        gridTemplateColumns: `repeat(${tabs.length},minmax(0,1fr))`
      }
    }, tabs.map(([k, l, i]) => {
      const on = cur === k || k === 'isler' && cur === 'hesap' && role === 'isveren';
      return React.createElement("button", {
        key: k,
        type: "button",
        onClick: () => go(k),
        "aria-current": on ? 'page' : undefined,
        className: 'relative min-h-[58px] pt-1.5 flex flex-col items-center justify-start gap-0.5 text-[11px] font-medium leading-tight px-1 text-center ' + (on ? 'text-tint' : 'text-[#8e8e93]')
      }, React.createElement(Ic, {
        n: i,
        s: 25,
        strokeWidth: on ? 2.4 : 1.9
      }), l, k === 'stok' && crit > 0 && React.createElement("span", {
        className: "absolute top-0.5 left-[calc(50%+6px)] min-w-[18px] h-[18px] px-1 rounded-full bg-ired text-white text-[11px] font-semibold grid place-items-center"
      }, crit));
    }))));
  }
  document.getElementById('boot').remove();
  ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
}