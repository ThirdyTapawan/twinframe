/*! Twinframe 1.3.1, MIT. A built file; see LICENSE for its notices. */
export const ARMOUR = {
    ground: '#3A393D',
    edge: '#68676D',
    text: '#F5F3F1',
    label: '#CBC9CE',
    hover: '#4C4B50',
    track: '#101619',
    crimson: '#B52C3C',
    yellow: '#EFC93A',
    fill: { calm: '#39D6F5', warn: '#E6C23A', alert: '#F5505E', idle: '#6C6A71' },
    glow: { calm: 'rgba(57,214,245,0.18)', warn: 'rgba(230,194,58,0.2)', alert: 'rgba(245,80,94,0.2)', idle: 'rgba(0,0,0,0)' },
    ink: { calm: '#8DF0FF', warn: '#FFD94D', alert: '#FF979D', idle: '#CBC9CE' },
};
export const plated = (paint) => ({
    ...paint,
    card: ARMOUR.ground,
    cardEdge: ARMOUR.edge,
    text: ARMOUR.text,
    muted: ARMOUR.label,
    hover: ARMOUR.hover,
    track: ARMOUR.track,
    fill: ARMOUR.fill,
    ink: { ...ARMOUR.ink, calm: ARMOUR.text },
});
export const CLEAR = 'rgba(0,0,0,0)';
export const SHINE = 'rgba(255,255,255,0.1)';
const catalystOf = (fill) => ({
    sheet: 'rgba(150,154,160,0.05)',
    edge: 'rgba(150,154,160,0.34)',
    head: CLEAR,
    headGroup: 'rgba(150,154,160,0.05)',
    headEdge: 'rgba(150,154,160,0.18)',
    headText: 'text',
    headMuted: 'inactive',
    headHover: 'rgba(150,154,160,0.2)',
    headLit: 'rgba(150,154,160,0.24)',
    headLitEdge: CLEAR,
    card: 'rgba(150,154,160,0.05)',
    cardEdge: 'rgba(150,154,160,0.18)',
    text: 'text',
    muted: 'inactive',
    track: 'rgba(140,145,152,0.28)',
    hover: 'rgba(150,154,160,0.2)',
    icon: '#868D95',
    headIcon: '#868D95',
    fill,
    ink: { calm: 'text', warn: 'warning', alert: 'error', idle: 'inactive' },
});
const THEME_FILL = { calm: 'suggestion', warn: 'warning', alert: 'error', idle: 'inactive' };
const THEME_PARTS = { chat: 'suggestion', setup: 'claude', tools: 'autoAccept', memory: 'inactive' };
const THEME_LAMP = { calm: 'success', warn: 'warning', alert: 'error', idle: 'inactive' };
const PLAIN = { paint: catalystOf(THEME_FILL), parts: THEME_PARTS, mark: 'suggestion', lamp: THEME_LAMP };
const HOUSE = {
    paint: {
        ...PLAIN.paint,
        sheet: CLEAR,
        edge: 'promptBorder',
        headGroup: 'userMessageBackground',
        headEdge: 'promptBorderShimmer',
        headHover: 'userMessageBackgroundHover',
        headLit: 'userMessageBackgroundHover',
        headLitEdge: 'promptBorder',
        card: 'userMessageBackground',
        cardEdge: 'promptBorderShimmer',
        track: 'rate_limit_empty',
        hover: 'userMessageBackgroundHover',
        fill: { ...THEME_FILL, calm: 'rate_limit_fill' },
    },
    parts: { ...THEME_PARTS, chat: 'rate_limit_fill' },
    mark: 'rate_limit_fill',
    lamp: THEME_LAMP,
};
const SKIN_LAMP = { calm: '#3FCB7C', warn: '#FFC81A', alert: '#FF5A64', idle: '#9AA3AC' };
const emblem = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">${body}</svg>`;
export const dimmed = (source) => source.replace('width="64" height="64"', 'width="64" height="64" opacity="0.45"');
const BARBATOS_EMBLEM = emblem('<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE04D"/><stop offset=".45" stop-color="#FFC81A"/>' +
    '<stop offset="1" stop-color="#D19000"/></linearGradient><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEB85"/>' +
    '<stop offset="1" stop-color="#F5B90A"/></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/>' +
    '<stop offset="1" stop-color="#C6CDD5"/></linearGradient><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EBEEF1"/>' +
    '<stop offset="1" stop-color="#8E98A3"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4C8DF2"/>' +
    '<stop offset="1" stop-color="#12469C"/></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF4A55"/>' +
    '<stop offset="1" stop-color="#B50F1D"/></linearGradient></defs><path d="M10 30L16 27V42L12 38ZM54 30L48 27V42L52 38Z" fill="url(#b)"/>' +
    '<path d="M32 11C22 11 15 18 14 29L15 41L22 36H42L49 41L50 29C49 18 42 11 32 11Z" fill="url(#v)" stroke="#56616D" stroke-opacity=".6" stroke-width=".7" stroke-linejoin="round"/>' +
    '<path d="M15 33L21 40L23 51L27 57L20 52L15 43ZM49 33L43 40L41 51L37 57L44 52L49 43Z" fill="url(#v)" stroke="#56616D" stroke-opacity=".6" stroke-width=".7" stroke-linejoin="round"/>' +
    '<path d="M17 33H47L45 43L36 45L32 42L28 45L19 43Z" fill="#10161D"/><path d="M20 36.2L29.6 39.6L28.4 42L21.4 40.6Z" fill="#C9FF5E"/>' +
    '<path d="M44 36.2L34.4 39.6L35.6 42L42.6 40.6Z" fill="#C9FF5E"/>' +
    '<path d="M22 44.6L28.6 46.2L32 43.4L35.4 46.2L42 44.6L40 54.5L35.5 60H28.5L24 54.5Z" fill="url(#w)" stroke="#56616D" stroke-opacity=".6" stroke-width=".7" stroke-linejoin="round"/>' +
    '<path d="M25.4 49L29.4 50.4M25.9 52.2L29.4 53.4M38.6 49L34.6 50.4M38.1 52.2L34.6 53.4" stroke="#697480" stroke-width="1.3" stroke-linecap="round"/>' +
    '<path d="M30 53.5H34L35 60.5H29Z" fill="url(#r)"/>' +
    '<path d="M29.5 31L23 27.5L3 5L27.5 20.5Z" fill="url(#g)" stroke="#7A5600" stroke-opacity=".55" stroke-width=".7" stroke-linejoin="round"/>' +
    '<path d="M34.5 31L41 27.5L61 5L36.5 20.5Z" fill="url(#g)" stroke="#7A5600" stroke-opacity=".55" stroke-width=".7" stroke-linejoin="round"/>' +
    '<path d="M28.6 29L22.6 22.6L14.5 3.5L29 17.5Z" fill="url(#k)" stroke="#7A5600" stroke-opacity=".55" stroke-width=".7" stroke-linejoin="round"/>' +
    '<path d="M35.4 29L41.4 22.6L49.5 3.5L35 17.5Z" fill="url(#k)" stroke="#7A5600" stroke-opacity=".55" stroke-width=".7" stroke-linejoin="round"/>' +
    '<path d="M32 6L37 20L34.8 33H29.2L27 20Z" fill="url(#w)" stroke="#56616D" stroke-opacity=".6" stroke-width=".7" stroke-linejoin="round"/>' +
    '<path d="M32 19L35 24.5L32 31.5L29 24.5Z" fill="url(#r)"/><path d="M32 20.6L33.5 24.2L32 25.6L30.5 24.2Z" fill="#FFB3B8"/>');
const PROJECT19_EMBLEM = emblem('<defs><linearGradient id="a" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#7D7875"/><stop offset=".5" stop-color="#3A3634"/>' +
    '<stop offset="1" stop-color="#1A1716"/></linearGradient><linearGradient id="d" x1="1" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#5B5654"/>' +
    '<stop offset=".5" stop-color="#262322"/><stop offset="1" stop-color="#0E0C0B"/></linearGradient><linearGradient id="c" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#FF5562"/><stop offset="1" stop-color="#8A1926"/></linearGradient><linearGradient id="e" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#C5303E"/><stop offset="1" stop-color="#560F18"/></linearGradient><radialGradient id="v" cx=".5" cy=".36" r=".75">' +
    '<stop offset="0" stop-color="#2399BA"/><stop offset=".55" stop-color="#0D475C"/><stop offset="1" stop-color="#051822"/></radialGradient>' +
    '<linearGradient id="s" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".7"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>' +
    '</linearGradient></defs><path d="M32 1.5C22 5.5 13.5 12.5 10.5 23C8 32 9.5 41 3.5 52C10 57.5 18 59.5 24.5 63L32 57Z" fill="url(#a)"/>' +
    '<path d="M32 1.5C42 5.5 50.5 12.5 53.5 23C56 32 54.5 41 60.5 52C54 57.5 46 59.5 39.5 63L32 57Z" fill="url(#d)"/>' +
    '<path d="M32 1.5C22 5.5 13.5 12.5 10.5 23C8 32 9.5 41 3.5 52C10 57.5 18 59.5 24.5 63L32 57L39.5 63C46 59.5 54 57.5 60.5 52C54.5 41 56 32 53.5 23C50.5 12.5 42 5.5 32 1.5Z" fill="none" stroke="#8D8885" stroke-opacity=".55" stroke-width="1"/>' +
    '<path d="M26 4.6C17.5 9 12 15.5 10.5 23C8.6 30 9.2 37 6.6 45L11.5 48.5C12.6 40 11.6 32 14.5 24C17 16.5 21.5 11 28 7Z" fill="#F1EFED"/>' +
    '<path d="M5.2 48.8L3.5 52C6.5 54.5 10 56.3 13.6 57.9L14.4 53.8C10.9 52.5 7.8 50.9 5.2 48.8ZM58.8 48.8L60.5 52C57.5 54.5 54 56.3 50.4 57.9L49.6 53.8C53.1 52.5 56.2 50.9 58.8 48.8Z" fill="#F5CF33"/>' +
    '<path d="M32 9C22.5 13 14.5 21.5 14 32.5C13.6 43.5 22 52 32 59.5Z" fill="url(#c)"/><path d="M32 9C41.5 13 49.5 21.5 50 32.5C50.4 43.5 42 52 32 59.5Z" fill="url(#e)"/>' +
    '<path d="M32 14C40 17.5 46.5 24 46.8 32.5C47 41.5 40.5 48.5 32 55C23.5 48.5 17 41.5 17.2 32.5C17.5 24 24 17.5 32 14Z" fill="url(#v)" stroke="#04131A" stroke-width="1.2"/>' +
    '<path d="M32 15C24.5 18.5 18.5 24.5 18.2 32.5C18.2 34 18.4 35.4 18.8 36.8C22.5 29 32 23.5 42 22.2C39.3 19 36 16.8 32 15Z" fill="url(#s)" opacity=".5"/>' +
    '<g fill="none" stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M23.6 28.8L27.4 26V43M40.2 34.8H33.2V26H40.2V43H33.2" stroke="#39D6F5" stroke-width="5.5" opacity=".32"/>' +
    '<path d="M23.6 28.8L27.4 26V43M40.2 34.8H33.2V26H40.2V43H33.2" stroke="#BDF9FF" stroke-width="2.9"/></g>');
const BARBATOS = {
    id: 'barbatos',
    hues: 'white, blue and yellow',
    emblem: BARBATOS_EMBLEM,
    solid: {
        sheet: '#EEF1F4',
        edge: '#C3CBD3',
        head: '#0E52A6',
        headGroup: '#0B438A',
        headEdge: '#0B438A',
        headText: '#FFFFFF',
        headMuted: '#CFDFF6',
        headHover: '#1C61B8',
        headLit: '#2A6FC4',
        headLitEdge: '#FFC81A',
        card: '#FFFFFF',
        cardEdge: '#D8DEE4',
        text: '#13181E',
        muted: '#53606C',
        track: '#D9DFE5',
        hover: '#DDE3E9',
        icon: '#53606C',
        headIcon: '#CFDFF6',
        fill: { calm: '#1463C4', warn: '#F5B90A', alert: '#D7202D', idle: '#A9B3BD' },
        ink: { calm: '#13181E', warn: '#7D5500', alert: '#BA1521', idle: '#53606C' },
    },
    catalyst: catalystOf({ calm: '#1F78DC', warn: '#E0A810', alert: '#E03440', idle: '#868D95' }),
    glow: [
        { color: '#0858B4', alpha: 0.22, x: 6, y: 10, rx: 46, ry: 210 },
        { color: '#8A6A00', alpha: 0.18, x: 96, y: 30, rx: 40, ry: 190 },
        { color: '#0858B4', alpha: 0.16, x: 78, y: 330, rx: 48, ry: 210 },
        { color: '#C01A28', alpha: 0.1, x: 18, y: 340, rx: 36, ry: 170 },
    ],
    mark: '#1F78DC',
    tag: { text: '\\V/', color: '#B5850A' },
    parts: { chat: '#1668CC', setup: '#F0B40C', tools: '#79ADF2', memory: '#7F8B96' },
};
const PROJECT19 = {
    id: 'project19',
    hues: 'grey, yellow, visor blue and red',
    emblem: PROJECT19_EMBLEM,
    solid: {
        sheet: '#242326',
        edge: '#55545A',
        head: '#7C1D28',
        headGroup: '#621620',
        headEdge: '#621620',
        headText: '#FFFFFF',
        headMuted: '#F4CFCD',
        headHover: '#8F2A36',
        headLit: '#9C3340',
        headLitEdge: '#EFC93A',
        card: ARMOUR.ground,
        cardEdge: ARMOUR.edge,
        text: ARMOUR.text,
        muted: ARMOUR.label,
        track: '#434247',
        hover: ARMOUR.hover,
        icon: ARMOUR.label,
        headIcon: '#F4CFCD',
        fill: { ...ARMOUR.fill, alert: '#FF5B68' },
        ink: { ...ARMOUR.ink, calm: ARMOUR.text },
    },
    catalyst: catalystOf({ calm: '#1B9CC0', warn: '#CFA914', alert: '#E03A48', idle: '#868D95' }),
    glow: [
        { color: '#C02030', alpha: 0.22, x: 6, y: 10, rx: 46, ry: 210 },
        { color: '#0A6A88', alpha: 0.24, x: 96, y: 30, rx: 40, ry: 190 },
        { color: '#C02030', alpha: 0.13, x: 80, y: 330, rx: 48, ry: 210 },
        { color: '#75670A', alpha: 0.18, x: 18, y: 340, rx: 36, ry: 170 },
    ],
    mark: '#1B9CC0',
    tag: { text: '‹19›', color: '#D23B4B' },
    stripe: { crimson: '■■■', yellow: '//' },
    parts: { chat: '#22A9CC', setup: '#D8BA2E', tools: '#8ED6E6', memory: '#8C8785' },
};
export const SKINS = { barbatos: BARBATOS, project19: PROJECT19 };
export const SKIN_IDS = ['barbatos', 'project19'];
export const FINISHES = ['default', 'solid', 'catalyst'];
const TERMINAL = { ...PLAIN, paint: { ...PLAIN.paint, track: 'inactive' } };
export const coatOf = (finish, skin, surface) => {
    const isHouse = finish === 'default' && skin.id === 'barbatos';
    if (surface === 'terminal') {
        return isHouse
            ? TERMINAL
            : { ...TERMINAL, paint: { ...TERMINAL.paint, fill: { ...TERMINAL.paint.fill, calm: skin.mark } }, mark: skin.mark };
    }
    if (finish === 'default') {
        const house = surface === 'desktop' ? HOUSE : PLAIN;
        return isHouse ? house : { ...house, paint: { ...house.paint, fill: skin.catalyst.fill }, parts: skin.parts, mark: skin.mark };
    }
    const isPainted = finish === 'solid' && surface === 'desktop';
    return { paint: isPainted ? skin.solid : skin.catalyst, parts: skin.parts, mark: skin.mark, lamp: SKIN_LAMP };
};
export const SPAN = 4096;
export const backdrop = ({ glow }, height) => {
    const reach = Math.min(1, height / 260);
    const lights = glow.filter(g => g.y < height);
    return (`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 ${height}" width="${SPAN}" height="${height}" preserveAspectRatio="none"><defs>` +
        lights
            .map((g, i) => `<radialGradient id="g${i}"><stop offset="0" stop-color="${g.color}" stop-opacity="${g.alpha}"/><stop offset=".5" stop-color="${g.color}" stop-opacity="${(g.alpha * 0.45).toFixed(3)}"/><stop offset="1" stop-color="${g.color}" stop-opacity="0"/></radialGradient>`)
            .join('') +
        '<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".09"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="t"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".25" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset=".7" stop-color="#FFFFFF" stop-opacity=".2"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs>' +
        lights
            .map((g, i) => `<ellipse cx="${g.x}" cy="${g.y}" rx="${g.rx}" ry="${Math.round(Math.max(40, g.ry * reach))}" fill="url(#g${i})"/>`)
            .join('') +
        `<rect width="100" height="${Math.min(height, 70)}" fill="url(#s)"/><rect width="100" height="1" fill="url(#t)"/></svg>`);
};
export const STRIPE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 5" width="72" height="5"><path d="M0 0H44L39 5H0Z" fill="${ARMOUR.crimson}"/><path d="M47 0H62L57 5H42Z" fill="${ARMOUR.yellow}"/><path d="M65 0H69L64 5H60Z" fill="${ARMOUR.yellow}"/></svg>`;
export const chevron = (isUp, color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><path d="${isUp ? 'M4 10L8 6L12 10' : 'M4 6L8 10L12 6'}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const bell = (isOn, color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><g fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.2C5.7 2.2 4.4 3.9 4.4 6C4.4 9 3.2 10.2 3.2 11.2H12.8C12.8 10.2 11.6 9 11.6 6C11.6 3.9 10.3 2.2 8 2.2ZM6.7 13.4C7 13.9 7.5 14.1 8 14.1C8.5 14.1 9 13.9 9.3 13.4"/>${isOn ? '' : '<path d="M2.4 2.4L13.6 13.6"/>'}</g></svg>`;
