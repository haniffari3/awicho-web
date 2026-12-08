const h = React.createElement, { useState, useEffect, useRef } = React, IMG = {
    "bronte": "/awicho/images/bronte.jpg",
    "kriwil": "/awicho/images/kriwil.jpg",
    "granola": "/awicho/images/granola.jpg",
    "chips": "/awicho/images/chips.jpg",
    "box": "/awicho/images/box.jpg",
    "mini": "/awicho/images/mini.jpg",
    "tentang": "/awicho/images/tentang.jpg",
    "logo": "/awicho/images/logo.png",
    "fototentang": "/awicho/images/foto-tentang.jpg"
}, NO = '62895366649097';
const wa = t => 'https://wa.me/' + NO + '?text=' + encodeURIComponent(t);
const orderMsg = p => [
    'Halo Admin Awicho, saya ingin memesan:',
    '',
    'Produk : ' + p[0],
    'Harga  : ' + p[2] + p[3],
    'Jumlah : ... (isi jumlah pesanan)',
    '',
    'Data pemesan:',
    'Nama : ',
    'No. HP : ',
    'Alamat lengkap : ',
    'Kurir / pengiriman : ',
    'Catatan : ',
    '',
    'Mohon info total biaya dan cara pembayarannya. Terima kasih 🙏'
].join('\n');
const IG_NAME = 'awicho.id';
const IG_URL = 'https://instagram.com/' + IG_NAME;
const ALAMAT = 'Winong, Margomulyo, Kec. Ngawi, Kabupaten Ngawi, Jawa Timur 63217';
const P = [
    ['Tempe Chocolate Bar', 'Cokelat Tempe', 'Rp 10.000', '/pcs · Rp 90.000/pack', 'box'],
    ['Kriwil Keju', 'Camilan Tempe', 'Rp 15.000', '', 'kriwil'],
    ['Tempe Chocolate Mini', 'Cokelat Tempe', 'Rp 25.000', '', 'mini'],
    ['Tempe Thin Brownies', 'Camilan Tempe', 'Rp 15.000', '', 'bronte'],
    ['Granola Tempe', 'Granola', 'Rp 28.000', '', 'granola'],
    ['Tempe Chocolate Chips', 'Camilan Tempe', 'Rp 17.000', '', 'chips']];
function Reveal({ cls, children }) {
    const r = useRef(null);
    useEffect(() => { const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { r.current.classList.add('in'); o.disconnect() } }, { threshold: .1 }); o.observe(r.current); return () => o.disconnect() }, []);
    return h('div', { ref: r, className: cls }, children)
}
const ABOUT = [
    'Berawal dari dapur rumahan di Desa Danguk, Kecamatan Karangjati, Kabupaten Ngawi pada tahun 2017, Awicho hadir membawa inovasi kuliner unik yang memadukan kelezatan cokelat dengan tempe ikon kebanggaan daerah Ngawi. Didirikan oleh Masrifah Hidayati Nur (Ida), Awicho lahir dari keinginan untuk menghadirkan oleh-oleh khas yang autentik, berkualitas, dan dapat dinikmati kapan saja.',
    'Melalui proses riset dan percobaan panjang untuk menyatukan karakter rasa tempe pilihan dengan cokelat terbaik, Awicho kini menghadirkan beragam varian camilan favorit, mulai dari Cokelat Tempe, Brownies Kering Tempe, hingga Keripik Tempe Cokelat dengan harga terjangkau (Rp5.000 – Rp25.000).',
    'Tidak hanya berfokus pada kualitas rasa, Awicho juga tumbuh dengan semangat pemberdayaan lokal dengan melibatkan para ibu rumah tangga di lingkungan sekitar dalam proses produksinya. Kini, produk Awicho telah menjangkau berbagai pusat oleh-oleh di kota-kota besar seperti Yogyakarta, Semarang, Malang, Batu, hingga Bali, serta tersedia secara luas melalui berbagai platform belanja daring.'];
const CHIPS = ['Sejak 2017 di Ngawi', 'Memberdayakan ibu rumah tangga lokal', 'Ada di Yogyakarta, Semarang, Malang, Batu & Bali'];
function Card({ p }) {
    const r = useRef(null);
    useEffect(() => { const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { r.current.classList.add('in'); o.disconnect() } }, { threshold: .15 }); o.observe(r.current); return () => o.disconnect() }, []);
    return h('article', { ref: r, className: 'glass card' }, h('img', { src: IMG[p[4]], alt: p[0], loading: 'lazy' }), h('span', { className: 'bd' }, p[1]), h('h3', null, p[0]),
        h('p', { className: 'pr' }, p[2], h('small', null, ' ' + p[3])),
        h('a', { className: 'btn wa', href: wa(orderMsg(p)), target: '_blank', rel: 'noopener' }, 'Pesan via WA'))
}
function App() {
    const [y, setY] = useState(0);
    useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; let f; const s = () => { cancelAnimationFrame(f); f = requestAnimationFrame(() => setY(scrollY)) }; addEventListener('scroll', s, { passive: true }); return () => removeEventListener('scroll', s) }, []);
    const go = id => () => document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    const L = (t, id) => h('a', { href: '#' + id, onClick: e => { e.preventDefault(); go(id)() } }, t);
    const tr = (k) => ({ transform: 'translateY(' + (-y * k) + 'px)' });
    const items = ['Gurih', 'Renyah', 'Cokelat Tempe', 'Khas Ngawi', 'Camilan Sehat', 'Oleh-Oleh'];
    const bandTxt = [...items, ...items, ...items, ...items].map((t, i) => h('span', { key: i, style: { margin: '0 22px' } }, t + ' ✦'));
    return h(React.Fragment, null,
        h('nav', { className: 'glass' }, h('img', { src: IMG.logo, alt: 'Awicho' }), h('div', { className: 'm' }, L('Beranda', 'top'), L('Produk', 'produk'), L('Tentang', 'tentang'), L('Kontak', 'kontak')),
            h('a', { className: 'btn wa', href: wa('Halo kak, saya tertarik dengan produk Awicho'), target: '_blank', rel: 'noopener' }, 'Pesan WA')), h('header', { className: 'hero', id: 'top' },
                h('div', { className: 'blob', style: { ...tr(.15), width: 340, height: 340, right: -80, top: 60, background: '#FFE29A', opacity: .8 } }),
                h('div', { className: 'blob', style: { ...tr(.3), width: 220, height: 220, left: -60, bottom: -40, background: '#FFF1CC', opacity: .7 } }),
                h('div', { className: 'blob', style: { ...tr(.22), width: 120, height: 120, left: '46%', top: 90, background: '#E76F51', opacity: .35 } }),
                h('div', { className: 'wrap' },
                    h('div', null, h('h1', null, 'Oleh-Oleh Khas Ngawi, Pelopor Cokelat Tempe!'),
                        h('p', null, 'Berawal dari dapur rumahan di Ngawi sejak 2017, Awicho memadukan cokelat dengan tempe, ikon kebanggaan Ngawi.'),
                        h('div', { className: 'btns' }, h('a', { className: 'btn wa', href: wa('Halo kak, saya mau belanja produk Awicho'), target: '_blank', rel: 'noopener' }, 'Belanja Sekarang'), h('button', { className: 'btn tl', onClick: go('produk') }, 'Lihat Katalog'))),
                    h('div', { className: 'stack' },
                        h('div', { className: 'glass', style: { ...tr(.05), width: '52%', height: '62%', left: '0', top: '18%', transform: 'rotate(-5deg) translateY(' + (-y * .05) + 'px)' } }, h('img', { src: IMG.bronte, alt: 'Tempe Thin Brownies' })),
                        h('div', { className: 'glass', style: { width: '56%', height: '66%', right: '4%', top: '0', transform: 'rotate(4deg) translateY(' + (-y * .12) + 'px)' } }, h('img', { src: IMG.kriwil, alt: 'Kriwil Keju' })),
                        h('div', { className: 'glass', style: { width: '44%', height: '50%', right: '12%', bottom: '0', transform: 'rotate(-2deg) translateY(' + (-y * .2) + 'px)' } }, h('img', { src: IMG.box, alt: 'Tempe Chocolate Bar' }))))),
        h('div', { className: 'band' }, h('div', null, bandTxt)),
        h('section', { className: 'p', id: 'produk' }, h('h2', null, 'Produk Unggulan'), h('p', { style: { margin: 0, color: 'var(--muted)' } }, 'Klik “Pesan via WA”, pesananmu langsung kami layani.'),
            h('div', { className: 'grid' }, P.map(p => h(Card, { key: p[0], p })))),
        h('section', { className: 'p', id: 'tentang' }, h(Reveal, { cls: 'glass about card' },
            h('div', null, h('h2', null, 'Tentang Awicho'), ABOUT.map((t, i) => h('p', { key: i }, t)),
                h('div', { className: 'chips' }, CHIPS.map(c => h('span', { key: c, className: 'chip' }, c))),
                h('a', { className: 'btn wa', href: wa('Halo kak, saya mau tanya tentang produk Awicho'), target: '_blank', rel: 'noopener' }, 'Tanya via WA')),
            h('img', { src: IMG.tentang, alt: 'Cokelat Tempe Awicho', loading: 'lazy' }))),
        h('footer', { id: 'kontak' }, h('div', { className: 'wrap' },
            h('div', null, h('h3', null, 'Awicho'), h('p', { style: { margin: 0 } }, 'Oleh-oleh khas Ngawi dari tempe. Ngawi Ramah.')),
            h('div', null, h('h3', null, 'Hubungi Kami'),
                h('p', { style: { margin: '0 0 8px' } }, 'WhatsApp: ', h('a', { href: wa('Halo kak, saya tertarik dengan produk Awicho'), target: '_blank', rel: 'noopener' }, '+62 895-3666-49097')),
                h('p', { style: { margin: '0 0 8px' } }, 'Instagram: ', h('a', { href: IG_URL, target: '_blank', rel: 'noopener' }, '@awicho.id')),
                h('p', { style: { margin: 0 } }, 'Alamat: ', ALAMAT)))),
        h('a', { className: 'btn wa fab', href: wa('Halo kak, saya tertarik dengan produk Awicho'), target: '_blank', rel: 'noopener' }, 'Chat WA'))
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
